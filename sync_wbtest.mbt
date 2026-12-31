///|
test "anchor alignment preserves metadata, ordering, overlaps and input" {
  let cue = Cue::new(1000, 2000, "你好", id="intro", settings="align:end")
  let input = [cue, Cue::new(1500, 3000, "B")]
  let out = sync_sheet(input, "1, 1.25, 00:00:03.000,3.750").unwrap()
  assert_eq(
    out[0],
    Cue::new(1250, 2500, "你好", id="intro", settings="align:end"),
  )
  assert_eq(out[1], Cue::new(1875, 3750, "B"))
  assert_eq(input[0].start, 1000)
}

///|
test "extrapolate before first and after last with exact half-up rounding" {
  let xs = [Cue::new(1, 9, "A")]
  assert_eq(synchronize(xs, (2, 5), (4, 6)).unwrap(), [Cue::new(5, 9, "A")])
  let long = [Cue::new(1, 359999999, "B")]
  assert_eq(synchronize(long, (0, 0), (359999999, 359999999)).unwrap(), long)
}

///|
test "invalid anchors or a single collapsed or out-of-range cue fail atomically" {
  let xs = [Cue::new(0, 1000, "A"), Cue::new(1000, 1001, "B")]
  for
    raw in [
      "", "0,1,2", "0,1,2,3,4", "x,0,2,3", "1,0,1,1", "0,1,1,1", "1,0,2,1", "0,0,10,1",
      "0,0,0.001,359999",
    ] {
    assert_true(sync_sheet(xs, raw) is Err(_))
  }
  assert_true(synchronize([Cue::new(-1, 0, "X")], (0, 0), (1, 1)) is Err(_))
}
