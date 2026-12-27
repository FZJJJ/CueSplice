///|
/// Keep failures recoverable on both sides of the browser / CLI boundary.
fn failure(message : String) -> String {
  let reply : Json = { "ok": false, "error": @json.to_json(message) }
  reply.stringify()
}

///|
fn source_data(data : String) -> Result[Array[Cue], String] {
  if data.length() > 5242880 {
    return Err("原字幕过大，请拆分为 5 MB 内的文件")
  }
  if data.contains_char('\u{0}') {
    return Err("请转存为 UTF-8 字幕后再试")
  }
  parse_captions(data)
}

///|
/// Human-friendly timestamps at the interface, integers everywhere inside.
#export_name("parseClock")
pub fn parse_clock(value : String) -> Int32 {
  match read_time(value) {
    Ok(n) => n
    Err(_) => -1
  }
}

///|
#export_name("inspectSource")
pub fn inspect_source(source : String) -> String {
  let cues = match source_data(source) {
    Ok(list) => list
    Err(msg) => return failure(msg)
  }
  let mut duration = 0
  for c in cues {
    duration = duration.max(c.end)
  }
  let reply : Json = {
    "ok": true,
    "cues": @json.to_json(cues),
    "duration": @json.to_json(duration),
  }
  reply.stringify()
}

///|
#export_name("compactEdits")
pub fn compact_edits(source : String, gap : Int32, pad : Int32) -> String {
  let cues = match source_data(source) {
    Ok(list) => list
    Err(msg) => return failure(msg)
  }
  let cuts = match compact(cues, gap, pad) {
    Ok(list) => list
    Err(msg) => return failure(msg)
  }
  let reply : Json = { "ok": true, "clips": @json.to_json(cuts) }
  reply.stringify()
}

///|
/// One conform operation produces both the printable file and an audit trail.
/// All indexes are zero based, in original file / edit-list order.
#export_name("conform")
pub fn conform(
  source : String,
  edits : String,
  threshold : Int32,
  format : String,
) -> String {
  if format != "srt" && format != "vtt" {
    return failure("导出格式须为 srt 或 vtt")
  }
  let clips = match parse_edits(edits) {
    Ok(list) => list
    Err(msg) => return failure(msg)
  }
  let cues = match source_data(source) {
    Ok(list) => list
    Err(msg) => return failure(msg)
  }
  let plan = match retime(cues, clips, threshold) {
    Ok(value) => value
    Err(msg) => return failure(msg)
  }
  let used = Array::make(cues.length(), 0)
  let dropped : Array[Int32] = []
  let mut review = 0
  let mut repeated = 0
  for piece in plan.pieces {
    used[piece.source] += 1
    if !piece.flags.is_empty() {
      review += 1
    }
  }
  for i, count in used {
    if count == 0 {
      dropped.push(i)
    }
    if count > 1 {
      repeated += 1
    }
  }
  let subtitle = render_captions(plan.pieces.map(p => p.cue), format)
  let reply : Json = {
    "ok": true,
    "version": 1,
    "format": @json.to_json(format),
    "threshold": @json.to_json(threshold),
    "clips": @json.to_json(clips),
    "plan": @json.to_json(plan),
    "dropped": @json.to_json(dropped),
    "repeated": @json.to_json(repeated),
    "review": @json.to_json(review),
    "subtitle": @json.to_json(subtitle),
  }
  reply.stringify()
}
