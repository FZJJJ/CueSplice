'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const { spawnSync } = require('node:child_process');

const root = path.resolve(__dirname, '..');
const cli = path.join(root, 'cli.cjs');
const source = path.join(root, 'examples/bakery.srt');
const cuts = path.join(root, 'examples/bakery.tsv');

function folder(t) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'cuesplice-test-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  return name => path.join(dir, name);
}

function run(args, status = 0) {
  const res = spawnSync(process.execPath, [cli, ...args], {
    encoding: 'utf8', timeout: 15000,
  });
  assert.ifError(res.error);
  assert.equal(res.status, status, res.stderr);
  if (status === 0) assert.equal(res.stderr, '');
  if (status === 1) {
    assert.equal(res.stdout, '');
    assert.match(res.stderr, /^CueSplice · /);
    assert.doesNotMatch(res.stderr, /\n +at /);
  }
  return res;
}

test('help and default stdout stay usable without a package manager', () => {
  assert.match(run(['--help']).stdout, /--compact/);
  const { stdout } = run([source, cuts]);
  assert.match(stdout, /^1\n00:00:00,000 --> 00:00:02,000\n六点整/);
  assert.match(stdout, /00:00:27,560/);
});

test('strict mode preserves stdout and a text-free report with both time domains', t => {
  const file = folder(t);
  const report = file('复核 报告.json');
  const { stdout, stderr } = run([source, cuts, '--format', 'vtt', '--strict', '--report', report], 2);
  assert.match(stdout, /^WEBVTT\n\n00:00:00.000/);
  assert.match(stderr, /2 条/);
  const raw = fs.readFileSync(report, 'utf8');
  assert.doesNotMatch(raw, /面包|bakery/);
  const data = JSON.parse(raw);
  assert.equal(data.review, 2);
  assert.equal(data.threshold, 750);
  assert.deepEqual(data.plan.boundaries, [0, 4600, 13560, 18160, 27560]);
  assert.deepEqual(data.plan.pieces[0], {
    source: 7, clip: 0, cue: { start: 0, end: 2000 }, flags: [],
  });
  assert.deepEqual(data.sources[7], { start: 26000, end: 28000 });
  assert.deepEqual(data.plan.pieces[8].flags, ['right', 'short']);
});

test('compact defaults produce a replayable millisecond TSV', t => {
  const out = folder(t)('auto.tsv');
  const { stdout } = run([source, '--compact', '--strict', '--save-edits', out]);
  assert.deepEqual(fs.readFileSync(out, 'utf8').trim().split('\n').slice(1), [
    '0.150\t11.650\t1.000', '13.850\t22.650\t1.000', '25.850\t40.000\t1.000',
  ]);
  assert.equal(run([source, out]).stdout, stdout);
  const edited = run([source, '--compact', '--gap-ms', '5000', '--pad-ms', '0']);
  assert.match(edited.stdout, /00:00:39,700/);
});

test('detect WEBVTT by contents, allow 0 threshold and explicit SRT conversion', t => {
  const file = folder(t);
  fs.writeFileSync(file('v'), '\ufeffWEBVTT\r\n\r\n00:00.000 --> 00:00.300 line:30%\r\n试\r\n');
  const args = [file('v'), '--compact', '--strict'];
  assert.match(run(args, 2).stdout, /WEBVTT[\s\S]*line:30%/);
  assert.match(run([...args, '--min-ms', '0', '--format', 'srt']).stdout,
    /^1\n00:00:00,000 --> 00:00:00,300\n试\n/);
});

test('repeated clips, dropped cues and saved explicit edits remain traceable', t => {
  const f = folder(t);
  fs.writeFileSync(f('cuts'), '26 28 1.333\n26 28 1.333\n');
  const { stdout } = run([source, f('cuts'), '--report', f('r'), '--save-edits', f('s'), '--strict']);
  const data = JSON.parse(fs.readFileSync(f('r')));
  assert.equal(data.repeated, 1);
  assert.equal(data.dropped.length, 11);
  assert.deepEqual(data.plan.pieces.map(p => [p.source, p.clip]), [[7, 0], [7, 1]]);
  assert.equal(run([source, f('s')]).stdout, stdout);
});

test('invalid options and compact constraints fail before writing', () => {
  for (const args of [
    [], [source], [source, cuts, '--compact'], [source, cuts, '--format', 'ass'],
    [source, cuts, '--min-ms', '1e3'], [source, cuts, '--min-ms', '4294967296'],
    [source, '--compact', '--gap-ms', '300'], [source, cuts, '--pad-ms', '9'],
    [source, cuts, '--strict', '--strict'], [source, cuts, '--bogus'],
    [source, cuts, '--report'],
  ]) run(args, 1);
});

test('read limits are bytes, and invalid UTF-8, non-files and bad edits fail cleanly', t => {
  const f = folder(t);
  fs.writeFileSync(f('bad'), Buffer.from([0xc3, 0x28]));
  assert.match(run([f('bad'), cuts], 1).stderr, /UTF-8/);
  run([f('missing'), cuts], 1);
  run([f('.'), cuts], 1);
  fs.writeFileSync(f('bad'), '3 2 1');
  assert.match(run([source, f('bad'), '--report', f('new')], 1).stderr, /出点/);
  assert.equal(fs.existsSync(f('new')), false);
  fs.writeFileSync(f('big'), '汉'.repeat(90000));
  assert.match(run([source, f('big')], 1).stderr, /262144/);
  fs.truncateSync(f('big'), 5 * 1024 * 1024 + 1);
  assert.match(run([f('big'), cuts], 1).stderr, /5242880/);
});

test('existing outputs and duplicate destinations never overwrite or leave partial reports', t => {
  const f = folder(t);
  fs.writeFileSync(f('taken'), 'keep');
  const args = [source, cuts, '--report'];
  run([...args, f('taken')], 1);
  run([...args, f('new'), '--save-edits', f('taken')], 1);
  run([...args, f('same'), '--save-edits', f('same')], 1);
  run([...args, f('new'), '--save-edits', f('absent/sub')], 1);
  assert.equal(fs.readFileSync(f('taken'), 'utf8'), 'keep');
  assert.deepEqual(fs.readdirSync(f('.')), ['taken']);
});

test('no hard links on exFAT: reserve exclusively and roll back failed publication', t => {
  const f = folder(t);
  fs.writeFileSync(f('fallback.cjs'),
    "require('node:fs').linkSync = () => { throw Object.assign(new Error('unsupported'), {code:'ENOTSUP'}) };");
  const args = ['--require', f('fallback.cjs'), cli, source, cuts, '--report'];
  const invoke = (...tail) => spawnSync(process.execPath, [...args, ...tail], { encoding: 'utf8' });
  const first = invoke(f('existing'));
  assert.equal(first.status, 0, first.stderr);
  assert.equal(JSON.parse(fs.readFileSync(f('existing'))).review, 2);
  const retry = invoke(f('new'), '--save-edits', f('existing'));
  assert.equal(retry.status, 1);
  assert.equal(retry.stdout, '');
  assert.equal(JSON.parse(fs.readFileSync(f('existing'))).review, 2);
  assert.deepEqual(fs.readdirSync(f('.')).sort(), ['existing', 'fallback.cjs']);
});
test('25 fps single-source EDL requires explicit confirmation and converts to reusable cuts', t => {
  const file = folder(t);
  const edl = path.join(root, 'examples/short.edl');
  const {stdout} = run([source, edl, '--save-edits', file('edits.tsv'), '--report', file('r')]);
  assert.deepEqual(JSON.parse(fs.readFileSync(file('r'))).plan.boundaries, [0,4600,10200,12800]);
  assert.equal(run([source, file('edits.tsv')]).stdout, stdout);
  const body = fs.readFileSync(edl, 'utf8').split('\n').slice(1).join('\n');
  fs.writeFileSync(file('unmarked.edl'),body);
  run([source, file('unmarked.edl')], 1);
  // Explicit --cmx-fps imports unmarked EDL without editing the source file.
  assert.equal(run([source, file('unmarked.edl'), '--cmx-fps', '25']).stdout, stdout);
  // Conflicting --cmx-fps on an already tagged file or invalid options fail closed.
  run([source, edl, '--cmx-fps', '25'], 1);
  run([source, file('unmarked.edl'), '--cmx-fps', '29'], 1);
  run([source, file('unmarked.edl'), '--cmx-origin', '01:00:00:00'], 1);
  run([source, '--compact', '--cmx-fps', '24'], 1);
});

test('multi-fps CMX with source origin and YouTube WebVTT headers with cue IDs', t => {
  const file = folder(t);
  const vtt = [
    'WEBVTT',
    'Kind: captions',
    'Language: zh-Hans',
    '',
    'intro-01',
    '00:00.000 --> 00:02.000',
    '<笑声> 早安',
    '',
    '00:03.000 --> 00:05.000',
    'x<10 && y>5',
    '',
  ].join('\n');
  const edl24 = [
    'TITLE: reel24',
    'FCM: NON-DROP FRAME',
    '001 AX V C 01:00:00:00 01:00:02:00 01:00:00:00 01:00:02:00',
    '002 AX V C 01:00:03:00 01:00:04:12 01:00:02:00 01:00:03:12',
    '',
  ].join('\n');
  fs.writeFileSync(file('yt.vtt'), vtt);
  fs.writeFileSync(file('cut24.edl'), edl24);
  const rep = file('rep.json');
  const { stdout } = run([
    file('yt.vtt'), file('cut24.edl'),
    '--cmx-fps', '24', '--cmx-origin', '01:00:00:00',
    '--report', rep,
  ]);
  assert.match(stdout, /<笑声> 早安/);
  assert.match(stdout, /00:00:02\.000 --> 00:00:03\.500/);
  const data = JSON.parse(fs.readFileSync(rep, 'utf8'));
  assert.deepEqual(data.corrected, []);
  assert.equal(data.sources[0].id, 'intro-01');
  assert.equal('id' in data.sources[1], false);
  assert.deepEqual(data.plan.boundaries, [0, 2000, 3500]);
});

test('delivery files use the same timeline and roll back on collisions', t => {
  const f = folder(t);
  const args = [source, cuts, '--audit', f('a.md'), '--transcript', f('t.txt'), '--chapters', f('c.ffmeta')];
  run(args);
  const md = fs.readFileSync(f('a.md'), 'utf8');
  assert.match(md, /#9 · 00:00:17.893 · 读速过快/);
  assert.doesNotMatch(md, /面包|出炉/);
  assert.match(fs.readFileSync(f('t.txt'), 'utf8'), /^\[00:00:00.000 .*六点整/);
  assert.match(fs.readFileSync(f('c.ffmeta'), 'utf8'), /END=27560/);
  run([source, cuts, '--audit', f('new.md'), '--chapters', f('c.ffmeta')], 1);
  assert.equal(fs.existsSync(f('new.md')), false);
  run([source, cuts, '--audit', f('new.md'), '--max-cps', '0'], 1);
});
test('standalone calibration validates before writing', () => {
  const {stdout}=run([source,'--sync','0,0.25,40,42.25','--format','vtt']);
  assert.match(stdout,/00:00:00\.565 --> 00:00:03\.085/);
  run([source,'--sync','0,0,1,0'],1);
  run([source,'--sync','0,0,1,1','--strict'],1);
  run([source,cuts,'--sync','0,0,1,1'],1);
});
