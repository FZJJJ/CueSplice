///|
const HELP =
  #|CueSplice · native
  #|cuesplice INPUT.srt --sync 0,0.25,60,60.5 [--format srt|vtt]
  #|cuesplice INPUT.srt CUTS.tsv [options]
  #|cuesplice INPUT.vtt CUTS.edl --cmx-fps 25 [--cmx-origin 01:00:00:00]
  #|cuesplice INPUT.srt --compact [--gap-ms 1200] [--pad-ms 150]
  #|  --format srt|vtt|json|md|txt|ffmeta|tsv   Write one artifact to stdout
  #|  --min-ms 750    Mark short cues
  #|  --max-cps 15    Set reading speed limit (1..999)
  #|  --strict        Exit 2 on timing or readability issues
  #|  -               Read one input from stdin

///|
fn[T] require_ok(result : Result[T, String]) -> T raise {
  match result {
    Ok(x) => x
    Err(e) => fail(e)
  }
}

///|
async fn input(file : String, limit : Int32) -> String {
  let bytes = if file == "-" {
    let buf = Buffer()
    while @stdio.stdin.read() is Some(chunk) {
      if buf.length() + chunk.length() > limit {
        fail("输入过大")
      }
      buf.write_bytesview(chunk)
    }
    buf.to_bytes()
  } else {
    if @fs.kind(file) != Regular {
      fail("输入必须是普通文件")
    }
    let f = @fs.open(file, mode=ReadOnly)
    defer f.close()
    let size = f.size()
    if size > limit.to_int64() {
      fail("文件过大")
    }
    f.read_exactly(size.to_int())
  }
  let text = @utf8.decode(bytes)
  if text.contains_char('\u{0}') {
    fail("输入含无效控制字符")
  }
  text.trim_start(chars="\u{feff}").to_owned()
}

///|
fn number(
  opts : Map[String, String],
  key : String,
  fallback : Int32,
) -> Int32 raise {
  guard opts.get(key) is Some(value) else { return fallback }
  if value.is_empty() || !value.iter().all(c => c >= '0' && c <= '9') {
    fail("无效参数 \{key}")
  }
  @string.parse_int(value, radix=10)
}

///|
async fn execute() -> Int32 {
  let args = @env.args()
  let files = []
  let opts : Map[String, String] = Map([])
  let mut i = 1
  while i < args.length() {
    let key = args[i]
    i += 1
    if opts.contains(key) {
      fail("重复参数 \{key}")
    }
    match key {
      "-h" | "--help" => {
        println(HELP)
        return 0
      }
      "--compact" | "--strict" => opts[key] = "true"
      "--format"
      | "--sync"
      | "--min-ms"
      | "--max-cps"
      | "--cmx-fps"
      | "--cmx-origin"
      | "--gap-ms"
      | "--pad-ms" => {
        if i >= args.length() {
          fail("参数缺少值 \{key}")
        }
        opts[key] = args[i]
        i += 1
      }
      _ => {
        if key != "-" && key.has_prefix("-") {
          fail("未知参数 \{key}")
        }
        files.push(key)
      }
    }
  }
  let sync = opts.contains("--sync")
  if sync && opts.length() != (if opts.contains("--format") { 2 } else { 1 }) {
    fail(
      "--sync 是独立校准模式，只能与 --format srt 或 vtt 配合使用",
    )
  }
  let auto = opts.contains("--compact")
  if files.length() != (if auto || sync { 1 } else { 2 }) || files == ["-", "-"] {
    fail(HELP)
  }
  if !auto && (opts.contains("--gap-ms") || opts.contains("--pad-ms")) {
    fail("留白参数需要 --compact")
  }
  if (auto && opts.contains("--cmx-fps")) ||
    (opts.contains("--cmx-origin") && !opts.contains("--cmx-fps")) {
    fail("CMX 参数冲突")
  }
  let threshold = number(opts, "--min-ms", 750)
  let cps = number(opts, "--max-cps", 15)
  if cps < 1 || cps > 999 {
    fail("读速上限须为 1 到 999")
  }
  let source = input(files[0], 5242880)
  let cues = require_ok(@cuesplice.parse_captions(source))
  let fmt : @cuesplice.CaptionFormat = if source
    .trim_start()
    .has_prefix("WEBVTT") {
    Vtt
  } else {
    Srt
  }
  if opts.get("--sync") is Some(anchors) {
    let out = require_ok(@cuesplice.sync_sheet(cues, anchors))
    let kind = match opts.get("--format") {
      Some(name) => require_ok(@cuesplice.CaptionFormat::parse(name))
      None => fmt
    }
    @stdio.stdout.write(@utf8.encode(@cuesplice.render_captions(out, kind)))
    return 0
  }
  let clips = if auto {
    require_ok(
      @cuesplice.compact(
        cues,
        gap_ms=number(opts, "--gap-ms", 1200),
        pad_ms=number(opts, "--pad-ms", 150),
      ),
    )
  } else {
    let raw = input(files[1], 262144)
    let sheet = match opts.get("--cmx-fps") {
      Some(fps) => {
        if !["24", "25", "30", "50", "60"].contains(fps) ||
          raw.trim_start().has_prefix("# CMX") {
          fail("请仅指定一次有效帧率")
        }
        let origin = opts.get("--cmx-origin").unwrap_or("00:00:00:00")
        if origin.contains_char('\n') || origin.contains_char('\r') {
          fail("无效源时码")
        }
        "# CMX\{fps} ORIGIN \{origin}\n\{raw}"
      }
      None => raw
    }
    require_ok(@cuesplice.parse_edits(sheet))
  }
  let plan = require_ok(@cuesplice.retime(cues, clips, min_ms=threshold))
  let output = plan.pieces.map(p => p.cue)
  let body = match opts.get("--format") {
    None => @cuesplice.render_captions(output, fmt)
    Some("json") =>
      @cuesplice.build_trace_report(cues, clips, plan, fmt, threshold).to_json_string() +
      "\n"
    Some("md") =>
      require_ok(
        @cuesplice.render_quality_report(cues, clips, plan, max_cps=cps),
      )
    Some("ffmeta") => @cuesplice.render_chapters(plan)
    Some("txt") => @cuesplice.render_transcript(output)
    Some("tsv") => @cuesplice.render_edits(clips)
    Some(name) =>
      @cuesplice.render_captions(
        output,
        require_ok(@cuesplice.CaptionFormat::parse(name)),
      )
  }
  @stdio.stdout.write(@utf8.encode(body))
  if opts.contains("--strict") {
    let timing = plan.summary(cues.length()).review
    let reading = require_ok(@cuesplice.lint_readability(output, max_cps=cps)).length()
    if timing + reading > 0 {
      @stdio.stderr.write(
        @utf8.encode(
          "时间复核 \{timing} 条，可读性复核 \{reading} 条\n",
        ),
      )
      return 2
    }
  }
  0
}

///|
async fn main {
  let code = execute() catch {
    err => {
      @stdio.stderr.write(@utf8.encode("CueSplice · \{err}\n")) catch {
        _ => ()
      }
      1
    }
  }
  if code != 0 {
    @env.exit(code)
  }
}
