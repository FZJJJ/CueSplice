///|
/// Keep failures recoverable on both sides of the browser / CLI boundary.
fn failure(message : String) -> String {
  let reply : Json = { "ok": false, "error": @json.to_json(message) }
  reply.stringify()
}

///|
fn source_data(data : String) -> Result[Array[@cuesplice.Cue], String] {
  if data.length() > 5242880 {
    return Err("原字幕过大，请拆分为 5 MB 内的文件")
  }
  if data.contains_char('\u{0}') {
    return Err("请转存为 UTF-8 字幕后再试")
  }
  @cuesplice.parse_captions(data)
}

///|
/// Human-friendly timestamps at the interface, integers everywhere inside.
#export_name("parseClock")
pub fn parse_clock(value : String) -> Int32 {
  match @cuesplice.parse_clock(value) {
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
  let cuts = match @cuesplice.compact(cues, gap_ms=gap, pad_ms=pad) {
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
  let fmt = match @cuesplice.CaptionFormat::parse(format) {
    Ok(v) => v
    Err(msg) => return failure(msg)
  }
  let clips = match @cuesplice.parse_edits(edits) {
    Ok(list) => list
    Err(msg) => return failure(msg)
  }
  let cues = match source_data(source) {
    Ok(list) => list
    Err(msg) => return failure(msg)
  }
  let plan = match @cuesplice.retime(cues, clips, min_ms=threshold) {
    Ok(value) => value
    Err(msg) => return failure(msg)
  }
  let summary = plan.summary(cues.length())
  let subtitle = @cuesplice.render_captions(plan.pieces.map(p => p.cue), fmt)
  let reply : Json = {
    "ok": true,
    "version": 1,
    "format": @json.to_json(fmt),
    "threshold": @json.to_json(threshold),
    "clips": @json.to_json(clips),
    "plan": @json.to_json(plan),
    "dropped": @json.to_json(summary.dropped),
    "repeated": @json.to_json(summary.repeated),
    "review": @json.to_json(summary.review),
    "subtitle": @json.to_json(subtitle),
  }
  reply.stringify()
}

///|
#export_name("correct")
pub fn correct(
  source : String,
  edits : String,
  format : String,
  patches : String,
) -> String {
  render_revised(source, edits, format, patches, None)
}

///|
/// Calibrate revised pieces directly, including plans larger than the input limit.
#export_name("syncPlan")
pub fn sync_plan(
  source : String,
  edits : String,
  format : String,
  patches : String,
  anchors : String,
) -> String {
  render_revised(source, edits, format, patches, Some(anchors))
}

///|
fn render_revised(
  source : String,
  edits : String,
  format : String,
  patches : String,
  anchors : String?,
) -> String {
  let fmt = match @cuesplice.CaptionFormat::parse(format) {
    Ok(v) => v
    Err(_) => return failure("未知字幕格式")
  }
  if patches.length() > 10485760 {
    return failure("修订内容过多，请拆分项目")
  }
  let changes : Array[(Int32, String)] = @json.from_json(@json.parse(patches)) catch {
    _ => return failure("修订数据格式不正确")
  }
  let cues = match source_data(source) {
    Ok(xs) => xs
    Err(e) => return failure(e)
  }
  let clips = match @cuesplice.parse_edits(edits) {
    Ok(xs) => xs
    Err(e) => return failure(e)
  }
  let plan = match @cuesplice.retime(cues, clips, min_ms=0) {
    Ok(value) => value
    Err(e) => return failure(e)
  }
  let revised = match @cuesplice.apply_corrections(plan, changes) {
    Ok(xs) => xs
    Err(e) => return failure(e)
  }
  let out = match anchors {
    None => revised
    Some(raw) =>
      match @cuesplice.sync_sheet(revised, raw) {
        Ok(xs) => xs
        Err(e) => return failure(e)
      }
  }
  let reply : Json = {
    "ok": true,
    "subtitle": @json.to_json(@cuesplice.render_captions(out, fmt)),
  }
  reply.stringify()
}

///|
/// Build exports against the same occurrence-indexed revisions as the editor.
#export_name("deliver")
pub fn deliver(
  source : String,
  edits : String,
  threshold : Int32,
  patches : String,
  kind : String,
  cps : Int32,
) -> String {
  if patches.length() > 10485760 {
    return failure("修订内容过多，请拆分项目")
  }
  let changes : Array[(Int32, String)] = @json.from_json(@json.parse(patches)) catch {
    _ => return failure("修订数据格式不正确")
  }
  let cues = match source_data(source) {
    Ok(xs) => xs
    Err(e) => return failure(e)
  }
  let clips = match @cuesplice.parse_edits(edits) {
    Ok(xs) => xs
    Err(e) => return failure(e)
  }
  let plan = match @cuesplice.retime(cues, clips, min_ms=threshold) {
    Ok(x) => x
    Err(e) => return failure(e)
  }
  let revised = match @cuesplice.apply_corrections(plan, changes) {
    Ok(xs) => xs
    Err(e) => return failure(e)
  }
  for i, cue in revised {
    plan.pieces[i] = { ..plan.pieces[i], cue, }
  }
  let body = match kind {
    "txt" => @cuesplice.render_transcript(revised)
    "ffmeta" => @cuesplice.render_chapters(plan)
    "md" =>
      match @cuesplice.render_quality_report(cues, clips, plan, max_cps=cps) {
        Ok(s) => s
        Err(e) => return failure(e)
      }
    _ => return failure("未知交付格式")
  }
  let reply : Json = { "ok": true, "body": @json.to_json(body) }
  reply.stringify()
}

///|
/// Calibrate a rendered subtitle copy, leaving the edit plan unchanged.
#export_name("syncCopy")
pub fn sync_copy(source : String, anchors : String, format : String) -> String {
  let fmt = match @cuesplice.CaptionFormat::parse(format) {
    Ok(v) => v
    Err(e) => return failure(e)
  }
  let cues = match source_data(source) {
    Ok(xs) => xs
    Err(e) => return failure(e)
  }
  let output = match @cuesplice.sync_sheet(cues, anchors) {
    Ok(xs) => xs
    Err(e) => return failure(e)
  }
  let reply : Json = {
    "ok": true,
    "subtitle": @json.to_json(@cuesplice.render_captions(output, fmt)),
  }
  reply.stringify()
}
