# CueSplice 命令行

在项目根目录运行。使用 Node.js 20 或更新版本和项目内的 `web/core.js`，无需安装 npm 依赖，也无需联网。命令只处理字幕和剪辑清单，视频文件保持不变。

## 先用面包店样例试一次

```sh
node cli.cjs examples/bakery.srt examples/bakery.tsv --report bakery.json > bakery-cut.srt
```

成片字幕共 12 条，时长 27.560 秒。第一条来自原片第 8 条，时间从 26.000–28.000 秒变为 0.000–2.000 秒。报告中有两条字幕需要复核。加入 `--strict` 时，命令会保留结果并返回退出码 2。

```sh
node cli.cjs examples/bakery.srt --compact --save-edits auto.tsv --format vtt > auto.vtt
node cli.cjs examples/bakery.srt auto.tsv --format vtt > replay.vtt
```

第二组命令先按字幕空白生成 3 段剪辑，再重放清单。两个 VTT 文件的内容应当相同。可先检查 `auto.tsv`，再把相同的剪辑操作应用到视频。

**请给输出取新文件名。** `--report` 和 `--save-edits` 只新建文件，遇到已存在的路径会报错。Shell 的 `>` 会在命令启动前截断目标，切勿把它指向输入文件或已有成果。在 zsh 或 bash 中可先执行 `set -C` 防止误覆盖。文件名含空格时请用引号包住路径。

## 参数与清单

```text
node cli.cjs 输入.srt 清单.tsv [选项]
node cli.cjs 输入.srt 剪辑.edl --cmx-fps 24 [--cmx-origin 01:00:00:00] [选项]
node cli.cjs 输入.vtt --compact [--gap-ms 1200] [--pad-ms 150] [选项]
```

| 选项 | 用途 |
| --- | --- |
| `--format srt` 或 `--format vtt` | 默认根据输入内容识别格式。转为 SRT 时不保留 VTT 的位置设置。 |
| `--min-ms 750` | 输出时长严格小于阈值时标记 `short`，默认 750 毫秒，设为 0 关闭此项。 |
| `--cmx-fps 24\|25\|30\|50\|60` | 显式确认无确认头的 CMX 3600 非丢帧直切 EDL 帧率，不能与 `--compact` 或已带 `# CMX` 确认头的文件混用。 |
| `--cmx-origin HH:MM:SS:FF` | 指定原素材起始时码偏移（默认 `00:00:00:00`），须配合 `--cmx-fps` 使用。 |
| `--report 路径` | 新建 JSON 复核报告，保存源时间、可选 VTT 原始 ID、输出时间和下标。 |
| `--save-edits 路径` | 新建可重用的 TSV，时间与倍速保留三位小数。各模式均可用。 |
| `--compact` | 取代清单路径，按字幕覆盖范围切分。没有音频分析，无字幕的对白和音乐也可能被排除。 |
| `--gap-ms 1200` | 仅用于自动模式。相邻字幕空白达到该阈值时另起一段，取值为 1 至 60000 毫秒。 |
| `--pad-ms 150` | 仅用于自动模式。片段两端各留指定毫秒，非负且两侧之和须小于空白阈值。开头最早为 0，末段止于最后一条字幕结束时间。 |
| `--strict` | 只要有输出字幕带复核标记，返回 2。 |
| `-h` 或 `--help` | 显示用法。 |

清单每行依次填写原片入点、出点、可选倍速，用空格或 Tab 分隔。支持秒数或 `HH:MM:SS.mmm`，倍速为 0.25 至 4，默认 1。空行和 `#` 开头的注释行会被忽略。按行顺序拼接，可重复或倒序选取原片片段。

```text
# in   out   speed
26     30.6  1
0      11.2  1.25
```

时间范围包含入点，不含出点。只有实际相交的字幕才会输出，截断后仍保留整句。计算时先累计精确的变速时长，再舍入到最近毫秒，恰好半毫秒向上舍入。若整段舍入后长度为 0 毫秒，该段没有可用的字幕空间。

若已导出 24 / 25 / 30 / 50 / 60 fps 的单素材剪辑列表，可按[EDL 导入说明](EDL.md)传入 `--cmx-fps` 或使用带 `# CMX<帧率>` 确认头的文件代替 TSV。

## 读懂复核报告

所有时间均为整数毫秒。下标从 0 开始，与字幕文件内手写的序号无关。报告不含字幕正文和文件路径。

- `sources[j]` 记录第 `j` 条原字幕的 `start`、`end`；若原文件为 WebVTT 且该条带有原始 cue ID，还会包含 `id` 字段。
- `corrected` 记录经过人工改字的成片字幕下标（升序数组；CLI 批处理模式下为空数组 `[]`）。
- `plan.pieces[i]` 对应第 `i + 1` 条输出字幕。`cue.start` 和 `cue.end` 是输出时间，`source` 指向 `sources` 中的原字幕时间，`clip` 指向 `clips` 中的剪辑段。
- `clips[*].rate` 用千分数表示倍速，例如 `1250` 代表 1.25 倍。`plan.boundaries` 从 0 开始，每项依次追加该段累计结束时间。
- `flags` 中的 `left`、`right` 分别指原字幕的开头、结尾被裁掉。`short` 指字幕过短，`overlap` 标记时间重叠的双方。
- `review` 是带任意标记的输出条数，同一条只计一次。`dropped` 列出未被选中的原字幕下标，`repeated` 统计产生多条输出的原字幕数量。后两者本身不会触发严格模式。

## 文件限制与退出码

输入须为 UTF-8 普通文件。字幕最多 5 MiB、50000 条，清单最多 256 KiB、500 段。输出最多 100000 条，字幕文本和位置设置合计最多 1000 万个 UTF-16 单元。时间范围为 0 至 359999999 毫秒。

标准输出只写字幕，错误和复核提示写入标准错误。成功返回 0，参数、文件或处理错误返回 1，严格模式下存在复核项返回 2。报告和清单先在目标目录写完临时文件后再发布。请使用已有且可写的目录。

```sh
node --test tests/cli.test.cjs
```

## 原生 MoonBit 命令行（0.1.1）

在仓库根目录使用带 Native 支持的 MoonBit 工具链。构建后可单独运行可执行文件，不依赖 Node.js。以下命令使用 POSIX Shell。

```sh
moon build --target native --release cmd/main
cue=./_build/native/release/build/cmd/main/main.exe
"$cue" examples/bakery.srt examples/bakery.tsv --format md --max-cps 15
"$cue" examples/bakery.srt examples/short.edl --format json
cat examples/bakery.srt | "$cue" - --compact --format vtt
"$cue" examples/bakery.srt examples/bakery.tsv --format ffmeta > cuts.ffmeta
ffprobe -v error -f ffmetadata -show_chapters cuts.ffmeta
```

原生版一次向标准输出写一份结果。省略 `--format` 跟随原字幕格式，可选 `srt`、`vtt`、`tsv`（清单）、`json`（来源追溯）、`md`（复核清单）、`txt`（含正文逐字稿）、`ffmeta`（章节）。字幕或清单可用一个 `-` 从标准输入读取。沿用上表的 CMX、时长与自动留白参数。命令行错误返回 1，原生版 `--strict` 在时间或可读性有问题时保留标准输出并返回 2，Node 版保持原有的时间检查语义。

## 一次生成多份附件

```sh
node cli.cjs examples/bakery.srt examples/bakery.tsv --audit review.md --max-cps 15 --transcript transcript.txt --chapters bakery.ffmeta > final.srt
```

附件路径须为新文件。读速按去除基础样式和常见空白后的 Unicode 码点数计算，四舍五入到每秒 0.1 字后与上限比较。默认每秒 15 字，可用 `--max-cps` 指定 1 至 999 的整数。行宽计入空格。质检清单省略正文和原始 ID，逐字稿含正文。章节文件以毫秒为单位，跳过舍入为零的片段，保留原片段序号。FFmpeg 可用以下命令将章节加入已剪好的对应视频，视频需与清单使用同一成片时间轴。

```sh
ffmpeg -i edited.mp4 -f ffmetadata -i cuts.ffmeta -map 0 -map_chapters 1 -c copy chaptered.mp4
```

## 双点校准

0.1.2 新增独立的 `--sync` 模式。输入一份已剪辑的字幕，按「字幕时间 1、视频时间 1、字幕时间 2、视频时间 2」给出两个对应点。用英文逗号分隔，支持十进制秒或 `HH:MM:SS.mmm`。两组时间各自严格递增。仅可搭配 `--format srt` 或 `--format vtt`，默认跟随输入格式。输出沿用原有的字幕序列化规则。

```sh
node cli.cjs examples/bakery.srt --sync 0,0.25,40,42.25 --format vtt
moon run --target native cmd/main -- examples/bakery.srt --sync 0,0.25,40,42.25 --format vtt
```

两条命令均应输出从 00:00:00.565 到 00:00:03.085 的第一句。校准点之外会线性外推，出现负时间、超过最大时间或舍入为零时长时，整次转换失败，标准输出保持为空。

MoonBit 调用 `@cuesplice.synchronize(cues, (0, 250), (40000, 42250))`，元组单位为毫秒。也可用 `@cuesplice.sync_sheet(cues, "0,0.25,40,42.25")`。二者返回 `Result[Array[Cue], String]`，保留输入顺序、原始 ID 和定位参数，原数组不变。
