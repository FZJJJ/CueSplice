///|
/// Map two reference timestamps to their observed video positions. All times
/// are milliseconds. Extrapolate outside the anchors and round half up.
/// Reject the entire conversion if any interval is invalid or collapses.
pub fn synchronize(
  cues : Array[Cue],
  first : (Int32, Int32),
  last : (Int32, Int32),
) -> Result[Array[Cue], String] {
  let (a, b) = first
  let (c, d) = last
  if a < 0 ||
    b < 0 ||
    c > RETIME_MAX_MS ||
    d > RETIME_MAX_MS ||
    a >= c ||
    b >= d {
    return Err(
      "字幕和视频的第二个校准点都须晚于第一个，且在有效时间范围内",
    )
  }
  let span = (c - a).to_int64()
  let target = (d - b).to_int64()
  // Products fit in Int64: each operand is bounded by 359,999,999 ms.
  fn project(t : Int32) -> Int64 {
    let n = b.to_int64() * span + (t - a).to_int64() * target
    if n < 0L || n > RETIME_MAX_MS.to_int64() * span {
      return -1L
    }
    (n + span / 2L) / span
  }
  let result = []
  for i, cue in cues {
    if cue.start < 0 || cue.end > RETIME_MAX_MS || cue.end <= cue.start {
      return Err("第 \{i+1} 条原时间无效")
    }
    let start = project(cue.start)
    let end = project(cue.end)
    if start < 0L || end < 0L {
      return Err(
        "第 \{i+1} 条校准后超出 0 至 99:59:59.999，请调整校准点",
      )
    }
    if end <= start {
      return Err("第 \{i+1} 条校准后不足一毫秒，已取消导出")
    }
    result.push(Cue::{ ..cue, start: start.to_int(), end: end.to_int(), })
  }
  Ok(result)
}

///|
/// Parse "caption1,video1,caption2,video2" using decimal seconds or HH:MM:SS.mmm.
pub fn sync_sheet(
  cues : Array[Cue],
  anchors : String,
) -> Result[Array[Cue], String] {
  let times = []
  for part in anchors.split(",") {
    if times.length() >= 4 {
      return Err("需要两组字幕与视频时间")
    }
    match parse_clock(part.trim().to_owned()) {
      Ok(t) => times.push(t)
      Err(_) => return Err("第 \{times.length()+1} 个校准时间无效")
    }
  }
  guard times is [a, b, c, d] else {
    return Err("需要两组字幕与视频时间")
  }
  synchronize(cues, (a, b), (c, d))
}
