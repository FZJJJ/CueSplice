///|
/// A millisecond-accurate cue in one of the two time domains.
#derive(ToJson)
priv struct Cue {
  start : Int32
  end : Int32
  text : String
  settings : String
}

///|
/// A half-open source range. 1000 represents normal speed.
#derive(ToJson)
priv struct Clip {
  start : Int32
  end : Int32
  rate : Int32
}

///|
/// Indexes point back to the original input, including repeated clips.
#derive(ToJson)
priv struct Piece {
  cue : Cue
  source : Int32
  clip : Int32
  flags : Array[String]
}

///|
/// A cumulative output clock with an extra boundary at zero.
#derive(ToJson)
priv struct Plan {
  pieces : Array[Piece]
  boundaries : Array[Int32]
}
