///|
/// Limit the accumulator before its next multiplication. All callers use a
/// bound of at most 359999, so the intermediate is safe even on JS targets.
fn caption_number(raw : StringView, limit : Int32) -> Int32? {
  guard !raw.is_empty() else { return None }
  let mut n = 0
  for ch in raw {
    guard ch >= '0' && ch <= '9' else { return None }
    n = n * 10 + (ch.to_int() - 48)
    guard n <= limit else { return None }
  }
  Some(n)
}

///|
#derive(Eq)
priv enum ClockSyntax {
  Cut
  SubRip
  WebVtt
}

///|
/// Caption files are stricter than cut sheets. In particular "1.250" is
/// valid on a cut sheet but cannot silently replace a malformed SRT clock.
fn caption_clock(
  raw : StringView,
  syntax : ClockSyntax,
) -> Result[Int32, String] {
  let bad = Err(
    "时间码格式错误或超出 00:00:00.000 至 99:59:59.999 范围",
  )
  guard !raw.is_empty() && raw.length() <= 12 else { return bad }
  let (clock, ms) = match raw.find_by(c => c == '.' || c == ',') {
    None if syntax == Cut => (raw, 0)
    None => return bad
    Some(at) => {
      let frac = raw[at + 1:]
      if syntax != Cut && frac.length() != 3 {
        return bad
      }
      if syntax == WebVtt && raw.get_char(at) != Some('.') {
        return bad
      }
      guard caption_number(frac, 999) is Some(part) else { return bad }
      let factor = match frac.length() {
        1 => 100
        2 => 10
        3 => 1
        _ => return bad
      }
      (raw[:at], part * factor)
    }
  }
  let total_seconds = match clock.split(":").to_array() {
    [s] if syntax == Cut => {
      guard caption_number(s, 359999) is Some(sec) else { return bad }
      sec
    }
    [m, s] if syntax != SubRip => {
      guard m.length() == 2 && s.length() == 2 else { return bad }
      guard caption_number(m, 59) is Some(min) else { return bad }
      guard caption_number(s, 59) is Some(sec) else { return bad }
      min * 60 + sec
    }
    [h, m, s] => {
      guard h.length() == 2 && m.length() == 2 && s.length() == 2 else {
        return bad
      }
      guard caption_number(h, 99) is Some(hr) else { return bad }
      guard caption_number(m, 59) is Some(min) else { return bad }
      guard caption_number(s, 59) is Some(sec) else { return bad }
      hr * 3600 + min * 60 + sec
    }
    _ => return bad
  }
  Ok(total_seconds * 1000 + ms)
}

///|
/// Parse a cut-sheet timestamp (seconds, MM:SS.mmm, or HH:MM:SS.mmm) into milliseconds.
pub fn parse_clock(value : String) -> Result[Int32, String] {
  caption_clock(value.trim(), Cut)
}

///|
fn read_time(value : String) -> Result[Int32, String] {
  parse_clock(value)
}

///|
/// Format an integer millisecond timestamp as HH:MM:SS<sep>mmm.
pub fn format_clock(ms : Int32, separator~ : String = ".") -> String {
  stamp(ms, separator)
}

///|
fn stamp(ms : Int32, sep : String) -> String {
  let h = (ms / 3600000).to_string().pad_start(2, '0')
  let m = (ms / 60000 % 60).to_string().pad_start(2, '0')
  let s = (ms / 1000 % 60).to_string().pad_start(2, '0')
  let f = (ms % 1000).to_string().pad_start(3, '0')
  "\{h}:\{m}:\{s}\{sep}\{f}"
}

///|
fn caption_digits(token : StringView) -> Bool {
  !token.is_empty() && token.all(c => c >= '0' && c <= '9')
}

///|
/// Percentages are checked as strings to reject rounding past 100%.
fn vtt_percent(token : StringView) -> Bool {
  guard token.strip_suffix("%") is Some(number) else { return false }
  match number.split_once(".") {
    None => caption_number(number, 100) is Some(_)
    Some((whole, fraction)) => {
      guard caption_number(whole, 100) is Some(n) else { return false }
      caption_digits(fraction) && (n < 100 || fraction.all(c => c == '0'))
    }
  }
}

///|
fn vtt_setting(key : StringView, value : StringView) -> Bool {
  match key {
    "align" => value is ("start" | "center" | "end" | "left" | "right")
    "vertical" => value is ("rl" | "lr")
    "size" => vtt_percent(value)
    "line" | "position" => {
      let coordinate = match value.split_once(",") {
        None => value
        Some((number, side)) => {
          let valid = if key == "line" {
            side is ("start" | "center" | "end")
          } else {
            side is ("line-left" | "center" | "line-right" | "auto")
          }
          guard valid else { return false }
          number
        }
      }
      if key == "position" {
        return vtt_percent(coordinate)
      }
      let integer = coordinate.strip_prefix("-").unwrap_or(coordinate)
      coordinate == "auto" || caption_digits(integer) || vtt_percent(coordinate)
    }
    _ => false
  }
}

///|
fn vtt_settings(raw : StringView) -> Result[String, String] {
  let keys : Array[StringView] = []
  for setting in raw.replace_all(old="\t", new=" ").split(" ") {
    if setting.is_empty() {
      continue
    }
    guard setting.split_once(":") is Some((key, value)) else {
      return Err("WebVTT 定位参数缺少冒号")
    }
    if key == "region" {
      return Err("暂不支持 WebVTT 区域定位 REGION")
    }
    if keys.contains(key) {
      return Err("WebVTT 定位参数重复")
    }
    guard vtt_setting(key, value) else {
      return Err(
        "WebVTT 定位参数无效，仅支持 align、vertical、line、position、size",
      )
    }
    keys.push(key)
  }
  Ok(raw.to_owned())
}

///|
fn caption_timing(
  line : StringView,
  is_vtt : Bool,
) -> Result[(Int32, Int32, String), String] {
  guard line.split_once("-->") is Some((left, right)) else {
    return Err("缺少时间分隔符 -->")
  }
  let lo = left.trim_end()
  let rest = right.trim_start()
  if lo.length() == left.length() || rest.length() == right.length() {
    return Err("--> 两侧需要空格或制表符")
  }
  let split = rest.find_by(c => c == ' ' || c == '\t').unwrap_or(rest.length())
  let syntax : ClockSyntax = if is_vtt { WebVtt } else { SubRip }
  let start = match caption_clock(lo, syntax) {
    Ok(time) => time
    Err(e) => return Err("开始\{e}")
  }
  let end = match caption_clock(rest[:split], syntax) {
    Ok(time) => time
    Err(e) => return Err("结束\{e}")
  }
  guard end > start else { return Err("结束时间必须晚于开始时间") }
  let settings = rest[split:].trim()
  if settings.is_empty() {
    return Ok((start, end, ""))
  }
  guard is_vtt else {
    return Err("无法保留 SRT 时间码后的附加参数")
  }
  match vtt_settings(settings) {
    Ok(value) => Ok((start, end, value))
    Err(e) => Err(e)
  }
}

///|
fn is_ascii_letter(ch : Char) -> Bool {
  (ch >= 'a' && ch <= 'z') || (ch >= 'A' && ch <= 'Z')
}

///|
fn is_vtt_metadata_header(line : StringView) -> Bool {
  if line.contains("-->") {
    return false
  }
  guard line.split_once(":") is Some((key, _)) else { return false }
  let name = key.trim()
  if name.is_empty() {
    return false
  }
  for ch in name {
    guard is_ascii_letter(ch) || (ch >= '0' && ch <= '9') || ch == '-' else {
      return false
    }
  }
  // Reject timestamp-mapping headers which alter media timebase.
  let lower = name.to_lower()
  lower != "x-timestamp-map"
}

///|
/// Keep text inert. Inline WebVTT timestamps, ASS overrides, and HTML/VTT
/// markup tags (other than b/i/u) are rejected, while plain non-HTML
/// angle-bracket text such as `<笑声>` or `x<10 && y>5` is preserved.
fn caption_markup_supported(line : StringView) -> Bool {
  if line.contains("{\\") {
    return false
  }
  let parts = line.split("<")
  ignore(parts.next())
  for part in parts {
    if part.before(">") is Some(tag) {
      if tag.is_empty() || tag.has_prefix(" ") || tag.has_prefix("\t") {
        continue
      }
      match tag {
        "i"
        | "/i"
        | "b"
        | "/b"
        | "u"
        | "/u"
        | "I"
        | "/I"
        | "B"
        | "/B"
        | "U"
        | "/U" => continue
        _ => ()
      }
      match tag.get_char(0) {
        Some(ch) if is_ascii_letter(ch) || ch == '!' || ch == '?' =>
          return false
        Some('/') =>
          if tag.get_char(1) is Some(next) && is_ascii_letter(next) {
            return false
          }
        Some(ch) if ch >= '0' && ch <= '9' =>
          if tag.contains(":") {
            return false
          }
        _ => ()
      }
    }
  }
  true
}

///|
/// Parse UTF-8 SRT or WebVTT captions into millisecond-accurate cues.
/// Fails closed on malformed clocks, unsupported blocks, or inline timestamps.
pub fn parse_captions(source : String) -> Result[Array[Cue], String] {
  if source.length() > 5242880 {
    return Err("原字幕过大，请拆分为 5 MB 内的文件")
  }
  if source.contains_char('\u{0000}') {
    return Err("字幕含空字符，请检查文件编码")
  }
  let normalized = source
    .replace_all(old="\r\n", new="\n")
    .replace_all(old="\r", new="\n")
  let body = normalized.strip_prefix("\u{feff}").unwrap_or(normalized[:])
  let lines = body.split("\n")
  let cues = []
  let mut number = 0
  let mut first = true
  let mut is_vtt = false
  for raw in lines {
    number += 1
    let line = raw.trim()
    if line.is_empty() {
      continue
    }
    if first {
      first = false
      if line == "WEBVTT" ||
        line.has_prefix("WEBVTT ") ||
        line.has_prefix("WEBVTT\t") {
        is_vtt = true
        if line.contains("-->") {
          return Err("第 \{number} 行的 WEBVTT 标头不能包含 -->")
        }
        // Allow harmless WebVTT metadata headers (e.g. YouTube Kind:/Language:)
        // until the first blank line, while still rejecting X-TIMESTAMP-MAP.
        for next in lines {
          number += 1
          let header_line = next.trim()
          if header_line.is_empty() {
            break
          }
          if !is_vtt_metadata_header(header_line) {
            return Err(
              "第 \{number} 行应留空或为标准元数据，暂不支持 X-TIMESTAMP-MAP 等扩展标头",
            )
          }
        }
        continue
      }
    }
    if is_vtt {
      if line == "NOTE" || line.has_prefix("NOTE ") || line.has_prefix("NOTE\t") {
        if line.contains("-->") {
          return Err("第 \{number} 行的 NOTE 不能包含 -->")
        }
        for comment in lines {
          number += 1
          if comment.is_blank() {
            break
          }
          if comment.contains("-->") {
            return Err("第 \{number} 行的 NOTE 后可能缺少空行")
          }
        }
        continue
      }
      if line == "STYLE" ||
        line == "REGION" ||
        line.has_prefix("X-TIMESTAMP-MAP") {
        return Err(
          "第 \{number} 行包含无法保留的 WebVTT 样式、区域或时间映射",
        )
      }
    }
    let (cue_id, timing) = if line.contains("-->") {
      ("", line)
    } else {
      if !is_vtt && !caption_digits(line) {
        return Err(
          "第 \{number} 行应为 SRT 数字序号或时间码，WebVTT 文件请添加 WEBVTT 标头",
        )
      }
      guard lines.next() is Some(next) else {
        return Err("第 \{number} 行标识符后缺少时间码")
      }
      number += 1
      let id = if is_vtt { line.to_owned() } else { "" }
      (id, next.trim())
    }
    let (start, end, settings) = match caption_timing(timing, is_vtt) {
      Err(reason) => return Err("第 \{number} 行\{reason}")
      Ok(result) => result
    }
    let timing_line = number
    let text = StringBuilder()
    for payload in lines {
      number += 1
      if payload.is_blank() {
        break
      }
      if payload.contains("-->") {
        return Err(
          "第 \{number} 行含 -->，请检查字幕之间是否缺少空行",
        )
      }
      if !caption_markup_supported(payload) {
        return Err(
          "第 \{number} 行含内联时间码或无法保留的样式，仅支持 b、i、u 标签",
        )
      }
      if !text.is_empty() {
        text.write_char('\n')
      }
      text.write_view(payload)
    }
    if text.is_empty() {
      return Err("第 \{timing_line} 行时间码后缺少字幕正文")
    }
    if cues.length() >= 50000 {
      return Err("字幕数量超出 50000 条限制")
    }
    cues.push(Cue::{ start, end, settings, text: text.to_string(), id: cue_id, })
  }
  if cues.is_empty() {
    return Err("未找到字幕，请导入 SRT 或 WebVTT 文件")
  }
  Ok(cues)
}

///|
/// Serialize cues to SRT or WebVTT. WebVTT settings are kept only in VTT output.
pub fn render_captions(cues : Array[Cue], format : CaptionFormat) -> String {
  let is_vtt = format == Vtt
  let sep = if is_vtt { "." } else { "," }
  let out = StringBuilder()
  if is_vtt {
    out.write_string("WEBVTT\n\n")
  }
  for index, cue in cues {
    if !is_vtt {
      out.write_string("\{index + 1}\n")
    }
    out.write_string(stamp(cue.start, sep))
    out.write_string(" --> ")
    out.write_string(stamp(cue.end, sep))
    if is_vtt && !cue.settings.is_empty() {
      out.write_char(' ')
      out.write_string(cue.settings)
    }
    out.write_char('\n')
    out.write_string(cue.text)
    out.write_string("\n\n")
  }
  out.to_string()
}
