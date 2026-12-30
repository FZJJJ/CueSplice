///|
/// Validate revised caption text for a single output occurrence.
/// Prevents empty lines, control chars, timecode injection, or unsupported markup.
pub fn check_correction(value : String) -> Result[Unit, String] {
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
/// Apply strictly ascending occurrence-indexed text patches to a retimed plan.
/// Returns a fresh array of cues ready for serialization without mutating the plan.
pub fn apply_corrections(
  plan : Plan,
  changes : Array[(Int32, String)],
) -> Result[Array[Cue], String] {
  let out = plan.pieces.map(p => p.cue)
  let mut last = -1
  for change in changes {
    let (idx, value) = change
    if idx <= last || idx >= out.length() {
      return Err("修订序号错误或重复")
    }
    last = idx
    match check_correction(value) {
      Err(e) => return Err(e)
      Ok(_) => out[idx] = { ..out[idx], text: value, }
    }
  }
  Ok(out)
}
