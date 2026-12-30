///|
fn rt_cue(start : Int32, end : Int32) -> Cue {
  { start, end, text: "你好\n🌊", settings: "line:30%", id: "", }
}

///|
fn rt_cut(start : Int32, end : Int32, rate : Int32) -> Clip {
  { start, end, rate, }
}

///|
fn rt_rows(plan : Plan) -> Array[(Int32, Int32, Int32, Int32)] {
  plan.pieces.map(p => (p.source, p.clip, p.cue.start, p.cue.end))
}

///|
test "retime: half-open edges, adjacent cuts, preserved VTT payload" {
  let cues = [rt_cue(0, 10), rt_cue(10, 20), rt_cue(20, 30)]
  let plan = retime(
    cues,
    [rt_cut(10, 20, 1000), rt_cut(20, 30, 1000)],
    min_ms=10,
  ).unwrap()
  assert_eq(plan.boundaries, [0, 10, 20])
  assert_eq(rt_rows(plan), [(1, 0, 0, 10), (2, 1, 10, 20)])
  for p in plan.pieces {
    assert_eq(p.flags, [])
    assert_eq(p.cue.text, "你好\n🌊")
    assert_eq(p.cue.settings, "line:30%")
  }
  assert_eq(cues[1].start, 10)
}

///|
test "retime: reordering, repetitions, both trims, dropped gap, zero threshold" {
  let cues = [rt_cue(90, 220), rt_cue(0, 40), rt_cue(50, 70)]
  let cut = rt_cut(100, 200, 2000)
  let plan = retime(
    cues,
    [cut, rt_cut(0, 30, 250), cut, rt_cut(110, 230, 1000)],
    min_ms=0,
  ).unwrap()
  assert_eq(plan.boundaries, [0, 50, 170, 220, 340])
  assert_eq(rt_rows(plan), [
    (0, 0, 0, 50),
    (1, 1, 50, 170),
    (0, 2, 170, 220),
    (0, 3, 220, 330),
  ])
  assert_eq(plan.pieces.map(p => p.flags), [
    [Left, Right],
    [Right],
    [Left, Right],
    [Left],
  ])
}

///|
test "retime: all parties in nested and chained overlaps, but not touching intervals" {
  let cues = [
    rt_cue(15, 30),
    rt_cue(9, 10),
    rt_cue(0, 20),
    rt_cue(1, 2),
    rt_cue(30, 31),
  ]
  let plan = retime(cues, [rt_cut(0, 31, 1000)], min_ms=2).unwrap()
  assert_eq(plan.pieces.map(p => p.source), [2, 3, 1, 0, 4])
  assert_eq(plan.pieces.map(p => p.flags), [
    [Overlap],
    [Short, Overlap],
    [Short, Overlap],
    [Overlap],
    [Short],
  ])
}

///|
test "retime: tied starts preserve source index even after cropping or rounding" {
  let cues = [rt_cue(11, 16), rt_cue(8, 11), rt_cue(10, 12)]
  let plan = retime(cues, [rt_cut(10, 14, 4000)], min_ms=2).unwrap()
  assert_eq(rt_rows(plan), [(0, 0, 0, 1), (1, 0, 0, 1), (2, 0, 0, 1)])
  assert_eq(plan.pieces.map(p => p.flags), [
    [Right, Short, Overlap],
    [Left, Short, Overlap],
    [Short, Overlap],
  ])
}

///|
test "retime: sub-ms intersections remain inside the cut, even at the trailing edge" {
  let plan = retime(
    [rt_cue(0, 1), rt_cue(7, 8)],
    [rt_cut(0, 8, 4000)],
    min_ms=1,
  ).unwrap()
  assert_eq(rt_rows(plan), [(0, 0, 0, 1), (1, 0, 1, 2)])
  assert_eq(plan.pieces.map(p => p.flags), [[], []])
  let tiny = retime(
    [rt_cue(0, 1)],
    Array::make(4, rt_cut(0, 1, 4000)),
    min_ms=1,
  ).unwrap()
  assert_eq(tiny.boundaries, [0, 0, 1, 1, 1])
  assert_eq(rt_rows(tiny), [(0, 1, 0, 1)])
}

///|
test "retime: no accumulated drift and no re-rounding from a rounded origin" {
  let plan = retime(
    [rt_cue(1, 3)],
    Array::make(500, rt_cut(0, 3, 2000)),
    min_ms=0,
  ).unwrap()
  for i, edge in plan.boundaries {
    assert_eq(edge, (3 * i + 1) / 2)
  }
  // 1.5 + 0.5 = 2, whereas rounding both summands would yield 3.
  assert_eq(plan.pieces[1].cue.start, 2)
  assert_eq(plan.boundaries[500], 750)
}

///|
test "retime: mixed rates with a common denominator larger than Int64" {
  let shapes = [
    (3997, 7),
    (1537, 31),
    (997, 56),
    (333, 234),
    (1750, 344),
    (2633, 481),
    (250, 888),
    (3999, 2544),
  ]
  let clips = shapes.map(s => rt_cut(0, s.1, s.0))
  let plan = retime([rt_cue(3, 2544)], clips, min_ms=0).unwrap()
  assert_eq(plan.boundaries, [0, 2, 22, 78, 781, 977, 1160, 4712, 5348])
  assert_eq(plan.pieces.map(p => p.cue.start), [
    1, 4, 25, 87, 783, 979, 1172, 4713,
  ])
}

///|
test "retime: very long clips remain exact, including the fractional overflow case" {
  let limit = 359_999_999
  let cut = rt_cut(0, limit, 1000)
  let plan = retime([rt_cue(limit - 1, limit)], [cut], min_ms=0).unwrap()
  assert_eq(rt_rows(plan), [(0, 0, limit - 1, limit)])
  assert_eq(retime_offset(limit, 250, 0), 1_439_999_996)
  assert_true(retime([], [cut, rt_cut(0, 1, 4000)], min_ms=0) is Err(_))
  assert_true(retime([], [rt_cut(0, limit, 250)], min_ms=0) is Err(_))
}

///|
test "retime: no source cues or no intersections still produce a timeline" {
  let clips = [rt_cut(100, 200, 1000), rt_cut(300, 400, 2000)]
  for cues in [[], [rt_cue(200, 300)]] {
    let plan = retime(cues, clips, min_ms=0).unwrap()
    assert_eq(plan.boundaries, [0, 100, 150])
    assert_true(plan.pieces.is_empty())
  }
}

///|
test "retime: invalid bounds, speed, missing cuts and review threshold" {
  let cut = rt_cut(1, 2, 1000)
  assert_true(retime([], [], min_ms=0) is Err(_))
  assert_true(retime([], [cut], min_ms=-1) is Err(_))
  assert_true(retime([], [cut], min_ms=360_000_000) is Err(_))
  for
    bad in [
      rt_cut(-1, 1, 1000),
      rt_cut(1, 1, 1000),
      rt_cut(2, 1, 1000),
      rt_cut(0, 360_000_000, 1000),
    ] {
    let cue = rt_cue(bad.start, bad.end)
    assert_true(
      retime([cue], [cut], min_ms=0).unwrap_err().contains("第 1 条字幕"),
    )
    assert_true(
      retime([], [cut, bad], min_ms=0).unwrap_err().contains("第 2 段"),
    )
  }
  for rate in [0, 249, 4001] {
    assert_true(
      retime([], [rt_cut(0, 1, rate)], min_ms=0).unwrap_err().contains("速度"),
    )
  }
}

///|
test "retime: text and VTT settings share the repeated UTF-16 budget" {
  let cue : Cue = {
    start: 0,
    end: 10,
    text: "🌊".repeat(9999),
    settings: "aa",
    id: "",
  }
  let clips = Array::make(500, rt_cut(0, 10, 1000))
  assert_eq(retime([cue], clips, min_ms=0).unwrap().pieces.length(), 500)
  let longer = { ..cue, settings: "aaa", }
  assert_true(
    retime([longer], clips, min_ms=0).unwrap_err().contains("10000000"),
  )
}

///|
test "retime: 50000 simultaneous cues in two cuts fit the output cap" {
  let cues = Array::make(50_000, rt_cue(0, 1))
  let cuts = Array::make(2, rt_cut(0, 1, 1000))
  let plan = retime(cues, cuts, min_ms=0).unwrap()
  assert_eq(plan.pieces.length(), 100_000)
  for i, p in plan.pieces {
    assert_eq(p.source, i % 50_000)
    assert_eq(p.clip, i / 50_000)
    assert_eq(p.flags, [Overlap])
  }
  cuts.push(rt_cut(0, 1, 1000))
  assert_true(retime(cues, cuts, min_ms=0).unwrap_err().contains("100000"))
}

///|
/// Independent reference: these rates all divide 60000. Use 60 ticks/ms,
/// enumerate pairs directly and compare with both phases of the sweep.
test "retime: mixed timeline agrees with exhaustive fixed-tick reference" {
  let rates = [250, 750, 1000, 1250, 1500, 2000, 2500, 3000, 4000]
  let cues = Array::makei(43, i => {
    let start = i * 17 % 61
    rt_cue(start, start + i * 13 % 7 + 1)
  })
  let cuts = Array::makei(30, i => {
    let start = i * 37 % 59
    rt_cut(start, start + i * 29 % 13 + 1, rates[i % rates.length()])
  })
  let actual = retime(cues, cuts, min_ms=3).unwrap()
  let expected : Array[(Int32, Int32, Int32, Int32)] = []
  let mut now = 30
  for j, clip in cuts {
    let step = 60_000 / clip.rate
    let next = now + step * (clip.end - clip.start)
    assert_eq(actual.boundaries[j + 1], next / 60)
    for i, cue in cues {
      let lo = cue.start.max(clip.start)
      let hi = cue.end.min(clip.end)
      if hi > lo && next / 60 > now / 60 {
        let mut a = (now + step * (lo - clip.start)) / 60
        let mut b = (now + step * (hi - clip.start)) / 60
        if a == b {
          if b == next / 60 {
            a -= 1
          } else {
            b += 1
          }
        }
        expected.push((i, j, a, b))
      }
    }
    now = next
  }
  expected.mut_view().stable_sort_by((a, b) => a.2 - b.2)
  assert_eq(rt_rows(actual), expected)
  for i, p in actual.pieces {
    let mut overlap = false
    for j, row in expected {
      if i != j && row.2 < p.cue.end && p.cue.start < row.3 {
        overlap = true
        break
      }
    }
    assert_eq(p.flags.contains(Overlap), overlap)
    assert_eq(p.flags.contains(Short), p.cue.end - p.cue.start < 3)
  }
}
