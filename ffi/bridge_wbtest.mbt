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

///|
test "bridge correct belongs to one occurrence and validates patches" {
  let src = "WEBVTT\n\n00:00.000 --> 00:02.000 align:end\nHello"
  let result = correct(src, "0 2\n0 2", "vtt", "[[1,\"Hi\"]]")
  assert_true(result.contains("align:end\\nHello"))
  assert_true(result.contains("align:end\\nHi"))
  let simple = "00:00:00,000 --> 00:00:01,000\nHello"
  for
    patch in [
      "{}", "[[0,\"\"]]", "[[0,\"X\\n\\nHi\"]]", "[[0,\"x --> y\"]]", "[[0,\"<a>\"]]",
      "[[1,\"X\"]]", "[[-1,\"X\"]]", "[[0,\"X\"],[0,\"Y\"]]",
    ] {
    assert_true(correct(simple, "0 1", "srt", patch).contains("\"ok\":false"))
  }
}
