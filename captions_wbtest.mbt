///|
fn parse_fixture(source : String) -> Array[Cue] raise {
  match parse_captions(source) {
    Ok(cues) => cues
    Err(message) => fail(message)
  }
}

///|
test "Cut sheet times use exact decimal milliseconds" {
  for
    pair in [
      ("0", 0),
      ("1.2", 1200),
      ("7,04", 7040),
      (" 09:10.845 ", 550845),
      ("01:00:00,001", 3600001),
      ("359999.999", 359999999),
      ("99:59:59.999", 359999999),
    ] {
    assert_true(read_time(pair.0) == Ok(pair.1), msg=pair.0[:])
  }
  assert_eq(stamp(0, ","), "00:00:00,000")
  assert_eq(stamp(359999999, "."), "99:59:59.999")
  for
    ms in [0, 1, 10, 99, 999, 1000, 59999, 60000, 3600000, 359999998, 359999999] {
    assert_true(read_time(stamp(ms, ".")) == Ok(ms))
    assert_true(read_time(stamp(ms, ",")) == Ok(ms))
  }
}

///|
test "Times reject invalid components, mixed separators and overflow" {
  for
    input in [
      "", " ", "NaN", "1e2", "-0", "+3", "1.", ".50", "1.1234", "0.0,4", "—", "12🐟",
      "５", "1:00", "0:0:0.0", "00:6:03", "00:00:60.000", "00:60:00,123", "60:00.000",
      "100:00:00.000", "360000", "999999999999", "99999999999999999999999999999999999999999999999",
    ] {
    assert_true(read_time(input) is Err(_), msg=input[:])
  }
}

///|
test "SRT handles BOM, CRLF, multiple lines, omitted indices, overlap and Unicode" {
  let input = "\u{feff}5\r\n00:00:00,000 --> 00:00:01,500\r\n  <i>清晨🌄</i> \r\n2 < 3\r\n \r\n00:00:01.499 --> 00:00:02.000\r\n<b>Morning</b>"
  let cues = parse_fixture(input)
  assert_eq(cues.length(), 2)
  assert_eq(cues[0].text, "  <i>清晨🌄</i> \n2 < 3")
  assert_eq(cues[1].start, 1499)
  assert_eq(cues[1].end, 2000)
  let rendered = render_captions(cues, Srt)
  assert_eq(
    rendered, "1\n00:00:00,000 --> 00:00:01,500\n  <i>清晨🌄</i> \n2 < 3\n\n2\n00:00:01,499 --> 00:00:02,000\n<b>Morning</b>\n\n",
  )
  assert_eq(render_captions(parse_fixture(rendered), Srt), rendered)
}

///|
test "WebVTT reads identifiers and comments, and exports positions only in VTT" {
  let settings = "line:-1,end position:37.5%,line-left\talign:start size:100.0% vertical:rl"
  let source = "\u{feff}WEBVTT - Test\n\nNOTE first\nignore me\n\n旁白 01\n00:00.005\t-->\t00:01.500 \{settings}\n<u>今天</u>\n\nNOTE\none\ntwo\n\n00:02.000 --> 01:00:00.000\nend\n\nNOTE after"
  let cues = parse_fixture(source)
  assert_eq(cues.length(), 2)
  assert_eq(cues[0].settings, settings)
  let vtt = render_captions(cues, Vtt)
  assert_eq(
    vtt,
    "WEBVTT\n\n00:00:00.005 --> 00:00:01.500 \{settings}\n<u>今天</u>\n\n00:00:02.000 --> 01:00:00.000\nend\n\n",
  )
  assert_eq(render_captions(parse_fixture(vtt), Vtt), vtt)
  assert_eq(
    render_captions(cues, Srt),
    "1\n00:00:00,005 --> 00:00:01,500\n<u>今天</u>\n\n2\n00:00:02,000 --> 01:00:00,000\nend\n\n",
  )
}

///|
test "Caption files fail closed on missing text, invalid clocks and unsupported blocks" {
  let times = "00:00:00,000 --> 00:00:01,000"
  for
    source in [
      "",
      "\n  \r\t",
      "WEBVTT\n\nNOTE no cues",
      "1",
      "1\n\{times}\n ",
      "garbage\n\{times}\nfoo",
      "\{times}\nfoo\n2\n\{times}\nbar",
      "\{times}\nfoo\n\n2\nbad\nbar",
      "\{times}\nfoo\u{0000}",
      "00:00:00,000 --> 00:00:00,000\nx",
      "00:01:00,000 --> 00:00:59,990\nx",
      "00:00:60,000 --> 00:01:02,000\nx",
      "1 --> 2\nx",
      "00:00:00,01 --> 00:00:01,500\nx",
      "\{times} X1:42\nx",
      "WEBVTT\nX-TIMESTAMP-MAP=MPEGTS:900000,LOCAL:00:00:00.000\n\n00:00.000 --> 00:02.000\nx",
      "WEBVTT\n\nSTYLE\n::cue {color: red}\n\n00:00.000 --> 00:02.000\nx",
      "WEBVTT\n\nREGION\nid:x\n\n00:00.000 --> 00:02.000\nx",
      "WEBVTT\n\n00:00.000 --> 00:02.000\nline <00:00.200>two",
      "WEBVTT\n\nNOTE no blank\n00:00.000 --> 00:02.000\nx",
      "\{times}\n{\\an8}x",
      "\{times}\n<script>alert(1)</script>",
    ] {
    assert_true(parse_captions(source) is Err(_), msg=source[:])
  }
  guard parse_captions("\{times}\nok\n\n2\nbad\nx") is Err(reason) else {
    fail("missing error")
  }
  assert_true(reason.contains("第 5 行"))
}

///|
test "WebVTT positioning checks ranges, duplicate settings and unsupported regions" {
  let header = "WEBVTT\n\n00:00.000 --> 00:01.200"
  for
    value in [
      "align:end", "line:85%,start", "position:0%,center", "line:auto", "size:0% vertical:lr",
    ] {
    assert_true(
      parse_captions("\{header} \{value}\ntext") is Ok(_),
      msg=value[:],
    )
  }
  for
    value in [
      "align:right align:left", "size:101%", "size:100.00001%", "line:--1", "line:3,auto",
      "line:3.4", "region:x", "position:-15%", "position:30%,up", "vertical:down",
      "align:close", "color:red", "-->", "foo",
    ] {
    assert_true(
      parse_captions("\{header} \{value}\ntext") is Err(_),
      msg=value[:],
    )
  }
}

///|
test "The 50000th cue is accepted and round-trips, the next is rejected" {
  let one = "00:00:00,000 --> 00:00:00,001\nx\n\n"
  let data = one.repeat(50000)
  let cues = parse_fixture(data)
  assert_eq(cues.length(), 50000)
  assert_true(parse_captions(data + one) is Err(_))
  let exported = render_captions(cues, Srt)
  assert_eq(parse_fixture(exported).length(), 50000)
}

///|
test "WebVTT accepts Kind/Language metadata headers and preserves cue IDs" {
  let yt_vtt = "WEBVTT\nKind: captions\nLanguage: zh-Hans\n\ncue-intro\n00:00.000 --> 00:02.000\n<笑声> 你好\n\n00:02.500 --> 00:04.000\nx<10 && y>5\n"
  let cues = parse_fixture(yt_vtt)
  assert_eq(cues.length(), 2)
  assert_eq(cues[0].id, "cue-intro")
  assert_eq(cues[0].text, "<笑声> 你好")
  assert_eq(cues[1].id, "")
  assert_eq(cues[1].text, "x<10 && y>5")
  // Timestamp-mapping headers, voice/font tags, and inline word clocks still fail closed.
  for
    bad in [
      "WEBVTT\nX-TIMESTAMP-MAP: LOCAL:00:00:00.000\n\n00:00.000 --> 00:01.000\nhi",
      "WEBVTT\nKind: captions\nnot a header\n\n00:00.000 --> 00:01.000\nhi",
      "WEBVTT\n\n00:00.000 --> 00:01.000\n<v Alice>Hi</v>",
      "00:00:00,000 --> 00:00:01,000\n<font color=\"#fff\">Hi</font>",
      "00:00:00,000 --> 00:00:01,000\n<!-- comment -->",
    ] {
    assert_true(parse_captions(bad) is Err(_), msg=bad[:])
  }
}
