///|
const RETIME_MAX_MS = 359_999_999

///|
const RETIME_MAX_PIECES = 100_000

///|
const RETIME_MAX_TEXT = 10_000_000

///|
/// Construct an exact clock. The tick count per millisecond is a multiple
/// of every rate and of 2, so both each source millisecond and the rounding
/// offset (half a millisecond) have integral lengths, even at mixed rates.
fn retime_clock(
  clips : Array[Clip],
) -> Result[(Array[Int32], Array[Int32]), String] {
  let mut ticks : BigInt = 2
  for i, clip in clips {
    if clip.start < 0 || clip.end <= clip.start || clip.end > RETIME_MAX_MS {
      return Err(
        "第 \{i + 1} 段的时间范围无效，须在 0 至 359999999 毫秒内，且结束时间大于开始时间",
      )
    }
    if clip.rate < 250 || clip.rate > 4000 {
      return Err("第 \{i + 1} 段的速度超出 0.25 至 4 倍范围")
    }
    let rate = BigInt::from_int(clip.rate)
    // lcm(ticks, rate) only needs a small-integer gcd.
    let gcd = for a = clip.rate, b = (ticks % rate).to_int() {
      if b == 0 {
        break a
      }
      continue b, a % b
    }
    ticks = ticks * BigInt::from_int(clip.rate / gcd)
  }
  let boundaries = [0]
  let bias = []
  let half = ticks / 2
  let mut remainder = half
  for i, clip in clips {
    let rate = BigInt::from_int(clip.rate)
    // floor(remainder * rate / ticks) preserves the exact rounded time
    // at every integer source offset. Only this small value is needed later.
    bias.push((remainder * rate / ticks).to_int())
    let span = ticks / rate * 1000 * BigInt::from_int(clip.end - clip.start)
    let (whole, fract) = (remainder + span).div_rem(ticks)
    // At 0.25x even the longest single clip fits in Int, as does its
    // sum with the preceding, already validated output boundary.
    let finish = boundaries[i] + whole.to_int()
    if finish > RETIME_MAX_MS || (finish == RETIME_MAX_MS && fract > half) {
      return Err(
        "第 \{i + 1} 段使输出总时长超过 359999999 毫秒，请缩短片段或提高速度",
      )
    }
    boundaries.push(finish)
    remainder = fract
  }
  Ok((boundaries, bias))
}

///|
/// floor((delta * 1000 + bias) / rate), without overflowing Int32.
/// Divide before scaling the large part. The leftover is below 4000.
fn retime_offset(delta : Int32, rate : Int32, bias : Int32) -> Int32 {
  delta / rate * 1000 + (delta % rate * 1000 + bias) / rate
}

///|
/// Both the source and destination clip intervals must be nonempty.
/// If a positive intersection collapses to one instant, keep a single
/// millisecond inside the clip, borrowing from the left at the right edge.
fn retime_piece(
  src : Cue,
  source : Int32,
  cut : Clip,
  clip : Int32,
  boundaries : Array[Int32],
  bias : Int32,
  min_ms : Int32,
) -> Piece {
  let origin = boundaries[clip]
  let lo = src.start.max(cut.start) - cut.start
  let hi = src.end.min(cut.end) - cut.start
  let start = (origin + retime_offset(lo, cut.rate, bias)).min(
    boundaries[clip + 1] - 1,
  )
  let end = (origin + retime_offset(hi, cut.rate, bias)).max(start + 1)
  let flags : Array[ReviewFlag] = []
  if src.start < cut.start {
    flags.push(Left)
  }
  if src.end > cut.end {
    flags.push(Right)
  }
  if end - start < min_ms {
    flags.push(Short)
  }
  { cue: { ..src, start, end, }, source, clip, flags, }
}

///|
/// Each source instant has two consecutive event keys. End events use
/// 2*t, start events use 2*t+1. A cut cannot pick up a touching cue.
priv struct RetimeEvent {
  key : Int32
  is_cue : Bool
  index : Int32
}

///|
/// Join cues to cuts in source time, then sort pieces in output time.
/// An interval meets only the opposite intervals open at its start, so
/// every intersection is emitted exactly once. Expected cost for N inputs
/// and K pieces is O(N log N + K log K), with O(N + K) working space.
pub fn retime(
  cues : Array[Cue],
  clips : Array[Clip],
  min_ms? : Int32 = 750,
) -> Result[Plan, String] {
  if min_ms < 0 || min_ms > RETIME_MAX_MS {
    return Err("最短字幕时长须在 0 至 359999999 毫秒内")
  }
  if clips.is_empty() {
    return Err("请至少提供一个剪辑片段")
  }
  let (boundaries, bias) = match retime_clock(clips) {
    Ok(clock) => clock
    Err(msg) => return Err(msg)
  }
  let events : Array[RetimeEvent] = []
  for i, cue in cues {
    if cue.start < 0 || cue.end <= cue.start || cue.end > RETIME_MAX_MS {
      return Err(
        "第 \{i + 1} 条字幕时间无效，须在 0 至 359999999 毫秒内，且结束时间大于开始时间",
      )
    }
    events.push({ key: 2 * cue.start + 1, is_cue: true, index: i, })
    events.push({ key: 2 * cue.end, is_cue: true, index: i, })
  }
  for i, cut in clips {
    // A sub-millisecond clip may round to zero output ticks. Do not
    // steal a millisecond from an adjacent cut or shift its subtitles.
    if boundaries[i] != boundaries[i + 1] {
      events.push({ key: 2 * cut.start + 1, is_cue: false, index: i, })
      events.push({ key: 2 * cut.end, is_cue: false, index: i, })
    }
  }
  events.sort_by((a, b) => a.key - b.key)
  let active_cues : Map[Int32, Unit] = Map([])
  let active_cuts : Map[Int32, Unit] = Map([])
  let pieces : Array[Piece] = []
  let mut remaining = RETIME_MAX_TEXT
  for ev in events {
    let (same, opposite) = if ev.is_cue {
      (active_cues, active_cuts)
    } else {
      (active_cuts, active_cues)
    }
    if ev.key % 2 == 0 {
      same.remove(ev.index)
      continue
    }
    same[ev.index] = ()
    if opposite.length() > RETIME_MAX_PIECES - pieces.length() {
      return Err(
        "输出字幕超过 100000 条，请减少重复片段或拆分项目",
      )
    }
    for other in opposite.keys() {
      let (source, clip) = if ev.is_cue {
        (ev.index, other)
      } else {
        (other, ev.index)
      }
      let src = cues[source]
      // Include VTT settings, which also repeat on every exported cue.
      remaining -= src.text.length()
      if remaining < src.settings.length() {
        return Err(
          "输出字幕文字与设置合计超过 10000000 个 UTF-16 单元，请减少重复片段或拆分项目",
        )
      }
      remaining -= src.settings.length()
      pieces.push(
        retime_piece(
          src,
          source,
          clips[clip],
          clip,
          boundaries,
          bias[clip],
          min_ms,
        ),
      )
    }
  }
  pieces.sort_by((a, b) => {
    let order = a.cue.start - b.cue.start
    if order == 0 {
      a.source - b.source
    } else {
      order
    }
  })
  // A prior conflict is detected by the greatest end seen, a later
  // conflict by the next start. This also catches nested intervals.
  let mut farthest = 0
  for i, p in pieces {
    if p.cue.start < farthest ||
      (i + 1 < pieces.length() && pieces[i + 1].cue.start < p.cue.end) {
      p.flags.push(Overlap)
    }
    farthest = farthest.max(p.cue.end)
  }
  Ok({ pieces, boundaries, })
}
