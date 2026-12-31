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

///|
test "FFI rejects malformed source, thresholds, edit sheets and patches" {
  let s = "00:00:00,000 --> 00:00:01,000\nA"
  for
    reply in [
      inspect_source("\u{0}"),
      compact_edits("", 10, 0),
      compact_edits(s, 1, 1),
      conform("", "0 1", 0, "vtt"),
      conform(s, "bad", 0, "srt"),
      conform(s, "0 1", -1, "srt"),
      correct(s, "0 1", "bad", "[]"),
      correct("", "0 1", "srt", "[]"),
      correct(s, "bad", "srt", "[]"),
      correct(s, "0 1", "srt", "["),
      deliver(s, "0 1", 0, "{}", "md", 15),
      deliver(s, "0 1", 0, "[]", "md", 0),
      deliver(s, "0 1", 0, "[]", "bad", 15),
      deliver(s, "0 1", 0, "[[1,\"A\"]]", "txt", 15),
      deliver(s, "0 1", -1, "[]", "txt", 15),
      deliver("", "0 1", 0, "[]", "txt", 15),
      deliver(s, "bad", 0, "[]", "txt", 15),
    ] {
    assert_true(reply.contains("\"ok\":false"))
  }
  assert_true(inspect_source(s).contains("\"duration\":1000"))
  assert_true(compact_edits(s, 1200, 150).contains("\"clips\""))
}

///|
test "FFI exports use revised text but keep the audit private" {
  let s = "00:00:00,000 --> 00:00:01,000\nA"
  let patches = "[[0,\"private\"]]"
  let md = deliver(s, "0 1", 0, patches, "md", 3)
  assert_true(md.contains("读速过快"))
  assert_false(md.contains("private"))
  assert_true(deliver(s, "0 1", 0, patches, "txt", 3).contains("private"))
  assert_true(deliver(s, "0 1", 0, patches, "ffmeta", 3).contains("END=1000"))
}

///|
test "sync copy handles malformed inputs and converts subtitle formats" {
  let s = "00:00:00,000 --> 00:00:01,000\nA"
  assert_true(
    sync_copy(s, "0,0.5,1,2", "vtt").contains("00:00:00.500 --> 00:00:02.000"),
  )
  for
    reply in [
      sync_copy("", "0,0,1,1", "srt"),
      sync_copy(s, "bad", "vtt"),
      sync_copy(s, "0,0,1,1", "bad"),
    ] {
    assert_true(reply.contains("\"ok\":false"))
  }
}

///|
test "calibration follows occurrence revisions without changing the source" {
  let s = "00:00:00,000 --> 00:00:01,000\nA"
  let reply = sync_plan(s, "0 1\n0 1", "vtt", "[[1,\"B\"]]", "0,0.1,2,2.1")
  assert_true(reply.contains("00:00:01.100 --> 00:00:02.100\\nB"))
  assert_true(reply.contains("00:00:00.100 --> 00:00:01.100\\nA"))
  assert_true(
    sync_plan(s, "0 1", "vtt", "[]", "0,0,1,0").contains("\"ok\":false"),
  )
}
