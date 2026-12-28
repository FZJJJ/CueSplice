///|
test "demo showcase executes all three scenarios cleanly" {
  let output = run_showcase().unwrap()
  assert_true(output.contains("00:00:27.560"))
  assert_true(output.contains("这一步最怕急。"))
  assert_true(output.contains("00:00:10.500"))
  assert_true(output.contains("hook-01"))
  assert_true(output.contains("pause-after"))
  assert_true(output.contains("<笑声> 欢迎来到凌晨四点的面包店"))
  assert_eq(render_bar(10, 0, 50, 100), "[#####.....]")
}
