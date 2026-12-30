///|
/// Runnable MoonBit showcase exercising CueSplice's core library end-to-end
/// across JavaScript, Wasm-GC, and Native targets (`moon run demo`).
const BAKERY_SRT : String =
  #|1
  #|00:00:00,300 --> 00:00:02,600
  #|凌晨四点，街角亮起第一盏灯。
  #|
  #|2
  #|00:00:03,100 --> 00:00:05,500
  #|老周的面包店，已经醒了。
  #|
  #|3
  #|00:00:06,300 --> 00:00:08,800
  #|一袋面粉，一点海盐。
  #|
  #|4
  #|00:00:09,300 --> 00:00:11,500
  #|手揉到发亮，再醒三十分钟。
  #|
  #|5
  #|00:00:14,000 --> 00:00:16,800
  #|醒好的面团，拍出多余的气。
  #|
  #|6
  #|00:00:17,200 --> 00:00:19,800
  #|切块，滚圆，放进烤盘。
  #|
  #|7
  #|00:00:20,500 --> 00:00:22,500
  #|这一步最怕急，急了就不香。
  #|
  #|8
  #|00:00:26,000 --> 00:00:28,000
  #|六点整，第一炉出炉。
  #|
  #|9
  #|00:00:28,500 --> 00:00:30,500
  #|咔嚓。
  #|
  #|10
  #|00:00:31,200 --> 00:00:33,600
  #|第一位客人，推门进来。
  #|
  #|11
  #|00:00:34,200 --> 00:00:36,800
  #|刚出炉的，还烫手。
  #|
  #|12
  #|00:00:37,400 --> 00:00:40,000
  #|街上的早晨，才算开始。
  #|

///|
const BAKERY_EDITS : String =
  #|# in   out   speed
  #|26     30.6  1
  #|0      11.2  1.25
  #|14     20.9  1.5
  #|30.6   40    1
  #|

///|
const FILM_24FPS_EDL : String =
  #|TITLE: bakery_24fps_trailer
  #|FCM: NON-DROP FRAME
  #|001 AX V C 01:00:26:00 01:00:28:12 01:00:00:00 01:00:02:12
  #|* FROM CLIP NAME: bakery_master.mov
  #|002 AX V C 01:00:00:00 01:00:05:12 01:00:02:12 01:00:08:00
  #|* FROM CLIP NAME: bakery_master.mov
  #|003 AX V C 01:00:37:12 01:00:40:00 01:00:08:00 01:00:10:12
  #|* FROM CLIP NAME: bakery_master.mov
  #|

///|
const YOUTUBE_VTT : String =
  #|WEBVTT
  #|Kind: captions
  #|Language: zh-Hans
  #|
  #|hook-01
  #|00:00.200 --> 00:02.400 align:center
  #|<笑声> 欢迎来到凌晨四点的面包店
  #|
  #|pause-after
  #|00:07.000 --> 00:09.500
  #|温度控制：x<220 && t>18 分钟
  #|

///|
fn render_bar(
  width : Int32,
  start : Int32,
  end : Int32,
  total : Int32,
) -> String {
  if total <= 0 || width <= 0 {
    return ""
  }
  let lo = (start.to_int64() * width.to_int64() / total.to_int64()).to_int()
  let hi = (end.to_int64() * width.to_int64() / total.to_int64())
    .to_int()
    .max(lo + 1)
    .min(width)
  let buf = StringBuilder()
  buf.write_char('[')
  for i in 0..<width {
    if i >= lo && i < hi {
      buf.write_char('#')
    } else {
      buf.write_char('.')
    }
  }
  buf.write_char(']')
  buf.to_string()
}

///|
fn run_showcase() -> Result[String, String] {
  let out = StringBuilder()
  // Scenario 1: Nonlinear reorder + mixed speed ramps + targeted revision.
  let cues = match @cuesplice.parse_captions(BAKERY_SRT) {
    Ok(v) => v
    Err(e) => return Err(e)
  }
  let clips = match @cuesplice.parse_edits(BAKERY_EDITS) {
    Ok(v) => v
    Err(e) => return Err(e)
  }
  let plan = match @cuesplice.retime(cues, clips, min_ms=750) {
    Ok(v) => v
    Err(e) => return Err(e)
  }
  let mut source_dur = 0
  for cue in cues {
    source_dur = source_dur.max(cue.end)
  }
  out.write_string("========================================\n")
  out.write_string("CueSplice · MoonBit 原生引擎演示\n")
  out.write_string("========================================\n\n")
  out.write_string(
    "[场景 1] 非线性调序 + 混合变速（原片 \{@cuesplice.format_clock(source_dur)} -> 成片 \{@cuesplice.format_clock(plan.duration())}）\n",
  )
  for i, clip in clips {
    let tag = (i + 1).to_string().pad_start(2, '0')
    let bar = render_bar(28, clip.start, clip.end, source_dur)
    let speed = @cuesplice.format_speed(clip.rate)
    out.write_string(
      "  片段 #\{tag} \{bar} \{@cuesplice.format_clock(clip.start)}..\{@cuesplice.format_clock(clip.end)} (\{speed}) -> 成片 \{@cuesplice.format_clock(plan.boundaries[i])}..\{@cuesplice.format_clock(plan.boundaries[i + 1])}\n",
    )
  }
  out.write_string("\n")
  out.write_string(
    @cuesplice.render_audit_markdown(cues, clips, plan, include_text=true),
  )
  let revised = match
    @cuesplice.apply_corrections(plan, [(8, "这一步最怕急。")]) {
    Ok(v) => v
    Err(e) => return Err(e)
  }
  let report = @cuesplice.build_trace_report(
    cues,
    clips,
    plan,
    @cuesplice.CaptionFormat::Vtt,
    750,
    corrected=[8],
  )
  out.write_string(
    "\n修订第 9 条截断字幕后导出 WebVTT 首尾预览：\n  第 1 条：\{@cuesplice.format_clock(revised[0].start)} --> \{@cuesplice.format_clock(revised[0].end)} | \{revised[0].text}\n  第 9 条：\{@cuesplice.format_clock(revised[8].start)} --> \{@cuesplice.format_clock(revised[8].end)} | \{revised[8].text}\n  隐私追溯报告 JSON 长度：\{report.to_json_string().length()} 字符（已剥离正文，含 corrected=\{report.corrected.length()}）\n\n",
  )

  // Scenario 2: 24 fps CMX 3600 EDL with 01:00:00:00 source timecode origin.
  let edl_clips = match
    @cuesplice.parse_cmx(
      FILM_24FPS_EDL,
      fps=@cuesplice.CmxFps::Fps24,
      origin="01:00:00:00",
    ) {
    Ok(v) => v
    Err(e) => return Err(e)
  }
  let edl_plan = match @cuesplice.retime(cues, edl_clips, min_ms=750) {
    Ok(v) => v
    Err(e) => return Err(e)
  }
  out.write_string(
    "[场景 2] 24 fps CMX 3600 EDL（源时码起点 01:00:00:00 -> 成片 \{@cuesplice.format_clock(edl_plan.duration())}，输出 \{edl_plan.pieces.length()} 条字幕）\n",
  )
  out.write_string("  标准化 TSV 剪辑清单：\n")
  for line in @cuesplice.render_edits(edl_clips).trim_end().split("\n") {
    out.write_string("    \{line}\n")
  }
  out.write_string("\n")

  // Scenario 3: YouTube WebVTT metadata headers + cue IDs + auto silence compaction.
  let yt_cues = match @cuesplice.parse_captions(YOUTUBE_VTT) {
    Ok(v) => v
    Err(e) => return Err(e)
  }
  let auto_clips = match @cuesplice.compact(yt_cues, gap_ms=1200, pad_ms=150) {
    Ok(v) => v
    Err(e) => return Err(e)
  }
  let yt_plan = match @cuesplice.retime(yt_cues, auto_clips, min_ms=750) {
    Ok(v) => v
    Err(e) => return Err(e)
  }
  let yt_report = @cuesplice.build_trace_report(
    yt_cues,
    auto_clips,
    yt_plan,
    @cuesplice.CaptionFormat::Vtt,
    750,
  )
  let yt_vtt = @cuesplice.render_captions(
    yt_plan.pieces.map(p => p.cue),
    @cuesplice.CaptionFormat::Vtt,
  )
  out.write_string(
    "[场景 3] YouTube WebVTT 元数据标头 + 原始 ID 追溯 + 自动去空白\n",
  )
  out.write_string(
    "  自动切分 \{auto_clips.length()} 段，成片 \{@cuesplice.format_clock(yt_plan.duration())}，保留源 ID：[\{yt_report.sources[0].id}, \{yt_report.sources[1].id}]\n",
  )
  out.write_string("  重映射后 WebVTT 片段：\n")
  for line in yt_vtt.trim_end().split("\n") {
    out.write_string("    \{line}\n")
  }
  Ok(out.to_string())
}

///|
fn main {
  match run_showcase() {
    Ok(output) => println(output)
    Err(msg) => abort("CueSplice demo failed: \{msg}")
  }
}
