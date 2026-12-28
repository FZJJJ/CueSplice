///|
/// Accept decimal speed multipliers with at most 3 fractional digits.
/// No floating point or exponent syntax in the interchange format.
fn speed_value(value : StringView) -> Int32 {
  let mut number = 0
  let mut scale = -1
  if value.length() == 0 || value.length() > 8 {
    return -1
  }
  for i, ch in value {
    if ch == '.' && scale < 0 && i > 0 {
      scale = 0
    } else if ch >= '0' && ch <= '9' && scale < 3 {
      number = number * 10 + ch.to_int() - 48
      if scale >= 0 {
        scale += 1
      }
      if number > 4000 {
        return -1
      }
    } else {
      return -1
    }
  }
  match scale {
    -1 => number * 1000
    1 => number * 100
    2 => number * 10
    3 => number
    _ => -1
  }
}

///|
/// Read source in/out and optional playback speed in destination order.
/// Clips are deliberately not sorted or coalesced. Repetition is an edit.
pub fn parse_edits(data : String) -> Result[Array[Clip], String] {
  if data.length() > 262144 {
    return Err("剪辑清单超过 256 Ki 个字符")
  }
  let normalized = data.trim_start(chars="\u{feff}")
  if normalized.split_once("\n") is Some((tag, body)) && tag.trim() == "# CMX25" {
    return parse_cmx(body.to_owned())
  }
  let cuts : Array[Clip] = []
  for row, raw in data.trim_start(chars="\u{feff}").split("\n").to_array() {
    let line = raw.trim()
    if line.is_empty() || line.has_prefix("#") {
      continue
    }
    if cuts.length() >= 500 {
      return Err("请把剪辑清单拆分到每份 500 段以内")
    }
    let fields = line
      .replace_all(old="\t", new=" ")
      .split(" ")
      .filter(f => !f.is_empty())
      .to_array()
    let label = "剪辑清单第 \{row + 1} 行"
    if fields.length() < 2 || fields.length() > 3 {
      return Err(
        "\{label} 需填入入点、出点和可选倍速，用空格或 Tab 分隔",
      )
    }
    let start = match read_time(fields[0].to_owned()) {
      Ok(n) => n
      Err(_) =>
        return Err("\{label} 入点格式有误，请填写秒数或时分秒")
    }
    let end = match read_time(fields[1].to_owned()) {
      Ok(n) => n
      Err(_) =>
        return Err("\{label} 出点格式有误，请填写秒数或时分秒")
    }
    if end <= start {
      return Err("\{label} 的出点必须晚于入点")
    }
    let rate = if fields.length() == 3 { speed_value(fields[2]) } else { 1000 }
    if rate < 250 || rate > 4000 {
      return Err("\{label} 倍速须在 0.25 到 4 之间，最多三位小数")
    }
    cuts.push({ start, end, rate, })
  }
  if cuts.is_empty() {
    return Err("请至少保留一段剪辑")
  }
  Ok(cuts)
}

///|
/// Build an edit list from subtitle coverage, not an audio detector.
/// Merge overlaps and short gaps first, then add handles on both ends.
pub fn compact(
  cues : Array[Cue],
  gap_ms? : Int32 = 1200,
  pad_ms? : Int32 = 150,
) -> Result[Array[Clip], String] {
  let gap = gap_ms
  let pad = pad_ms
  if gap < 1 || gap > 60000 || pad < 0 || pad * 2 >= gap || pad > 30000 {
    return Err(
      "空白阈值需在 1 至 60000 毫秒内，且大于两侧留白之和",
    )
  }
  if cues.is_empty() {
    return Err("原字幕为空")
  }
  let ordered = cues.copy()
  ordered.sort_by((a, b) => a.start - b.start)
  let cuts : Array[Clip] = []
  let mut start = (ordered[0].start - pad).max(0)
  let mut end = ordered[0].end
  for cue in ordered {
    if cue.start - end >= gap {
      cuts.push({ start, end: end + pad, rate: 1000, })
      if cuts.length() >= 500 {
        return Err("将生成超过 500 个片段，请增大空白阈值")
      }
      start = cue.start - pad
    }
    end = end.max(cue.end)
  }
  // The last caption gives the only known lower bound on media duration.
  cuts.push({ start, end, rate: 1000, })
  Ok(cuts)
}
