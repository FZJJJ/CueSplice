///|
/// A source-domain caption time span with optional WebVTT source cue ID.
#derive(Eq, Debug)
pub(all) struct SourceSpan {
  start : Int32
  end : Int32
  id : String
}

///|
pub impl ToJson for SourceSpan with fn to_json(self) {
  if self.id.is_empty() {
    {
      "start": Json::number(self.start.to_double()),
      "end": Json::number(self.end.to_double()),
    }
  } else {
    {
      "start": Json::number(self.start.to_double()),
      "end": Json::number(self.end.to_double()),
      "id": Json::string(self.id),
    }
  }
}

///|
/// A millisecond-accurate time span in the output domain without caption text.
#derive(Eq, Debug, ToJson)
pub(all) struct OutputSpan {
  start : Int32
  end : Int32
}

///|
/// A privacy-preserving provenance entry linking one output caption to its source and clip.
#derive(Eq, Debug, ToJson)
pub(all) struct TracePiece {
  source : Int32
  clip : Int32
  cue : OutputSpan
  flags : Array[ReviewFlag]
}

///|
/// The output timeline portion of a privacy-preserving traceability report.
#derive(Eq, Debug, ToJson)
pub(all) struct TracePlan {
  boundaries : Array[Int32]
  pieces : Array[TracePiece]
}

///|
/// Canonical version-1 traceability report containing timecodes, zero-based
/// provenance indices, optional WebVTT cue IDs, and review flags—never body text.
#derive(Eq, Debug, ToJson)
pub(all) struct TraceReport {
  version : Int32
  format : CaptionFormat
  corrected : Array[Int32]
  threshold : Int32
  review : Int32
  dropped : Array[Int32]
  repeated : Int32
  clips : Array[Clip]
  sources : Array[SourceSpan]
  plan : TracePlan
}

///|
/// Serialize the traceability report as compact canonical JSON.
pub fn TraceReport::to_json_string(self : TraceReport) -> String {
  ToJson::to_json(self).stringify()
}

///|
/// Normalize corrected piece indices to a sorted, deduplicated in-range array.
fn normalize_corrected(
  indices : Array[Int32],
  piece_count : Int32,
) -> Array[Int32] {
  let valid : Array[Int32] = []
  for idx in indices {
    if idx >= 0 && idx < piece_count {
      valid.push(idx)
    }
  }
  valid.sort_by((a, b) => a - b)
  let unique : Array[Int32] = []
  for idx in valid {
    if unique.is_empty() || unique[unique.length() - 1] != idx {
      unique.push(idx)
    }
  }
  unique
}

///|
/// Build a canonical privacy-preserving traceability report from source cues,
/// edit clips, and the computed retiming plan.
pub fn build_trace_report(
  cues : Array[Cue],
  clips : Array[Clip],
  plan : Plan,
  format : CaptionFormat,
  threshold : Int32,
  corrected~ : Array[Int32] = [],
) -> TraceReport {
  let summary = plan.summary(cues.length())
  let sources = cues.map(c => SourceSpan::{
    start: c.start,
    end: c.end,
    id: c.id,
  })
  let pieces = plan.pieces.map(p => TracePiece::{
    source: p.source,
    clip: p.clip,
    cue: OutputSpan::{ start: p.cue.start, end: p.cue.end, },
    flags: p.flags.copy(),
  })
  {
    version: 1,
    format,
    corrected: normalize_corrected(corrected, plan.pieces.length()),
    threshold,
    review: summary.review,
    dropped: summary.dropped,
    repeated: summary.repeated,
    clips: clips.copy(),
    sources,
    plan: { boundaries: plan.boundaries.copy(), pieces, },
  }
}

///|
/// Strip supported basic formatting tags (`<b>`, `<i>`, `<u>`, case-insensitive)
/// while leaving plain text and non-HTML angle-bracket expressions intact.
pub fn plain_caption_text(text : String) -> String {
  let out = StringBuilder()
  let mut first = true
  for part in text.split("<") {
    if first {
      first = false
      out.write_view(part)
      continue
    }
    match part.before(">") {
      Some(tag) =>
        match tag {
          "b"
          | "/b"
          | "i"
          | "/i"
          | "u"
          | "/u"
          | "B"
          | "/B"
          | "I"
          | "/I"
          | "U"
          | "/U" =>
            match part.after(">") {
              Some(rest) => out.write_view(rest)
              None => ()
            }
          _ => {
            out.write_char('<')
            out.write_view(part)
          }
        }
      None => {
        out.write_char('<')
        out.write_view(part)
      }
    }
  }
  out.to_string()
}

///|
/// Compute visible reading speed in tenths of characters per second
/// (e.g., 125 represents 12.5 chars/s), ignoring whitespace and basic b/i/u tags.
pub fn reading_rate_x10(cue : Cue) -> Int32 {
  let dur = cue.end - cue.start
  if dur <= 0 {
    return 0
  }
  let plain = plain_caption_text(cue.text)
  let mut visible : Int64 = 0
  for ch in plain {
    if ch != ' ' && ch != '\t' && ch != '\n' && ch != '\r' {
      visible += 1
    }
  }
  let dur64 = dur.to_int64()
  let scaled = (visible * 10000L + dur64 / 2L) / dur64
  if scaled > 99999L {
    99999
  } else {
    scaled.to_int()
  }
}

///|
/// Format a per-mille speed factor (e.g. 1000 -> "1x", 1250 -> "1.25x").
pub fn format_speed(rate : Int32) -> String {
  let whole = rate / 1000
  let frac = rate % 1000
  if frac == 0 {
    "\{whole}x"
  } else if frac % 100 == 0 {
    "\{whole}.\{frac / 100}x"
  } else if frac % 10 == 0 {
    let d = (frac / 10).to_string().pad_start(2, '0')
    "\{whole}.\{d}x"
  } else {
    let d = frac.to_string().pad_start(3, '0')
    "\{whole}.\{d}x"
  }
}

///|
fn format_rate_cps(x10 : Int32) -> String {
  "\{x10 / 10}.\{x10 % 10}"
}

///|
fn flag_label(flag : ReviewFlag) -> String {
  match flag {
    Left => "截头"
    Right => "截尾"
    Short => "过短"
    Overlap => "重叠"
  }
}

///|
fn join_flag_labels(flags : Array[ReviewFlag]) -> String {
  let out = StringBuilder()
  for i, f in flags {
    if i > 0 {
      out.write_string(" / ")
    }
    out.write_string(flag_label(f))
  }
  out.to_string()
}

///|
fn sanitize_md_cell(text : String) -> String {
  plain_caption_text(text)
  .replace_all(old="\n", new=" ⏎ ")
  .replace_all(old="|", new="\\|")
}

///|
/// Render a human-readable Markdown QA review report for a retimed plan.
/// Caption text is omitted by default to match CueSplice's privacy model;
/// pass `include_text=true` to display sanitized inline previews.
pub fn render_audit_markdown(
  cues : Array[Cue],
  clips : Array[Clip],
  plan : Plan,
  include_text~ : Bool = false,
) -> String {
  let summary = plan.summary(cues.length())
  let out = StringBuilder()
  out.write_string("# CueSplice 字幕重映射复核清单\n\n")
  out.write_string("- 原片字幕：\{cues.length()} 条\n")
  out.write_string("- 剪辑片段：\{clips.length()} 段\n")
  out.write_string(
    "- 成片输出：\{plan.pieces.length()} 条（总长 \{format_clock(plan.duration())}）\n",
  )
  out.write_string(
    "- 复核统计：待复核 \{summary.review} 条 · 未收录 \{summary.dropped.length()} 条 · 复用 \{summary.repeated} 条\n\n",
  )
  out.write_string("## 剪辑映射概览\n\n")
  out.write_string("| 片段 | 原片区间 | 倍速 | 成片区间 |\n")
  out.write_string("| --- | --- | --- | --- |\n")
  for i, clip in clips {
    let out_start = if i < plan.boundaries.length() {
      plan.boundaries[i]
    } else {
      0
    }
    let out_end = if i + 1 < plan.boundaries.length() {
      plan.boundaries[i + 1]
    } else {
      out_start
    }
    let idx = (i + 1).to_string().pad_start(2, '0')
    out.write_string(
      "| #\{idx} | \{format_clock(clip.start)} → \{format_clock(clip.end)} | \{format_speed(clip.rate)} | \{format_clock(out_start)} → \{format_clock(out_end)} |\n",
    )
  }
  out.write_string("\n## 待复核字幕\n\n")
  if summary.review == 0 {
    out.write_string("未发现截头、截尾、过短或重叠字幕。\n")
    return out.to_string()
  }
  if include_text {
    out.write_string(
      "| 成片序号 | 片段 | 原字幕 | 原片时间 | 成片时间 | 语速(字/秒) | 标记 | 正文预览 |\n",
    )
    out.write_string("| --- | --- | --- | --- | --- | --- | --- | --- |\n")
  } else {
    out.write_string(
      "| 成片序号 | 片段 | 原字幕 | 原片时间 | 成片时间 | 语速(字/秒) | 标记 |\n",
    )
    out.write_string("| --- | --- | --- | --- | --- | --- | --- |\n")
  }
  for i, piece in plan.pieces {
    if piece.flags.is_empty() {
      continue
    }
    let src_time = if piece.source >= 0 && piece.source < cues.length() {
      let s = cues[piece.source]
      let base = "\{format_clock(s.start)} → \{format_clock(s.end)}"
      if s.id.is_empty() {
        base
      } else {
        "\{base} (`\{s.id}`)"
      }
    } else {
      "-"
    }
    let out_time = "\{format_clock(piece.cue.start)} → \{format_clock(piece.cue.end)}"
    let cps = format_rate_cps(reading_rate_x10(piece.cue))
    let flags = join_flag_labels(piece.flags)
    let clip_no = (piece.clip + 1).to_string().pad_start(2, '0')
    if include_text {
      let preview = sanitize_md_cell(piece.cue.text)
      out.write_string(
        "| #\{i + 1} | #\{clip_no} | #\{piece.source + 1} | \{src_time} | \{out_time} | \{cps} | \{flags} | \{preview} |\n",
      )
    } else {
      out.write_string(
        "| #\{i + 1} | #\{clip_no} | #\{piece.source + 1} | \{src_time} | \{out_time} | \{cps} | \{flags} |\n",
      )
    }
  }
  out.to_string()
}
