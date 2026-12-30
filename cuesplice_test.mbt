///|
/// Black-box tests verifying FZJJJ/cuesplice as a standalone typed MoonBit library.
test "typed library end-to-end workflow without JSON strings" {
  let srt =
    #|1
    #|00:00:00,000 --> 00:00:04,000
    #|第一句
    #|
    #|2
    #|00:00:10,000 --> 00:00:13,000
    #|精彩金句
    #|
  let cues = @cuesplice.parse_captions(srt).unwrap()
  assert_eq(cues.length(), 2)
  let clips = [
    @cuesplice.Clip::new(10_000, 13_000),
    @cuesplice.Clip::new(0, 4_000, rate=2000),
    @cuesplice.Clip::new(10_000, 13_000),
  ]
  let plan = @cuesplice.retime(cues, clips, min_ms=750).unwrap()
  assert_eq(plan.duration(), 8_000)
  assert_eq(plan.pieces.length(), 3)
  assert_eq(plan.pieces[0].source, 1)
  assert_eq(plan.pieces[1].cue.start, 3_000)
  assert_eq(plan.pieces[1].cue.end, 5_000)
  let summary = plan.summary(cues.length())
  assert_eq(summary.dropped, [])
  assert_eq(summary.repeated, 1)
  assert_eq(summary.review, 0)
  let revised = @cuesplice.apply_corrections(plan, [(0, "开场金句")]).unwrap()
  let out = @cuesplice.render_captions(revised, @cuesplice.CaptionFormat::Vtt)
  assert_true(out.contains("开场金句"))
  assert_true(out.contains("精彩金句"))
  let auto = @cuesplice.compact(cues, gap_ms=2000, pad_ms=200).unwrap()
  assert_eq(auto.length(), 2)
  assert_eq(
    @cuesplice.parse_edits(@cuesplice.render_edits(auto)).unwrap(),
    auto,
  )
  assert_eq(@cuesplice.format_clock(plan.duration()), "00:00:08.000")
  assert_eq(@cuesplice.parse_clock("01:02.500"), Ok(62_500))
  let edl = "FCM: NON-DROP FRAME\n001 AX V C 01:00:00:00 01:00:01:00 01:00:00:00 01:00:01:00\n"
  let cmx = @cuesplice.parse_cmx(
    edl,
    fps=@cuesplice.CmxFps::Fps24,
    origin="01:00:00:00",
  ).unwrap()
  assert_eq(cmx, [@cuesplice.Clip::new(0, 1_000)])
  let trace = @cuesplice.build_trace_report(
    cues,
    clips,
    plan,
    @cuesplice.CaptionFormat::Vtt,
    750,
    corrected=[0],
  )
  assert_eq(trace.corrected, [0])
  assert_true(!trace.to_json_string().contains("精彩金句"))
  let md = @cuesplice.render_audit_markdown(cues, clips, plan)
  assert_true(md.contains("CueSplice"))
}
