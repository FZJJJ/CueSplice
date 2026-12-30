///|
test "readability thresholds, tags, spaces and Unicode scalars" {
  let cue = Cue::new(0, 1000, "<b>甲😊</b>\nA B")
  assert_eq(lint_readability([cue], max_cps=4, max_width=3).unwrap(), [])
  let issue = lint_readability([cue], max_cps=3, max_lines=1, max_width=2).unwrap()[0]
  assert_eq(issue.rate_x10, 40)
  assert_eq(issue.width, 3)
  assert_true(issue.fast && issue.wide && issue.crowded)
  assert_true(lint_readability([], max_width=0) is Err(_))
  assert_true(lint_readability([], max_cps=1000) is Err(_))
  assert_eq(
    render_transcript([cue]),
    "[00:00:00.000 – 00:00:01.000] 甲😊 A B\n",
  )
}

///|
test "chapter export preserves gaps and skips collapsed edits" {
  let plan = retime([], [Clip::new(0, 1, rate=4000), Clip::new(0, 1000)]).unwrap()
  assert_eq(
    render_chapters(plan),
    ";FFMETADATA1\n[CHAPTER]\nTIMEBASE=1/1000\nSTART=0\nEND=1000\ntitle=Clip 2\n",
  )
}

///|
test "quality report never exposes caption text or identifiers" {
  let cues = [Cue::new(0, 100, "PRIVATE\nsecond\nthird", id="SECRET")]
  let clips = [Clip::new(0, 100)]
  let plan = retime(cues, clips).unwrap()
  let report = render_quality_report(cues, clips, plan).unwrap()
  assert_true(report.contains("读速过快 / 行数过多"))
  assert_false(report.contains("PRIVATE") || report.contains("SECRET"))
  assert_true(render_quality_report(cues, clips, plan, max_cps=0) is Err(_))
}

///|
test "seeded mixed-rate edits conserve intersections and round-trip output" {
  let mut seed : UInt32 = 1234567
  fn draw(n : Int32) -> Int32 {
    seed = seed * 1664525 + 1013904223
    (seed >> 8).reinterpret_as_int() % n
  }
  for trial in 0..<128 {
    let cues = Array::makei(12, i => {
      let s = draw(6000)
      Cue::new(s, s + 1 + draw(1800), "cue \{trial} \{i}")
    })
    let clips = Array::makei(8, _ => {
      let s = draw(6000)
      Clip::new(s, s + 5 + draw(3000), rate=250 + draw(3751))
    })
    let plan = retime(cues, clips).unwrap()
    let mut expected = 0
    for clip in clips {
      for cue in cues {
        if cue.start < clip.end && cue.end > clip.start {
          expected += 1
        }
      }
    }
    assert_eq(plan.pieces.length(), expected)
    let mut last = 0
    for piece in plan.pieces {
      let c = piece.cue
      assert_true(c.start >= last && c.start < c.end)
      assert_true(
        c.start >= plan.boundaries[piece.clip] &&
        c.end <= plan.boundaries[piece.clip + 1],
      )
      assert_eq(c.text, cues[piece.source].text)
      last = c.start
    }
    let output = plan.pieces.map(p => p.cue)
    if !output.is_empty() {
      for fmt in [Srt, Vtt] {
        assert_eq(parse_captions(render_captions(output, fmt)).unwrap(), output)
      }
    }
    assert_eq(parse_edits(render_edits(clips)).unwrap(), clips)
  }
}

///|
test "malformed input fuzzing always returns a recoverable result" {
  let tokens = [
    "\n", "\r", "0", "00:00", ":", ",", "WEBVTT", " --> ", "<", "🎥", "\u{0}",
    " 1", "-", "# CMX", "999999999999", " ",
  ]
  let mut seed : UInt32 = 42
  for _ in 0..<512 {
    let buf = StringBuilder()
    for _ in 0..<32 {
      seed = seed * 1664525 + 1013904223
      buf.write_string(tokens[(seed >> 28).reinterpret_as_int()])
    }
    let s = buf.to_string()
    ignore(parse_captions(s))
    ignore(parse_edits(s))
    ignore(parse_clock(s))
    ignore(parse_cmx(s))
  }
}
