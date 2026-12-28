///|
test "a correction belongs to one occurrence, settings survive both" {
  let src = "WEBVTT\n\n00:00.000 --> 00:02.000 align:end\nHello"
  let result = correct(src, "0 2\n0 2", "vtt", "[[1,\"Hi\"]]")
  assert_true(result.contains("align:end\\nHello"))
  assert_true(result.contains("align:end\\nHi"))
}

///|
test "reject malformed, duplicate or out-of-range corrections" {
  let src = "00:00:00,000 --> 00:00:01,000\nHello"
  for
    patch in [
      "{}", "[[0,\"\"]]", "[[0,\"X\\n\\nHi\"]]", "[[0,\"x --> y\"]]", "[[0,\"<a>\"]]",
      "[[1,\"X\"]]", "[[-1,\"X\"]]", "[[0,\"X\"],[0,\"Y\"]]",
    ] {
    assert_true(correct(src, "0 1", "srt", patch).contains("\"ok\":false"))
  }
}
