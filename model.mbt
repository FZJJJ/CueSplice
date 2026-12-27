///| A millisecond-accurate cue in one of the two time domains.
priv struct Cue {
  start : Int
  end : Int
  text : String
  settings : String
} derive(ToJson)

///| A half-open source range. 1000 represents normal speed.
priv struct Clip {
  start : Int
  end : Int
  rate : Int
} derive(ToJson)

///| Indexes point back to the original input, including repeated clips.
priv struct Piece {
  cue : Cue
  source : Int
  clip : Int
  flags : Array[String]
} derive(ToJson)

///| A cumulative output clock with an extra boundary at zero.
priv struct Plan {
  pieces : Array[Piece]
  boundaries : Array[Int]
} derive(ToJson)
