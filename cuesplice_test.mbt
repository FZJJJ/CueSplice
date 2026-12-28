///|
/// Black-box tests verifying cuesplice/core as a standalone typed MoonBit library.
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
  let cues = @core.parse_captions(srt).unwrap()
  assert_eq(cues.length(), 2)
  let clips = [
    @core.Clip::new(10_000, 13_000),
    @core.Clip::new(0, 4_000, rate=2000),
    @core.Clip::new(10_000, 13_000),
  ]
  let plan = @core.retime(cues, clips, min_ms=750).unwrap()
  assert_eq(plan.duration(), 8_000)
  assert_eq(plan.pieces.length(), 3)
  assert_eq(plan.pieces[0].source, 1)
  assert_eq(plan.pieces[1].cue.start, 3_000)
  assert_eq(plan.pieces[1].cue.end, 5_000)
  let summary = plan.summary(cues.length())
  assert_eq(summary.dropped, [])
  assert_eq(summary.repeated, 1)
  assert_eq(summary.review, 0)
  let revised = @core.apply_corrections(plan, [(0, "开场金句")]).unwrap()
  let out = @core.render_captions(revised, @core.CaptionFormat::Vtt)
  assert_true(out.contains("开场金句"))
  assert_true(out.contains("精彩金句"))
  let auto = @core.compact(cues, gap_ms=2000, pad_ms=200).unwrap()
  assert_eq(auto.length(), 2)
  assert_eq(@core.parse_edits(@core.render_edits(auto)).unwrap(), auto)
  assert_eq(@core.format_clock(plan.duration()), "00:00:08.000")
  assert_eq(@core.parse_clock("01:02.500"), Ok(62_500))
  let edl = "FCM: NON-DROP FRAME\n001 AX V C 01:00:00:00 01:00:01:00 01:00:00:00 01:00:01:00\n"
  let cmx = @core.parse_cmx(edl, fps=@core.CmxFps::Fps24, origin="01:00:00:00").unwrap()
  assert_eq(cmx, [@core.Clip::new(0, 1_000)])
  let trace = @core.build_trace_report(
    cues,
    clips,
    plan,
    @core.CaptionFormat::Vtt,
    750,
    corrected=[0],
  )
  assert_eq(trace.corrected, [0])
  assert_true(!trace.to_json_string().contains("精彩金句"))
  let md = @core.render_audit_markdown(cues, clips, plan)
  assert_true(md.contains("CueSplice"))
}
