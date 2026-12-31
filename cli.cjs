#!/usr/bin/env node
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { randomUUID } = require('node:crypto');
const { parseArgs, TextDecoder } = require('node:util');

const HELP = `CueSplice · 按剪辑顺序重排 SRT / WebVTT 字幕

node cli.cjs 输入.srt 清单.tsv [选项]
node cli.cjs 输入.srt --sync 0,0.25,40,42.25 [--format srt|vtt]
node cli.cjs 输入.srt 剪辑.edl --cmx-fps 24 [--cmx-origin 01:00:00:00] [选项]
node cli.cjs 输入.vtt --compact [--gap-ms 1200] [--pad-ms 150] [选项]

  --format srt|vtt         输出格式，默认跟随输入
  --min-ms 750             短字幕阈值，0 关闭短字幕标记
  --cmx-fps 24|25|30|50|60 显式指定非丢帧 CMX 3600 EDL 帧率
  --cmx-origin HH:MM:SS:FF 原素材起始时码偏移（需配合 --cmx-fps，默认 00:00:00:00）
  --audit 路径             新建 Markdown 时间与可读性报告
  --max-cps 15             报告读速上限（1 至 999 字/秒）
  --transcript 路径        新建带时间码的纯文本逐字稿
  --chapters 路径          新建 FFmetadata 章节文件
  --report 路径            新建 JSON 复核报告
  --save-edits 路径        新建可重用的 TSV 清单
  --strict                 有复核项时仍输出字幕，退出码为 2
  --compact                根据字幕空白自动生成清单，不检测音频
  -h, --help               显示用法

字幕写入标准输出。报告与清单不能覆盖已有文件。详见 docs/CLI.md。
`;

function options() {
  const { values: v, positionals, tokens } = parseArgs({
    allowPositionals: true, tokens: true,
    options: {
      help: { type: 'boolean', short: 'h' },
      strict: { type: 'boolean' },
      compact: { type: 'boolean' },
      format: { type: 'string' },
      sync: { type: 'string' },
      audit: { type: 'string' },
      'max-cps': { type: 'string' },
      transcript: { type: 'string' },
      chapters: { type: 'string' },
      report: { type: 'string' },
      'save-edits': { type: 'string' },
      'min-ms': { type: 'string' },
      'gap-ms': { type: 'string' },
      'pad-ms': { type: 'string' },
      'cmx-fps': { type: 'string' },
      'cmx-origin': { type: 'string' },
    },
  });
  if (v.help) return null;
  const seen = new Set();
  for (const token of tokens) {
    if (token.kind !== 'option') continue;
    if (seen.has(token.name)) throw new Error(`选项 --${token.name} 重复`);
    seen.add(token.name);
  }
  if (v.sync !== undefined && Object.keys(v).some(k => !['format', 'sync'].includes(k))) {
    throw new Error('--sync 只能与 --format 配合使用');
  }
  if (positionals.length !== (v.compact || v.sync !== undefined ? 1 : 2)) {
    throw new Error('请指定输入字幕，并在清单路径和 --compact 之间任选一项。用 --help 查看用法');
  }
  if (v.format !== undefined && !['srt', 'vtt'].includes(v.format)) {
    throw new Error('--format 只接受 srt 或 vtt');
  }
  if (v['max-cps'] !== undefined && !v.audit) throw new Error('--max-cps 需要 --audit');
  if ([v.report, v.audit, v.transcript, v.chapters, v['save-edits']].includes('')) throw new Error('输出路径不能为空');
  if (!v.compact && (v['gap-ms'] !== undefined || v['pad-ms'] !== undefined)) {
    throw new Error('--gap-ms 和 --pad-ms 仅用于 --compact');
  }
  if (v.compact && (v['cmx-fps'] !== undefined || v['cmx-origin'] !== undefined)) {
    throw new Error('--cmx-fps 和 --cmx-origin 不能与 --compact 同时使用');
  }
  if (v['cmx-origin'] !== undefined && v['cmx-fps'] === undefined) {
    throw new Error('--cmx-origin 须配合 --cmx-fps 使用');
  }
  if (v['cmx-fps'] !== undefined && !['24', '25', '30', '50', '60'].includes(v['cmx-fps'])) {
    throw new Error('--cmx-fps 仅支持 24、25、30、50 或 60');
  }
  if (v['cmx-origin'] !== undefined && !/^\d{2}:\d{2}:\d{2}:\d{2}$/.test(v['cmx-origin'])) {
    throw new Error('--cmx-origin 须为 HH:MM:SS:FF 格式');
  }
  const number = (name, fallback, max) => {
    const value = v[name];
    if (value === undefined) return fallback;
    if (!/^\d+$/.test(value) || Number(value) > max) {
      throw new Error(`--${name} 须为 0 到 ${max} 之间的整数`);
    }
    return Number(value);
  };
  const cps = number('max-cps', 15, 999);
  if (!cps) throw new Error('--max-cps 须大于零');
  return {
    cps, audit: v.audit, transcript: v.transcript, chapters: v.chapters,
    sync: v.sync, input: positionals[0], edits: positionals[1], compact: v.compact,
    format: v.format, strict: v.strict, report: v.report, save: v['save-edits'],
    cmxFps: v['cmx-fps'], cmxOrigin: v['cmx-origin'],
    threshold: number('min-ms', 750, 359999999),
    gap: number('gap-ms', 1200, 60000), pad: number('pad-ms', 150, 30000),
  };
}

// Keep a hard byte bound even if a file grows between stat and read.
function readText(file, label, limit) {
  const fd = fs.openSync(file, fs.constants.O_RDONLY | fs.constants.O_NONBLOCK);
  try {
    const stat = fs.fstatSync(fd);
    if (!stat.isFile()) throw new Error(`${label}必须是普通文件`);
    if (stat.size > limit) throw new Error(`${label}超过 ${limit} 字节限制`);
    const buf = Buffer.alloc(stat.size + 1);
    let n = 0;
    while (n < buf.length) {
      const size = fs.readSync(fd, buf, n, buf.length - n, null);
      if (size === 0) break;
      n += size;
    }
    if (n !== stat.size) throw new Error(`${label}读取时大小发生变化，请重试`);
    try {
      return new TextDecoder('utf-8', { fatal: true }).decode(buf.subarray(0, n));
    } catch {
      throw new Error(`${label}不是有效的 UTF-8 文件，请转换编码`);
    }
  } finally {
    fs.closeSync(fd);
  }
}

function decode(json) {
  const result = JSON.parse(json);
  if (!result.ok) throw new Error(result.error);
  return result;
}

function toTSV(clips) {
  const decimal = n => (n / 1000).toFixed(3);
  return '# in\tout\tspeed\n' + clips.map(({ start, end, rate }) =>
    [start, end, rate].map(decimal).join('\t') + '\n'
  ).join('');
}

function toReport(result, cues) {
  // Record both time domains (and optional WebVTT cue IDs) while keeping caption text and file paths private.
  const time = ({ start, end }) => ({ start, end });
  const sourceSpan = ({ start, end, id }) => (id ? { start, end, id } : { start, end });
  const { version, format, threshold, clips, dropped, repeated, review, plan } = result;
  return JSON.stringify({
    version, format, corrected: [], threshold, clips, dropped, repeated, review,
    sources: cues.map(sourceSpan),
    plan: {
      boundaries: plan.boundaries,
      pieces: plan.pieces.map(({ source, clip, cue, flags }) =>
        ({ source, clip, cue: time(cue), flags })),
    },
  }) + '\n';
}

function sameFile(file, expected) {
  const now = fs.lstatSync(file, { bigint: true, throwIfNoEntry: false });
  return now?.isFile() && now.dev === expected.dev && now.ino === expected.ino;
}

// Publish complete files with no replacement. On exFAT, which lacks hard
// links, reserve the destination exclusively before renaming the staged file.
function publish(files) {
  const staged = [];
  const created = [];
  try {
    for (const [file, data] of files) {
      const temp = path.join(path.dirname(file), '.cuesplice-' + randomUUID());
      const fd = fs.openSync(temp, 'wx', 0o600);
      try {
        staged.push({ temp, file, id: fs.fstatSync(fd, { bigint: true }) });
        fs.writeFileSync(fd, data, 'utf8');
        fs.fsyncSync(fd);
      } finally {
        fs.closeSync(fd);
      }
    }
    for (const item of staged) {
      const { temp, file, id } = item;
      try {
        fs.linkSync(temp, file);
        created.push({ file, id });
      } catch (e) {
        if (!['EPERM', 'ENOTSUP', 'EOPNOTSUPP', 'ENOSYS'].includes(e.code)) throw e;
        const fd = fs.openSync(file, 'wx', 0o600);
        const reservation = { file };
        try {
          reservation.id = fs.fstatSync(fd, { bigint: true });
          created.push(reservation);
        } finally {
          fs.closeSync(fd);
        }
        if (!sameFile(file, reservation.id)) throw new Error('写入时输出路径发生变化');
        fs.renameSync(temp, file);
        reservation.id = fs.lstatSync(file, { bigint: true });
      }
    }
  } catch (e) {
    for (const { file, id } of created) {
      if (sameFile(file, id)) fs.unlinkSync(file);
    }
    if (e.code === 'EEXIST') throw new Error(`目标已存在，未覆盖 ${e.dest ?? e.path}`);
    throw e;
  } finally {
    for (const { temp, id } of staged) {
      if (sameFile(temp, id)) fs.unlinkSync(temp);
    }
  }
}

function main() {
  const opt = options();
  if (!opt) return process.stdout.write(HELP);
  const core = require('./web/core.js');
  const source = readText(opt.input, '输入字幕', 5 * 1024 * 1024);
  const format = opt.format ?? (/^\s*WEBVTT(?:[ \t\r\n]|$)/.test(source) ? 'vtt' : 'srt');
  if (opt.sync !== undefined) {
    process.stdout.write(decode(core.syncCopy(source, opt.sync, format)).subtitle);
    return;
  }
  let edits;
  if (opt.compact) {
    edits = toTSV(decode(core.compactEdits(source, opt.gap, opt.pad)).clips);
  } else {
    edits = readText(opt.edits, '剪辑清单', 256 * 1024);
    if (opt.cmxFps) {
      const clean = edits.replace(/^\uFEFF/, '');
      if (/^[ \t]*# CMX/.test(clean)) {
        throw new Error('EDL 文件已含 # CMX 确认头，请勿同时指定 --cmx-fps');
      }
      const head = opt.cmxOrigin
        ? `# CMX${opt.cmxFps} ORIGIN ${opt.cmxOrigin}\n`
        : `# CMX${opt.cmxFps}\n`;
      edits = head + clean;
    }
  }
  const result = decode(core.conform(source, edits, opt.threshold, format));
  const files = [];
  if (opt.report) files.push([opt.report, toReport(result, decode(core.inspectSource(source)).cues)]);
  if (opt.save) files.push([opt.save, toTSV(result.clips)]);
  for (const [file, kind] of [[opt.audit, 'md'], [opt.transcript, 'txt'], [opt.chapters, 'ffmeta']]) {
    if (file) files.push([file, decode(core.deliver(source, edits, opt.threshold, '[]', kind, opt.cps)).body]);
  }
  publish(files);
  process.stdout.write(result.subtitle);
  if (opt.strict && result.review > 0) {
    process.stderr.write(`CueSplice · 有 ${result.review} 条输出字幕需复核\n`);
    process.exitCode = 2;
  }
}

function problem(error) {
  const message = error.message.replace(/[\x00-\x1f\x7f]/g, ' ');
  process.stderr.write(`CueSplice · ${message}\n`);
  process.exitCode = 1;
}
process.stdout.on('error', problem);
try {
  main();
} catch (error) {
  problem(error);
}
