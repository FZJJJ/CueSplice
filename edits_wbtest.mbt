///|
test "UTF-8 tab sheets, pasted spaces, comments and fixed precision" {
  guard parse_edits(
      "\u{feff}# A\r\n3.125\t5\t0.25\r\n  00:01,3  02:20   1.001 \n1 4",
    )
    is Ok(xs) else {
    fail("parse")
  }
  assert_eq(xs.length(), 3)
  assert_eq(xs[0].start, 3125)
  assert_eq(xs[1].end, 140000)
  assert_eq(xs[1].rate, 1001)
  assert_eq(xs[2].rate, 1000)
  for
    bad in [
      "", "# cut", "1", "00:01 00:01", "3 4 4.001", "1 3 .2", "1 3 2.", "0 4 1.0001",
      "2 4 -1", "1 2 1 3", "2 3 1e0", "2 3 0.249",
    ] {
    assert_true(parse_edits(bad) is Err(_))
  }
}

///|
test "coverage merges nested captions before adding handles" {
  let cues : Array[Cue] = [(4100, 4500), (0, 2000), (90, 110), (2010, 2900)].map(x => {
      let (start, end) = x
      Cue::new(start, end, "Hi")
    },
  )
  guard compact(cues, gap_ms=1200, pad_ms=150) is Ok(xs) else {
    fail("compact")
  }
  assert_eq(xs.length(), 2)
  assert_eq(xs[0].start, 0)
  assert_eq(xs[0].end, 3050)
  assert_eq(xs[1].start, 3950)
  assert_eq(xs[1].end, 4500)
  assert_true(compact(cues, gap_ms=300, pad_ms=150) is Err(_))
  assert_eq(cues[0].start, 4100)
}

///|
test "parse_edits handles CR-only endings and round-trips through render_edits" {
  let cuts = parse_edits("0 2.5 1.25\r5.125 9 0.5\r").unwrap()
  assert_eq(cuts.length(), 2)
  let tsv = render_edits(cuts)
  assert_eq(parse_edits(tsv).unwrap(), cuts)
}
