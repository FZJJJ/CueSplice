# CueSplice · 剪完视频，让字幕跟上

把采访结尾的一句放到片头，中段提到 1.25 倍速，最后再放一次那句原话。CueSplice 让原字幕跟着这份剪辑清单一起移动。它在浏览器内完成时间换算，标出被截断、过短和重叠的句子，支持对重复出现的同一句分别改字，并可本地关联原片音视频进行离线听声复核。

**在线体验：[https://fzjjj.github.io/CueSplice/](https://fzjjj.github.io/CueSplice/) · Mooncakes 文档：[FZJJJ/cuesplice](https://mooncakes.io/docs/FZJJJ/cuesplice) · 或下载后双击 [index.html](index.html) 离线试用。** 无需账号、网络、构建或 API 密钥。下载源码包后请先解压整个文件夹。只需单文件时，运行 `node scripts/portable.cjs`，然后打开 `release/CueSplice.html`（[Releases](https://github.com/FZJJJ/CueSplice/releases) 保留已发布的稳定版）。命令行、网页与 MoonBit 依赖库共用同一套 `FZJJJ/cuesplice` 引擎。

![面包店案例的双轨时间图和字幕复核表](docs/desktop.png)

## 一分钟验收

1. 默认的[面包店字幕](examples/bakery.srt)共 40 秒。[四段剪辑](examples/bakery.tsv)把原片 26 秒处的出炉镜头放到开头，中间两段分别调为 1.25 和 1.5 倍。成片为 **27.560 秒**，原第 8 句成为第一句。按空格回放字幕，点色块跳转。
2. 点「待复核」查看两条字幕（右下角可自定义过短阈值，默认 750 毫秒）。第 9 句来自原片第 7 句，剪切后只剩约 267 毫秒。点开查看两端时间，也可点击「关联音视频」纯本地载入原片直接听切点原声，核实原话后修改这一次出现的文字。改字纳入撤销栈，调整其他未改动片段时会自动保留已改文字。
3. 点「导出字幕」下载 SRT 或 WebVTT。可另存 TSV 剪辑清单与 JSON 追溯报告。报告包含时码、零起始下标、可选 WebVTT 原始 ID 和标记，不包含正文。TSV 不保存改字，需要下次继续修改时，请另存工程。
4. 想测试剪辑软件导出的文件，可在「导入清单」中选择 CMX 3600，按需选择帧率（24/25/30/50/60 fps 非丢帧）与源素材起始时码，载入 [short.edl](examples/short.edl)（25 fps、零起始）。三段成片应为 **12.800 秒**。详见 [EDL 导入条件](docs/EDL.md)。

[查看手机布局](docs/mobile.png) · [命令行与批处理](docs/CLI.md)

## 0.1.2 · 保存工程、批量改字与双点校准

在[在线工作台](https://fzjjj.github.io/CueSplice/)或[离线单文件版](https://github.com/FZJJJ/CueSplice/releases/download/v0.1.2/CueSplice.html)体验以下功能。MoonBit 开发者可安装 0.1.2，直接调用 `synchronize` 和 `sync_sheet`。

1. **查找替换**。用面包店示例，查找「第一炉」，替换成「第一批」。选「预览替换」核对时间和前后文，再应用。可选择全部成片字幕或仅待复核，支持整批撤销。查找区分大小写，跳过基础样式标签。
2. **保存工程**。点「工程 → 保存工程」下载 `.cuesplice` 文件。刷新后在「工程」中选择文件并恢复。文件含原字幕正文、清单、逐次修订、过短阈值及播放位置，请妥善保管。音视频和撤销记录不写入文件。恢复时重新计算时间轴并校验修订，校验失败保留当前编辑。
3. **双点校准**。如果字幕开头早了 0.25 秒、到 20 秒时早了 0.5 秒，填入两组时间 `0 → 0.25` 和 `20 → 20.5`。下载的副本会把第一句从 0–2 秒校准到 0.250–2.275 秒，工程和原有报告不变。采用两点间线性映射，区间外按同一比例延伸。若中间有删减，请先用剪辑清单处理。

[校准算法](sync.mbt)使用 64 位整数计算，按毫秒四舍五入。命令行示例见[双点校准](docs/CLI.md#双点校准)。

## 0.1.1 · 检查读速并交付成片

在「导出字幕」里选择交付附件，点击「下载附件」。修改同一句话的某次出现后，复核清单和逐字稿都会采用该次修订。

- **Markdown 复核清单**同时检查剪切、重叠、过短和可读性。默认上限为每秒 15 字、2 行、每行 42 字。面包店案例的第 9 句在 17.893 秒开始，读速达到每秒 30 字。清单省略原始 ID 和正文。
- **时间码逐字稿**按成片顺序列出每句起止时间与纯文本，便于交给编辑审稿。文件含正文。
- **FFmetadata 章节**按清单片段生成章节，可用 FFmpeg 写入成片。示例四章的结束时间为 4.600、13.560、18.160 和 27.560 秒。

也可以在仓库根目录直接运行[原生 MoonBit CLI](cmd/main/main.mbt)，支持标准输入、严格检查退出码和七种输出格式。更多用法见[命令行指南](docs/CLI.md)。

```sh
moon run --target native cmd/main -- examples/bakery.srt examples/bakery.tsv --format md
moon run --target native cmd/main -- examples/bakery.srt examples/short.edl --format json
```

## 换成自己的字幕

- 拖入或粘贴 UTF-8 的 SRT / WebVTT（兼容 YouTube 等工具生成的 `Kind:` / `Language:` 元数据标头）。可选点击「关联音视频」或直接拖入本地 MP4 / WebM / MP3 / WAV，通过浏览器 `blob:` URL 纯离线联动播放与复核，不产生任何网络请求。未关联媒体时，原片时长取最晚字幕结束与最晚出点的较大值。
- 直接编辑片段，拖动编号调序，或点编号上移、下移。也可以粘贴清单，每行填写原片入点、出点、可选倍速，空格或 Tab 分隔。支持秒数、`MM:SS.mmm`、`HH:MM:SS.mmm`。倍速为 0.25 至 4，最多三位小数。片段可以重复。
- 「去字幕空白」根据原字幕覆盖区间生成新清单，默认把间隔至少 1200 毫秒的段落分开，每侧留 150 毫秒，末段止于最后一句。这一步没有音频检测，无字幕的音乐或对白也可能被排除，导出前请核对。
- 时间图上轨按原片排布，下轨按成片排布。两轨各自按总长等比缩放。上轨复用片段可能相互遮挡，下轨仍可分别定位。超过 3000 条时略去下轨的小刻线，表格每次加载 100 条，预览同时最多显示四句。导出不受预览条数限制。
- 输入上限为 5 MiB、5 万条字幕和 500 个剪辑片段。最多输出 10 万条，总时长上限 99:59:59.999。支持多行、b/i/u 基础标签及非 HTML 尖括号文本（如 `<笑声>`、`x<10 && y>5`）；内联时间码、ASS 样式、WebVTT `STYLE`/`REGION`/`X-TIMESTAMP-MAP` 与其他 HTML/VTT 样式标签会报错。导出重新编号，保留 VTT 定位（仅 VTT 输出），并将 WebVTT 原始 cue ID 记录到追溯报告的 `sources` 中。

## 作为 MoonBit 库使用

通过 `moon add FZJJJ/cuesplice` 安装（包文档见 [mooncakes.io/docs/FZJJJ/cuesplice](https://mooncakes.io/docs/FZJJJ/cuesplice)）。根包 `FZJJJ/cuesplice` 导出强类型数据结构（`Cue`、`Clip`、`Piece`、`Plan`、`PlanSummary`、`TraceReport`、`CaptionFormat`、`ReviewFlag`、`CmxFps`）与纯函数 API，无需经过 JSON 序列化即可直接在 MoonBit 项目中调用；JS FFI 桥接独立放在子包 [ffi/](ffi/bridge.mbt) 中。

```moonbit
let cues = @cuesplice.parse_captions(srt_text).unwrap()
let clips = [
  @cuesplice.Clip::new(26_000, 30_600),
  @cuesplice.Clip::new(0, 11_200, rate=1250),
]
let plan = @cuesplice.retime(cues, clips, min_ms=750).unwrap()
let audit_md = @cuesplice.render_audit_markdown(cues, clips, plan)
let trace = @cuesplice.build_trace_report(cues, clips, plan, @cuesplice.CaptionFormat::Vtt, 750)
let revised = @cuesplice.apply_corrections(plan, [(0, "第一炉出炉。")]).unwrap()
let vtt = @cuesplice.render_captions(revised, @cuesplice.CaptionFormat::Vtt)
```

完整公开接口签名见 [pkg.generated.mbti](pkg.generated.mbti)，黑盒测试见 [cuesplice_test.mbt](cuesplice_test.mbt)。仓库内置纯 MoonBit 可运行示例包 [demo/main.mbt](demo/main.mbt)，可在 JS / Wasm-GC / Native 三个后端运行，Native 版无需 Node.js：

```sh
moon run demo
moon run --target wasm-gc demo
moon run --target native demo
```

## 引擎与可复现验证

[数据模型](model.mbt)定义核心类型，[解析器](captions.mbt)检查时间和样式，[清单解析器](edits.mbt)处理原片区间与 TSV 序列化，[CMX 模块](cmx.mbt)按精确帧单位校验多帧率直切事件。[映射引擎](retime.mbt)在原时间轴按事件扫描，只为实际相交的片段生成字幕。区间左闭右开，所以切点恰好碰到一句话的起点时不会重复收录。

片段时长按整数倍速的公共分母累计，再四舍五入到毫秒，避免每段各自舍入引起长期漂移。交集小于 1 毫秒时尽量在片段内保留 1 毫秒。如果片段本身舍入为零长，就不产生字幕。切到半句话会保留全文并打标，无法自动推断哪几个字被剪掉。默认不足 750 毫秒标记为过短。重叠会标记双方。

[修订模块](review.mbt)按成片索引校验并应用文字修改，[复核报告模块](report.mbt)生成隐私追溯 `TraceReport` JSON 与 Markdown 复核表，[JS 桥接子包](ffi/bridge.mbt)供网页和 CLI 调用。JS 产物与示例已随仓库提供。只做快速验收需要 Node.js 20 或以上。

```sh
node --test tests/cli.test.cjs
node cli.cjs examples/bakery.srt examples/bakery.tsv --format vtt
```

修改 MoonBit 源码后运行以下命令。实测工具链为 moon 0.1.20261218、moonc v1.0.0-rc3、Node.js 24。构建脚本会刷新网页和命令行共用的 `web/core.js` 以及示例。

```sh
moon fmt --check
moon check --target all --deny-warn
moon test --target all --deny-warn
moon test --target all --release --deny-warn
moon build --target native --release cmd/main
node scripts/build.cjs
node scripts/portable.cjs
node --test tests/cli.test.cjs tests/native.test.cjs
```

可选的浏览器回归测试需要本机 Chrome 和可由 Node 加载的 puppeteer-core 26。非 macOS 环境请用 `CHROME_PATH` 指定浏览器可执行文件。测试会在临时目录校验实际下载的字幕和报告。

```sh
node tests/browser.cjs
node tests/browser.cjs release/CueSplice.html
```

2026 年 12 月 31 日实测，JS、Wasm、Wasm-GC、Native 的 Debug 与 Release 各通过 52 项测试（含 128 组随机剪辑与 512 组异常输入），`moon run demo` 在 JS / Wasm-GC / Native 三端均通过，CLI 通过 17 项。普通网页和单文件版均在 Chrome 桌面及模拟手机尺寸下通过，包含工程恢复与损坏文件保护、批量替换、双点校准、无 HTTP 请求、错误恢复、自定义短字幕阈值、多帧率 EDL、文字修订保留与撤销、离线本地音视频联动复核和文件下载检查。

## 许可与开发说明

本项目采用 [MIT 许可证](LICENSE)。示例故事与清单为项目原创。编译产物含 MoonBit 标准库代码，见 [Apache 2.0 许可](docs/third-party/LICENSE)及[第三方声明](docs/third-party/NOTICE)。

首版原型由 Codex 辅助完成选题、初始实现、测试和文档，随后由开发者结合 AI 助手继续重构为强类型 MoonBit 库 + 独立 FFI 子包，并迭代增强了多帧率 EDL、WebVTT 兼容及离线本地音视频联动复核能力。初始提交使用 CueSplice Development 通用署名，完整开发与提交历史托管于 [GitHub](https://github.com/FZJJJ/CueSplice)，自动检查见 [GitHub Actions](https://github.com/FZJJJ/CueSplice/actions/workflows/ci.yml)。工具运行无需在线模型，默认不持久化输入。
