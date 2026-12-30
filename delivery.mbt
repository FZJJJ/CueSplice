///|
/// Per-cue measurements. Index is zero based, rate is in tenths of a character/s.
#derive(Eq, Debug, ToJson)
pub(all) struct ReadingIssue {
  index : Int32
  rate_x10 : Int32
  lines : Int32
  width : Int32
  fast : Bool
  crowded : Bool
  wide : Bool
}

///|
/// Inspect display text after corrections. Count Unicode scalars, not UTF-16
/// units. Spaces occupy horizontal space but do not count toward reading speed.
pub fn lint_readability(
  cues : Array[Cue],
  max_cps~ : Int32 = 15,
  max_lines~ : Int32 = 2,
  max_width~ : Int32 = 42,
) -> Result[Array[ReadingIssue], String] {
  if max_cps < 1 || max_cps > 999 || max_lines < 1 || max_width < 1 {
    return Err(
      "读速上限须为 1 到 999，行数与行宽上限须为正数",
    )
  }
  let issues = []
  for index, cue in cues {
    let rate_x10 = reading_rate_x10(cue)
    let mut width = 0
    let mut lines = 0
    for line in plain_caption_text(cue.text).split("\n") {
      lines += 1
      let mut n = 0
      for _ in line {
        n += 1
      }
      width = width.max(n)
    }
    let fast = rate_x10 > max_cps * 10
    let crowded = lines > max_lines
    let wide = width > max_width
    if fast || crowded || wide {
      issues.push(ReadingIssue::{
        index,
        rate_x10,
        lines,
        width,
        fast,
        crowded,
        wide,
      })
    }
  }
  Ok(issues)
}

///|
/// Render a time-coded transcript in output order, with formatting removed.
pub fn render_transcript(cues : Array[Cue]) -> String {
  let out = StringBuilder()
  for cue in cues {
    let body = plain_caption_text(cue.text).replace_all(old="\n", new=" ")
    out.write_string(
      "[\{format_clock(cue.start)} – \{format_clock(cue.end)}] \{body}\n",
    )
  }
  out.to_string()
}

///|
/// Emit FFmetadata chapters, even for clips without captions. Preserve edit
/// numbering across zero-length cuts. Titles never contain user input.
pub fn render_chapters(plan : Plan) -> String {
  let out = StringBuilder()
  out.write_string(";FFMETADATA1\n")
  for i = 1; i < plan.boundaries.length(); i = i + 1 {
    let start = plan.boundaries[i - 1]
    let end = plan.boundaries[i]
    if end > start {
      out.write_string(
        "[CHAPTER]\nTIMEBASE=1/1000\nSTART=\{start}\nEND=\{end}\ntitle=Clip \{i}\n",
      )
    }
  }
  out.to_string()
}

///|
/// Append reading diagnostics to the text-free timing audit.
pub fn render_quality_report(
  cues : Array[Cue],
  clips : Array[Clip],
  plan : Plan,
  max_cps~ : Int32 = 15,
) -> Result[String, String] {
  let issues = match lint_readability(plan.pieces.map(p => p.cue), max_cps~) {
    Ok(xs) => xs
    Err(e) => return Err(e)
  }
  let out = StringBuilder()
  out.write_string(
    render_audit_markdown(cues.map(c => { ..c, id: "", }), clips, plan),
  )
  out.write_string(
    "\n## 可读性检查 · \{issues.length()} 条\n\n上限：每秒 \{max_cps} 字、2 行、每行 42 字。\n\n",
  )
  for item in issues {
    let cue = plan.pieces[item.index].cue
    let reasons = []
    if item.fast {
      reasons.push("读速过快")
    }
    if item.crowded {
      reasons.push("行数过多")
    }
    if item.wide {
      reasons.push("单行过长")
    }
    out.write_string(
      "- #\{item.index+1} · \{format_clock(cue.start)} · \{reasons.join(" / ")} · \{format_rate_cps(item.rate_x10)} 字/秒 · \{item.lines} 行 · 最长 \{item.width} 字\n",
    )
  }
  Ok(out.to_string())
}
