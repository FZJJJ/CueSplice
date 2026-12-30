///|
test "apply_corrections updates one occurrence while preserving settings" {
  let cues = parse_captions(
    "WEBVTT\n\n00:00.000 --> 00:02.000 align:end\nHello",
  ).unwrap()
  let clips = parse_edits("0 2\n0 2").unwrap()
  let plan = retime(cues, clips, min_ms=0).unwrap()
  let revised = apply_corrections(plan, [(1, "Hi")]).unwrap()
  let out = render_captions(revised, Vtt)
  assert_true(out.contains("align:end\nHello"))
  assert_true(out.contains("align:end\nHi"))
  assert_eq(plan.pieces[1].cue.text, "Hello")
}

///|
test "apply_corrections rejects malformed, duplicate or out-of-range indexes" {
  let cues = parse_captions("00:00:00,000 --> 00:00:01,000\nHello").unwrap()
  let plan = retime(cues, [Clip::new(0, 1000)], min_ms=0).unwrap()
  for bad in ["", "X\n\nHi", "x --> y", "<a>", "bad\rline"] {
    assert_true(check_correction(bad) is Err(_))
    assert_true(apply_corrections(plan, [(0, bad)]) is Err(_))
  }
  assert_true(apply_corrections(plan, [(1, "X")]) is Err(_))
  assert_true(apply_corrections(plan, [(-1, "X")]) is Err(_))
  assert_true(apply_corrections(plan, [(0, "X"), (0, "Y")]) is Err(_))
}
