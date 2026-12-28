///|
test "build_trace_report normalizes corrections, preserves VTT IDs, and hides body text" {
  let vtt =
    #|WEBVTT
    #|Kind: captions
    #|Language: zh-Hans
    #|
    #|intro-id
    #|00:00.000 --> 00:02.000
    #|保密正文内容
    #|
    #|00:05.000 --> 00:06.000
    #|第二句
    #|
  let cues = parse_captions(vtt).unwrap()
  let clips = [Clip::new(0, 1000), Clip::new(0, 1000)]
  let plan = retime(cues, clips, min_ms=750).unwrap()
  let report = build_trace_report(
    cues,
    clips,
    plan,
    Vtt,
    750,
    corrected=[1, -1, 0, 1, 99],
  )
  assert_eq(report.version, 1)
  assert_eq(report.corrected, [0, 1])
  assert_eq(report.review, 2)
  assert_eq(report.repeated, 1)
  assert_eq(report.dropped, [1])
  assert_eq(report.sources[0].id, "intro-id")
  assert_eq(report.sources[1].id, "")
  let json = report.to_json_string()
  assert_true(!json.contains("保密正文内容"))
  assert_true(json.contains("\"id\":\"intro-id\""))
  assert_true(json.contains("\"corrected\":[0,1]"))
  // Source without ID omits the "id" key completely.
  assert_true(json.contains("{\"start\":5000,\"end\":6000}"))
}

///|
test "plain_caption_text and reading_rate_x10 ignore basic b/i/u tags and whitespace" {
  assert_eq(
    plain_caption_text("<i>清晨</i> <笑声>\n<b>早安</b> <u>世界</u>"),
    "清晨 <笑声>\n早安 世界",
  )
  assert_eq(plain_caption_text("x<10 && y>5"), "x<10 && y>5")
  // 4 visible chars over 2.0s => 2.0 chars/s => 20 tenths.
  let cue = Cue::new(0, 2000, "<i>早安</i>  \n世界")
  assert_eq(reading_rate_x10(cue), 20)
  // 3 visible chars over 267ms => ~11.2 chars/s => 112 tenths.
  let short_cue = Cue::new(0, 267, "第一炉")
  assert_eq(reading_rate_x10(short_cue), 112)
  assert_eq(reading_rate_x10(Cue::new(100, 100, "零时长")), 0)
}

///|
test "format_speed and render_audit_markdown produce concise review sheets" {
  assert_eq(format_speed(1000), "1x")
  assert_eq(format_speed(1500), "1.5x")
  assert_eq(format_speed(1250), "1.25x")
  assert_eq(format_speed(1333), "1.333x")
  let vtt =
    #|WEBVTT
    #|
    #|oven-1
    #|00:00.000 --> 00:02.000
    #|热面包|出炉
    #|
  let cues = parse_captions(vtt).unwrap()
  let clips = [Clip::new(0, 500, rate=1500)]
  let plan = retime(cues, clips, min_ms=750).unwrap()
  let private_md = render_audit_markdown(cues, clips, plan)
  assert_true(private_md.contains("# CueSplice 字幕重映射复核清单"))
  assert_true(private_md.contains("1.5x"))
  assert_true(private_md.contains("截尾 / 过短"))
  assert_true(private_md.contains("`oven-1`"))
  assert_true(!private_md.contains("热面包"))
  let with_text = render_audit_markdown(cues, clips, plan, include_text=true)
  assert_true(with_text.contains("热面包\\|出炉"))
  let clean_plan = retime(cues, [Clip::new(0, 2000)], min_ms=750).unwrap()
  assert_true(
    render_audit_markdown(cues, [Clip::new(0, 2000)], clean_plan).contains(
      "未发现截头、截尾、过短或重叠字幕",
    ),
  )
}
