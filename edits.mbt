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
/// Parse an explicit CMX confirmation header such as `# CMX25` or
/// `# CMX24 ORIGIN 01:00:00:00`. Returns None when the line is not a CMX header.
fn parse_cmx_header(line : StringView) -> Result[(CmxFps, String)?, String] {
  let trimmed = line.trim()
  guard trimmed.strip_prefix("# CMX") is Some(rest) else { return Ok(None) }
  let tokens = rest
    .replace_all(old="\t", new=" ")
    .split(" ")
    .filter(f => !f.is_empty())
    .to_array()
  guard !tokens.is_empty() else {
    return Err(
      "EDL 确认头缺少帧率，请使用 # CMX24 / # CMX25 / # CMX30 / # CMX50 / # CMX60",
    )
  }
  let fps = match tokens[0] {
    "24" => Fps24
    "25" => Fps25
    "30" => Fps30
    "50" => Fps50
    "60" => Fps60
    _ =>
      return Err(
        "EDL 帧率仅支持 24、25、30、50 或 60 fps（如 # CMX25）",
      )
  }
  let origin = match tokens {
    [_] => "00:00:00:00"
    [_, keyword, tc] if keyword == "ORIGIN" => tc.to_owned()
    _ =>
      return Err(
        "EDL 确认头格式应为 # CMX<帧率> 或 # CMX<帧率> ORIGIN HH:MM:SS:FF",
      )
  }
  Ok(Some((fps, origin)))
}

///|
/// Read source in/out and optional playback speed in destination order.
/// Supports TSV edit lists and explicitly tagged CMX 3600 EDLs (`# CMX24`..`# CMX60`).
/// Clips are deliberately not sorted or coalesced. Repetition is an edit.
pub fn parse_edits(data : String) -> Result[Array[Clip], String] {
  if data.length() > 262144 {
    return Err("剪辑清单超过 256 Ki 个字符")
  }
  let normalized = data
    .trim_start(chars="\u{feff}")
    .replace_all(old="\r\n", new="\n")
    .replace_all(old="\r", new="\n")
  if normalized.split_once("\n") is Some((tag, body)) {
    match parse_cmx_header(tag) {
      Err(msg) => return Err(msg)
      Ok(Some((fps, origin))) =>
        return parse_cmx(body.to_owned(), fps~, origin~)
      Ok(None) => ()
    }
  } else {
    match parse_cmx_header(normalized[:]) {
      Err(msg) => return Err(msg)
      Ok(Some(_)) => return Err("EDL 中没有视频直切事件")
      Ok(None) => ()
    }
  }
  let cuts : Array[Clip] = []
  for row, raw in normalized.split("\n").to_array() {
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
fn format_milli(n : Int32) -> String {
  let whole = n / 1000
  let frac = (n % 1000).to_string().pad_start(3, '0')
  "\{whole}.\{frac}"
}

///|
/// Serialize clips as a replayable millisecond-precision TSV edit sheet.
pub fn render_edits(clips : Array[Clip]) -> String {
  let out = StringBuilder()
  out.write_string("# in\tout\tspeed\n")
  for clip in clips {
    out.write_string(format_milli(clip.start))
    out.write_char('\t')
    out.write_string(format_milli(clip.end))
    out.write_char('\t')
    out.write_string(format_milli(clip.rate))
    out.write_char('\n')
  }
  out.to_string()
}

///|
/// Build an edit list from subtitle coverage, not an audio detector.
/// Merge overlaps and short gaps first, then add handles on both ends.
pub fn compact(
  cues : Array[Cue],
  gap_ms~ : Int32 = 1200,
  pad_ms~ : Int32 = 150,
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
