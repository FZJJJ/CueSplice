///|
/// Caption serialization format supported by CueSplice.
#derive(Eq, Debug)
pub(all) enum CaptionFormat {
  Srt
  Vtt
}

///|
pub impl ToJson for CaptionFormat with to_json(self) {
  match self {
    Srt => Json::string("srt")
    Vtt => Json::string("vtt")
  }
}

///|
/// Parse a format string ("srt" or "vtt") into a typed CaptionFormat.
pub fn CaptionFormat::parse(value : String) -> Result[CaptionFormat, String] {
  match value {
    "srt" => Ok(Srt)
    "vtt" => Ok(Vtt)
    _ => Err("导出格式须为 srt 或 vtt")
  }
}

///|
/// Review flag emitted on retimed captions that need human attention.
#derive(Eq, Debug)
pub(all) enum ReviewFlag {
  Left
  Right
  Short
  Overlap
}

///|
/// Return the wire tag used in JSON traceability reports.
pub fn ReviewFlag::to_tag(self : ReviewFlag) -> String {
  match self {
    Left => "left"
    Right => "right"
    Short => "short"
    Overlap => "overlap"
  }
}

///|
pub impl ToJson for ReviewFlag with to_json(self) {
  Json::string(self.to_tag())
}

///|
/// A millisecond-accurate caption cue in either the source or output domain.
#derive(Eq, Debug, ToJson)
pub(all) struct Cue {
  start : Int32
  end : Int32
  text : String
  settings : String
  id : String
}

///|
/// Construct a cue with optional WebVTT settings and source identifier.
pub fn Cue::new(
  start : Int32,
  end : Int32,
  text : String,
  settings? : String = "",
  id? : String = "",
) -> Cue {
  { start, end, text, settings, id }
}

///|
/// A half-open source range [start, end). Rate is scaled by 1000 (1000 = 1.0x).
#derive(Eq, Debug, ToJson)
pub(all) struct Clip {
  start : Int32
  end : Int32
  rate : Int32
}

///|
/// Construct a clip with an optional speed multiplier in per-mille (default 1000 = 1.0x).
pub fn Clip::new(start : Int32, end : Int32, rate? : Int32 = 1000) -> Clip {
  { start, end, rate }
}

///|
/// A retimed output cue with zero-based provenance back to source cue and clip.
#derive(Eq, Debug, ToJson)
pub(all) struct Piece {
  cue : Cue
  source : Int32
  clip : Int32
  flags : Array[ReviewFlag]
}

///|
/// A cumulative output timeline with an initial boundary at 0 ms.
#derive(Eq, Debug, ToJson)
pub(all) struct Plan {
  pieces : Array[Piece]
  boundaries : Array[Int32]
}

///|
/// Aggregate traceability statistics for a retimed plan.
#derive(Eq, Debug, ToJson)
pub(all) struct PlanSummary {
  dropped : Array[Int32]
  repeated : Int32
  review : Int32
}

///|
/// Total duration of the retimed output timeline in milliseconds.
pub fn Plan::duration(self : Plan) -> Int32 {
  if self.boundaries.is_empty() {
    0
  } else {
    self.boundaries[self.boundaries.length() - 1]
  }
}

///|
/// Summarize unused cues, repeated cues, and pieces carrying review flags.
pub fn Plan::summary(self : Plan, source_count : Int32) -> PlanSummary {
  let count = if source_count < 0 { 0 } else { source_count }
  let used = Array::make(count, 0)
  let dropped : Array[Int32] = []
  let mut review = 0
  let mut repeated = 0
  for piece in self.pieces {
    if piece.source >= 0 && piece.source < count {
      used[piece.source] += 1
    }
    if !piece.flags.is_empty() {
      review += 1
    }
  }
  for i, n in used {
    if n == 0 {
      dropped.push(i)
    }
    if n > 1 {
      repeated += 1
    }
  }
  { dropped, repeated, review }
}

