///|
/// The caller obtains an explicit 25 fps, zero-based source declaration.
/// Read HH:MM:SS:FF as integer frames. No drop-frame or midnight rollover.
fn cmx_ms(tc : StringView) -> Int32? {
  guard tc.length() == 11 else { return None }
  guard tc.split(":").to_array() is [h, m, s, f] else { return None }
  guard h.length() == 2 && m.length() == 2 && s.length() == 2 && f.length() == 2 else {
    return None
  }
  guard caption_number(h, 23) is Some(hours) else { return None }
  guard caption_number(m, 59) is Some(minutes) else { return None }
  guard caption_number(s, 59) is Some(seconds) else { return None }
  guard caption_number(f, 24) is Some(frame) else { return None }
  Some(((hours * 60 + minutes) * 60 + seconds) * 1000 + frame * 40)
}

///|
/// Parse only a single-source straight-cut list. Source order is free,
/// record intervals must touch. Validate every record interval before
/// removing the sequence's starting timecode. Unknown directives fail closed.
fn parse_cmx(source : String) -> Result[Array[Clip], String] {
  if source.length() > 262144 {
    return Err("EDL 超过 256 Ki 个字符")
  }
  if source.contains_char('\u{0000}') {
    return Err("EDL 含空字符，请使用 UTF-8 文本")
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
      "\{label} 需要 HH:MM:SS:FF 格式的非丢帧时间码，帧号范围 00 至 24",
    )
    guard cmx_ms(a) is Some(start) else { return bad }
    guard cmx_ms(b) is Some(end) else { return bad }
    guard cmx_ms(c) is Some(record_in) else { return bad }
    guard cmx_ms(d) is Some(record_out) else { return bad }
    if start >= end || record_in >= record_out {
      return Err("\{label} 出点须晚于入点，不支持跨午夜")
    }
    if end - start != record_out - record_in {
      return Err("\{label} 源片与成片时长不同，不支持变速")
    }
    if expected >= 0 && expected != record_in {
      return Err(
        "\{label} 成片时间须连续，不能有缺口、重叠或乱序",
      )
    }
    cuts.push({ start, end, rate: 1000, })
    expected = record_out
  }
  if cuts.is_empty() {
    return Err("EDL 中没有视频直切事件")
  }
  if named != 0 && named != cuts.length() {
    return Err("EDL 缺少部分素材名，无法确认单一素材")
  }
  Ok(cuts)
}
