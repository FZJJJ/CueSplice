# CueSplice · 剪完视频，让字幕跟上

把采访结尾的一句放到片头，中段提到 1.25 倍速，最后再放一次那句原话。CueSplice 让原字幕跟着这份剪辑清单一起移动。它在浏览器内完成时间换算，标出被截断、过短和重叠的句子，支持对重复出现的同一句分别改字。

**双击 [index.html](index.html) 即可试用。** 无需账号、网络、构建或 API 密钥。下载源码包后请先解压整个文件夹。只需单文件时，运行 `node scripts/portable.cjs`，然后打开 `release/CueSplice.html`。命令行和网页使用同一套 MoonBit 引擎。

![面包店案例的双轨时间图和字幕复核表](docs/desktop.png)

## 一分钟验收

1. 默认的[面包店字幕](examples/bakery.srt)共 40 秒。[四段剪辑](examples/bakery.tsv)把原片 26 秒处的出炉镜头放到开头，中间两段分别调为 1.25 和 1.5 倍。成片为 **27.560 秒**，原第 8 句成为第一句。按空格回放字幕，点色块跳转。
2. 点「待复核」查看两条字幕。第 9 句来自原片第 7 句，剪切后只剩约 267 毫秒。点开查看两端时间，核实原话后可以修改这一次出现的文字，保留时间标记。改字不会改动源文件。
3. 点「导出字幕」下载 SRT 或 WebVTT。可另存 TSV 剪辑清单与 JSON 追溯报告。报告包含时码、零起始下标和标记，不包含正文。**先定剪辑，再改字**。更改剪辑会重新生成正文，撤销剪辑可以恢复之前的修订。清单不保存改字，关闭页面前请下载最终字幕。
4. 想测试剪辑软件导出的文件，可在「导入清单」中选择 CMX 3600，确认素材为 25 fps、零起始，载入 [short.edl](examples/short.edl)。三段成片应为 **12.800 秒**。详见 [EDL 导入条件](docs/EDL.md)。

[查看手机布局](docs/mobile.png) · [命令行与批处理](docs/CLI.md)

## 换成自己的字幕

- 拖入或粘贴 UTF-8 的 SRT / WebVTT。网页不读取视频，原片时长取最晚字幕结束与最晚出点的较大值。若片尾留白重要，请填写实际出点。
- 直接编辑片段，拖动编号调序，或点编号上移、下移。也可以粘贴清单，每行填写原片入点、出点、可选倍速，空格或 Tab 分隔。支持秒数、`MM:SS.mmm`、`HH:MM:SS.mmm`。倍速为 0.25 至 4，最多三位小数。片段可以重复。
- 「去字幕空白」根据原字幕覆盖区间生成新清单，默认把间隔至少 1200 毫秒的段落分开，每侧留 150 毫秒，末段止于最后一句。这一步没有音频检测，无字幕的音乐或对白也可能被排除，导出前请核对。
- 时间图上轨按原片排布，下轨按成片排布。两轨各自按总长等比缩放。上轨复用片段可能相互遮挡，下轨仍可分别定位。超过 3000 条时略去下轨的小刻线，表格每次加载 100 条，预览同时最多显示四句。导出不受预览条数限制。
- 输入上限为 5 MiB、5 万条字幕和 500 个剪辑片段。最多输出 10 万条，总时长上限 99:59:59.999。支持多行和 b、i、u 基础标签，预览仅显示文字。高级样式、区域和内联时间码会报错。导出重新编号，去掉 VTT 标头说明、原 ID 和 NOTE 注释，VTT 定位只在 VTT 输出中保留。

## 引擎与可复现验证

[解析器](captions.mbt)检查时间和样式，[清单解析器](edits.mbt)处理原片区间，[CMX 模块](cmx.mbt)校验直切事件。[映射引擎](retime.mbt)在原时间轴按事件扫描，只为实际相交的片段生成字幕。区间左闭右开，所以切点恰好碰到一句话的起点时不会重复收录。

片段时长按整数倍速的公共分母累计，再四舍五入到毫秒，避免每段各自舍入引起长期漂移。交集小于 1 毫秒时尽量在片段内保留 1 毫秒。如果片段本身舍入为零长，就不产生字幕。切到半句话会保留全文并打标，无法自动推断哪几个字被剪掉。默认不足 750 毫秒标记为过短。重叠会标记双方。

[接口](bridge.mbt)供网页和 CLI 调用，[文字修订](review.mbt)按成片索引应用。JS 产物与示例已随仓库提供。只做快速验收需要 Node.js 20 或以上。

```sh
node --test tests/cli.test.cjs
node cli.cjs examples/bakery.srt examples/bakery.tsv --format vtt
```

修改 MoonBit 源码后运行以下命令。实测工具链为 moon 0.1.20261218、moonc v1.0.0-rc3、Node.js 24。构建脚本会刷新网页和命令行共用的 `web/core.js` 以及示例。

```sh
moon test --target js --deny-warn
moon test --target wasm-gc --deny-warn
moon test --target native --deny-warn
node scripts/build.cjs
node scripts/portable.cjs
node --test tests/cli.test.cjs
```

可选的浏览器回归测试需要本机 Chrome 和可由 Node 加载的 puppeteer-core 26。非 macOS 环境请用 `CHROME_PATH` 指定浏览器可执行文件。测试会在临时目录校验实际下载的字幕和报告。

```sh
node tests/browser.cjs
node tests/browser.cjs release/CueSplice.html
```

2026 年 12 月 28 日实测，三个编译目标各通过 31 项核心测试，CLI 通过 10 项。普通网页和单文件版均在 Chrome 桌面及模拟手机尺寸下通过，包含无 HTTP 请求、错误恢复、修订、撤销、EDL 和文件下载检查。

## 许可与开发说明

本项目采用 [MIT 许可证](LICENSE)。示例故事与清单为项目原创。编译产物含 MoonBit 标准库代码，见 [Apache 2.0 许可](docs/third-party/LICENSE)及[第三方声明](docs/third-party/NOTICE)。

首版原型由 Codex 根据开发者的任务要求完成选题、主要实现、测试和文档。初始提交在本地完成，使用 CueSplice Development 通用署名，随后将原始历史推送至 [GitHub](https://github.com/FZJJJ/CueSplice)。后续自动检查见 [GitHub Actions](https://github.com/FZJJJ/CueSplice/actions/workflows/ci.yml)。工具运行无需在线模型，默认不持久化输入。
