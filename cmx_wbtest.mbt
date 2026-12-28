///|
const CMX_HEAD = "FCM: NON-DROP FRAME\n"

///|
const CMX_A = "001 AX V C 00:00:26:00 00:00:30:15 01:00:00:00 01:00:04:15\n"

///|
const CMX_B = "002 AX V C 00:00:00:00 00:00:05:15 01:00:04:15 01:00:10:05\n"

///|
test "CMX: ignore the sequence origin, preserve source order and frame accuracy" {
  let tag = "* FROM CLIP NAME: one shot.mov\n"
  let src = "TITLE: demo\n" + CMX_HEAD + CMX_A + tag + CMX_B + tag
  let cuts = parse_cmx(
    src.replace_all(old="\n", new="\r\n").replace_all(old=" AX ", new="\tAX\t"),
  ).unwrap()
  assert_eq(cuts.map(c => (c.start, c.end, c.rate)), [
    (26000, 30600, 1000),
    (0, 5600, 1000),
  ])
  assert_eq(retime([], cuts, min_ms=0).unwrap().boundaries, [0, 4600, 10200])
  assert_eq(cmx_ms("23:59:59:24"), Some(86_399_960))
}

///|
test "CMX: reject malformed, drop-frame and out-of-range timecodes" {
  for
    bad in [
      "24:00:00:00", "00:60:00:00", "00:00:60:00", "00:00:00:25", "00:00:00;01",
      "0:00:00:00", "00:00:00:0x", "00:00:00:-1",
    ] {
    assert_eq(cmx_ms(bad), None)
  }
  for
    header in [
      "",
      "FCM: DROP FRAME\n",
      CMX_HEAD + CMX_HEAD,
      CMX_HEAD + "* FPS: 24\n",
      CMX_HEAD + "TIMEBASE: 30\n",
    ] {
    assert_true(parse_cmx(header + CMX_A) is Err(_))
  }
  assert_true(parse_cmx(CMX_HEAD) is Err(_))
}

///|
test "CMX: reject non-video edits, transitions, speed changes and multiple reels" {
  for
    change in [
      (" V ", " A "),
      (" C ", " D 008 "),
      (" AX ", " BX "),
      (" AX ", " BL "),
      ("00:00:05:15", "00:00:05:16"),
      ("00:00:05:15", "00:00:00:00"),
      ("002", "bad"),
    ] {
    let body = CMX_B.replace_all(old=change.0, new=change.1)
    assert_true(parse_cmx(CMX_HEAD + CMX_A + body) is Err(_))
  }
  assert_true(parse_cmx(CMX_HEAD + CMX_A + "M2 AX 050.0 00:00:26:00") is Err(_))
}

///|
test "CMX: reject gaps and overlaps even when the durations agree" {
  for
    pair in [
      ("01:00:04:16", "01:00:10:06"),
      ("01:00:04:14", "01:00:10:04"),
      ("00:00:00:00", "00:00:05:15"),
    ] {
    let body = CMX_B
      .replace_all(old="01:00:04:15", new=pair.0)
      .replace_all(old="01:00:10:05", new=pair.1)
    assert_true(
      parse_cmx(CMX_HEAD + CMX_A + body).unwrap_err().contains("连续"),
    )
  }
}

///|
test "CMX: names must be complete and unambiguous when present" {
  let tag = "* FROM CLIP NAME: X.mov\n"
  for tail in ["", "* FROM CLIP NAME: Y.mov\n", tag + tag] {
    assert_true(parse_cmx(CMX_HEAD + CMX_A + tag + CMX_B + tail) is Err(_))
  }
}

///|
test "CMX: 500 one-second repeats fit, 501 fail" {
  let text = StringBuilder()
  text.write_string(CMX_HEAD)
  fn clock(s : Int32) -> String {
    let m = s / 60
    let r = s % 60
    "00:0\{m}:\{r/10}\{r%10}:00"
  }
  for i in 0..<501 {
    if i == 500 {
      assert_eq(parse_cmx(text.to_string()).unwrap().length(), 500)
    }
    text.write_string(
      "\{100+i} AX V C 00:00:00:00 00:00:01:00 \{clock(i)} \{clock(i+1)}\n",
    )
  }
  assert_true(parse_cmx(text.to_string()).unwrap_err().contains("500"))
}
