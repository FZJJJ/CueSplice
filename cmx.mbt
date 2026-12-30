///|
/// Parse HH:MM:SS:FF as exact integer frames for a non-drop-frame rate.
/// Rejects drop-frame semicolons and midnight rollover (hours 00-23).
fn cmx_frames(tc : StringView, fps : Int32) -> Int32? {
  guard tc.length() == 11 else { return None }
  guard tc.split(":").to_array() is [h, m, s, f] else { return None }
  guard h.length() == 2 && m.length() == 2 && s.length() == 2 && f.length() == 2 else {
    return None
  }
  guard caption_number(h, 23) is Some(hours) else { return None }
  guard caption_number(m, 59) is Some(minutes) else { return None }
  guard caption_number(s, 59) is Some(seconds) else { return None }
  guard caption_number(f, fps - 1) is Some(frame) else { return None }
  Some(((hours * 60 + minutes) * 60 + seconds) * fps + frame)
}

///|
/// Convert a non-negative integer frame count to rounded milliseconds (half-up)
/// without overflowing Int32 for any valid 24-hour timecode up to 60 fps.
fn frames_to_ms(frames : Int32, fps : Int32) -> Int32 {
  let whole_seconds = frames / fps
  let rem_frames = frames % fps
  whole_seconds * 1000 + (rem_frames * 1000 + fps / 2) / fps
}

///|
/// Parse a single-source non-drop-frame CMX 3600 straight-cut EDL.
/// The caller provides an explicit frame rate (default 25 fps) and optional
/// source timecode origin (default "00:00:00:00"). Record continuity and
/// clip durations are validated in exact frame units before conversion to ms.
pub fn parse_cmx(
  source : String,
  fps~ : CmxFps = Fps25,
  origin~ : String = "00:00:00:00",
) -> Result[Array[Clip], String] {
  if source.length() > 262144 {
    return Err("EDL 超过 256 Ki 个字符")
  }
  if source.contains_char('\u{0000}') {
    return Err("EDL 含空字符，请使用 UTF-8 文本")
  }
  let fps_n = fps.frames_per_second()
  let max_frame = (fps_n - 1).to_string().pad_start(2, '0')
  guard cmx_frames(origin.trim(), fps_n) is Some(origin_f) else {
    return Err(
      "EDL 源起始时码格式无效，需为 HH:MM:SS:FF（帧号 00 至 \{max_frame}）",
    )
  }
  let cuts : Array[Clip] = []
  let mut fcm = false
  let mut title = false
  let mut reel = ""
  let mut asset = ""
  let mut named = 0
  let mut expected = -1
  let lines = source
    .trim_start(chars="\u{feff}")
    .replace_all(old="\r\n", new="\n")
    .replace_all(old="\r", new="\n")
  for row, raw in lines.split("\n").to_array() {
    let line = raw.trim()
    if line.is_empty() {
      continue
    }
    let label = "EDL 正文第 \{row + 1} 行"
    if line.has_prefix("TITLE:") {
      if title || fcm {
        return Err("\{label} 标题重复或位置不正确")
      }
      title = true
      continue
    }
    if line.strip_prefix("FCM:") is Some(mode) {
      if fcm || mode.trim() != "NON-DROP FRAME" {
        return Err("\{label} 需要唯一的 FCM: NON-DROP FRAME")
      }
      fcm = true
      continue
    }
    if line.strip_prefix("* FROM CLIP NAME:") is Some(name) {
      let value = name.trim().to_owned()
      if value.is_empty() || named + 1 != cuts.length() {
        return Err(
          "\{label} 素材名须跟在对应事件后，每段仅标一次",
        )
      }
      if named > 0 && asset != value {
        return Err("\{label} 不支持多份素材")
      }
      named += 1
      asset = value
      continue
    }
    if line.has_prefix("*") {
      return Err(
        "\{label} 无法确认附加指令或帧率，仅支持素材名注释",
      )
    }
    if !fcm {
      return Err("\{label} 事件前须有 FCM: NON-DROP FRAME")
    }
    if cuts.length() >= 500 {
      return Err("\{label} 超过 500 段上限")
    }
    let fields = line
      .replace_all(old="\t", new=" ")
      .split(" ")
      .filter(f => !f.is_empty())
      .to_array()
    guard fields is [number, tape, track, edit, a, b, c, d] else {
      return Err(
        "\{label} 需要八列直切事件，不支持转场、变速或附加指令",
      )
    }
    if number.length() < 3 ||
      number.length() > 6 ||
      caption_number(number, 999999) is None {
      return Err("\{label} 事件编号须为 3 到 6 位数字")
    }
    if track != "V" || edit != "C" {
      return Err("\{label} 只支持 V 轨 C 直切，请单独导出视频轨")
    }
    if tape == "BL" || tape == "BLACK" {
      return Err("\{label} 不支持黑场")
    }
    if cuts.is_empty() {
      reel = tape.to_owned()
    } else if reel != tape.to_owned() {
      return Err("\{label} 不支持多个卷号")
    }
    let bad = Err(
      "\{label} 需要 HH:MM:SS:FF 格式的非丢帧时间码，帧号范围 00 至 \{max_frame}",
    )
    guard cmx_frames(a, fps_n) is Some(src_in_f) else { return bad }
    guard cmx_frames(b, fps_n) is Some(src_out_f) else { return bad }
    guard cmx_frames(c, fps_n) is Some(rec_in_f) else { return bad }
    guard cmx_frames(d, fps_n) is Some(rec_out_f) else { return bad }
    if src_in_f >= src_out_f || rec_in_f >= rec_out_f {
      return Err("\{label} 出点须晚于入点，不支持跨午夜")
    }
    if src_in_f < origin_f {
      return Err("\{label} 源入点早于设定的源素材起始时码")
    }
    if src_out_f - src_in_f != rec_out_f - rec_in_f {
      return Err("\{label} 源片与成片时长不同，不支持变速")
    }
    if expected >= 0 && expected != rec_in_f {
      return Err(
        "\{label} 成片时间须连续，不能有缺口、重叠或乱序",
      )
    }
    let start = frames_to_ms(src_in_f - origin_f, fps_n)
    let end = frames_to_ms(src_out_f - origin_f, fps_n)
    cuts.push({ start, end, rate: 1000, })
    expected = rec_out_f
  }
  if cuts.is_empty() {
    return Err("EDL 中没有视频直切事件")
  }
  if named != 0 && named != cuts.length() {
    return Err("EDL 缺少部分素材名，无法确认单一素材")
  }
  Ok(cuts)
}
