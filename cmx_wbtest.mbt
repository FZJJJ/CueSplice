///|
fn cmx_ms(tc : StringView, fps? : Int32 = 25) -> Int32? {
  match cmx_frames(tc, fps) {
    Some(frames) => Some(frames_to_ms(frames, fps))
    None => None
  }
}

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

///|
test "CMX: supports 24/30/50/60 fps and non-zero source timecode origins" {
  let edl24 =
    #|TITLE: film24
    #|FCM: NON-DROP FRAME
    #|001 AX V C 01:00:00:00 01:00:00:12 01:00:00:00 01:00:00:12
    #|002 AX V C 01:00:01:01 01:00:02:13 01:00:00:12 01:00:02:00
    #|
  let cuts24 = parse_cmx(edl24, fps=Fps24, origin="01:00:00:00").unwrap()
  assert_eq(cuts24.map(c => (c.start, c.end, c.rate)), [
    (0, 500, 1000),
    (1042, 2542, 1000),
  ])
  // Source before declared origin must fail.
  assert_true(
    parse_cmx(edl24, fps=Fps24, origin="01:00:00:01").unwrap_err().contains(
      "早于",
    ),
  )
  // Frame 24 is valid at 30 fps (800ms) and rejected at 24 fps.
  let edl30 = "FCM: NON-DROP FRAME\n001 AX V C 00:00:00:24 00:00:01:15 01:00:00:00 01:00:00:21\n"
  assert_true(parse_cmx(edl30, fps=Fps24) is Err(_))
  let cuts30 = parse_cmx(edl30, fps=Fps30).unwrap()
  assert_eq(cuts30.map(c => (c.start, c.end)), [(800, 1500)])
  // 60 fps exact half-up rounding at frame 59 (983ms) and max valid hour without overflow.
  assert_eq(cmx_ms("00:00:00:59", fps=60), Some(983))
  assert_eq(cmx_ms("23:59:59:59", fps=60), Some(86_399_983))
  assert_eq(cmx_ms("00:00:00:60", fps=60), None)
  // parse_edits accepts tagged multi-fps CMX headers with optional ORIGIN.
  let tagged = "# CMX24 ORIGIN 01:00:00:00\r\n" + edl24
  assert_eq(parse_edits(tagged).unwrap(), cuts24)
  assert_true(parse_edits("# CMX29\n" + edl24) is Err(_))
  assert_true(parse_edits("# CMX24 ORIGIN bad\n" + edl24) is Err(_))
}
