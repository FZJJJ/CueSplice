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
      Cue::{ start, end, text: "Hi", settings: "", }
    },
  )
  guard compact(cues, 1200, 150) is Ok(xs) else { fail("compact") }
  assert_eq(xs.length(), 2)
  assert_eq(xs[0].start, 0)
  assert_eq(xs[0].end, 3050)
  assert_eq(xs[1].start, 3950)
  assert_eq(xs[1].end, 4500)
  assert_true(compact(cues, 300, 150) is Err(_))
  assert_eq(cues[0].start, 4100)
}

///|
test "bridge flags repeated captions, skips and malformed input" {
  let source = "WEBVTT\n\n00:00.000 --> 00:02.000\nA\n\n00:05.000 --> 00:06.000\nB\n"
  let report = conform(source, "0 1\n0 1", 750, "srt")
  assert_true(report.contains("\"review\":2"))
  assert_true(report.contains("\"repeated\":1"))
  assert_true(report.contains("\"dropped\":[1]"))
  assert_true(report.contains("00:00:01,000 --> 00:00:02,000"))
  assert_true(conform(source, "0 1", 750, "ass").contains("\"ok\":false"))
  assert_true(inspect_source("").contains("\"ok\":false"))
  assert_eq(parse_clock("0.01"), 10)
  assert_eq(parse_clock("!"), -1)
}
