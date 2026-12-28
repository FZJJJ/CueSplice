///|
/// Corrections are applied to individual output occurrences, never the
/// original cue. Validation prevents a pasted time row from creating a cue.
fn check_patch(value : String) -> Result[Unit, String] {
  if value.length() > 8192 {
    return Err("单条修改限 8192 个字符")
  }
  if value.contains_char('\u{0}') || value.contains_char('\r') {
    return Err("字幕含无效控制字符")
  }
  for line in value.split("\n") {
    if line.is_blank() {
      return Err("每行都须有文字，请删除多余的空行")
    }
    if line.contains("-->") || !caption_markup_supported(line) {
      return Err(
        "请勿粘贴时间行或高级样式，仅支持 b、i、u 标签",
      )
    }
  }
  Ok(())
}

///|
#export_name("correct")
pub fn correct(
  source : String,
  edits : String,
  format : String,
  patches : String,
) -> String {
  if format != "srt" && format != "vtt" {
    return failure("未知字幕格式")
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
  let clips = match parse_edits(edits) {
    Ok(xs) => xs
    Err(e) => return failure(e)
  }
  let pieces = match retime(cues, clips, 0) {
    Ok(plan) => plan.pieces
    Err(e) => return failure(e)
  }
  let out = pieces.map(p => p.cue)
  let mut last = -1
  for change in changes {
    let (idx, value) = change
    if idx <= last || idx >= out.length() {
      return failure("修订序号错误或重复")
    }
    last = idx
    match check_patch(value) {
      Err(e) => return failure(e)
      Ok(_) => out[idx] = { ..out[idx], text: value, }
    }
  }
  let reply : Json = {
    "ok": true,
    "subtitle": @json.to_json(render_captions(out, format)),
  }
  reply.stringify()
}
