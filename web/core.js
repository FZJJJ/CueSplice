// Generated from MoonBit sources by scripts/build.cjs. See docs/third-party for MoonBit core notices.
(function(exports){
var $reinterpret_view = new DataView(new ArrayBuffer(8));
function $i64_reinterpret_f64(a) {
  $reinterpret_view.setBigUint64(0, BigInt.asUintN(64, a), false);
  return $reinterpret_view.getFloat64(0, false);
}
function _M0TPC28internal7strconv9FloatInfo(param0, param1, param2) {
  this.mantissa_bits = param0;
  this.exponent_bits = param1;
  this.bias = param2;
}
function _M0DTPC14json4Json4Null() {}
_M0DTPC14json4Json4Null.prototype.$tag = 0;
var _M0DTPC14json4Json4Null__ = new _M0DTPC14json4Json4Null();
function _M0DTPC14json4Json4True() {}
_M0DTPC14json4Json4True.prototype.$tag = 1;
var _M0DTPC14json4Json4True__ = new _M0DTPC14json4Json4True();
function _M0DTPC14json4Json5False() {}
_M0DTPC14json4Json5False.prototype.$tag = 2;
var _M0DTPC14json4Json5False__ = new _M0DTPC14json4Json5False();
function _M0DTPC14json4Json6Number(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC14json4Json6Number.prototype.$tag = 3;
function _M0DTPC14json4Json6String(param0) {
  this._0 = param0;
}
_M0DTPC14json4Json6String.prototype.$tag = 4;
function _M0DTPC14json4Json5Array(param0) {
  this._0 = param0;
}
_M0DTPC14json4Json5Array.prototype.$tag = 5;
function _M0DTPC14json4Json6Object(param0) {
  this._0 = param0;
}
_M0DTPC14json4Json6Object.prototype.$tag = 6;
function _M0DTPB6ResultGRP25FZJJJ9cuesplice13CaptionFormatsE3Err(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRP25FZJJJ9cuesplice13CaptionFormatsE3Err.prototype.$tag = 0;
function _M0DTPB6ResultGRP25FZJJJ9cuesplice13CaptionFormatsE2Ok(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRP25FZJJJ9cuesplice13CaptionFormatsE2Ok.prototype.$tag = 1;
function _M0TPC16string10StringView(param0, param1, param2) {
  this.str = param0;
  this.start = param1;
  this.end = param2;
}
function _M0DTPB6ResultGisE3Err(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGisE3Err.prototype.$tag = 0;
function _M0DTPB6ResultGisE2Ok(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGisE2Ok.prototype.$tag = 1;
function _M0DTPB6ResultGssE3Err(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGssE3Err.prototype.$tag = 0;
function _M0DTPB6ResultGssE2Ok(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGssE2Ok.prototype.$tag = 1;
function _M0DTPB6ResultGUiisEsE3Err(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGUiisEsE3Err.prototype.$tag = 0;
function _M0DTPB6ResultGUiisEsE2Ok(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGUiisEsE2Ok.prototype.$tag = 1;
function _M0DTPB6ResultGRPB5ArrayGRP25FZJJJ9cuesplice3CueEsE3Err(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRPB5ArrayGRP25FZJJJ9cuesplice3CueEsE3Err.prototype.$tag = 0;
function _M0DTPB6ResultGRPB5ArrayGRP25FZJJJ9cuesplice3CueEsE2Ok(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRPB5ArrayGRP25FZJJJ9cuesplice3CueEsE2Ok.prototype.$tag = 1;
function _M0DTPB6ResultGRPB5ArrayGRP25FZJJJ9cuesplice4ClipEsE3Err(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRPB5ArrayGRP25FZJJJ9cuesplice4ClipEsE3Err.prototype.$tag = 0;
function _M0DTPB6ResultGRPB5ArrayGRP25FZJJJ9cuesplice4ClipEsE2Ok(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRPB5ArrayGRP25FZJJJ9cuesplice4ClipEsE2Ok.prototype.$tag = 1;
function _M0DTPB6ResultGOURP25FZJJJ9cuesplice6CmxFpssEsE3Err(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGOURP25FZJJJ9cuesplice6CmxFpssEsE3Err.prototype.$tag = 0;
function _M0DTPB6ResultGOURP25FZJJJ9cuesplice6CmxFpssEsE2Ok(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGOURP25FZJJJ9cuesplice6CmxFpssEsE2Ok.prototype.$tag = 1;
function _M0DTPB6ResultGRP25FZJJJ9cuesplice4PlansE3Err(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRP25FZJJJ9cuesplice4PlansE3Err.prototype.$tag = 0;
function _M0DTPB6ResultGRP25FZJJJ9cuesplice4PlansE2Ok(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRP25FZJJJ9cuesplice4PlansE2Ok.prototype.$tag = 1;
function _M0DTPB6ResultGusE3Err(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGusE3Err.prototype.$tag = 0;
function _M0DTPB6ResultGusE2Ok(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGusE2Ok.prototype.$tag = 1;
function _M0DTPB6ResultGRPB5ArrayGRP25FZJJJ9cuesplice12ReadingIssueEsE3Err(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRPB5ArrayGRP25FZJJJ9cuesplice12ReadingIssueEsE3Err.prototype.$tag = 0;
function _M0DTPB6ResultGRPB5ArrayGRP25FZJJJ9cuesplice12ReadingIssueEsE2Ok(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRPB5ArrayGRP25FZJJJ9cuesplice12ReadingIssueEsE2Ok.prototype.$tag = 1;
function $oob() {
  throw new Error("Index out of bounds");
}
class $PanicError extends Error {}
function $panic(message) {
  throw new $PanicError(message);
}
function _M0TPB13StringBuilder(param0) {
  this.val = param0;
}
var _M0FPB12random__seed = () => {
  const cryptoObj = globalThis.crypto;
  if (cryptoObj != null && typeof cryptoObj.getRandomValues === "function") {
    try {
      const array = new Uint32Array(1);
      cryptoObj.getRandomValues(array);
      return array[0] | 0; // Convert to signed 32
    } catch (_) {
      // The host refuses Web Crypto here, e.g. Workers at module load
    }
  }
  return Math.floor(Math.random() * 0x100000000) | 0; // Fallback to Math.random
};
var _M0FPB19int__to__string__js = (x, radix) => {
  return x.toString(radix);
};
function _M0TPB4IterGUsRPC14json4JsonEE(param0, param1) {
  this.f = param0;
  this.size_hint = param1;
}
function _M0TPB4IterGcE(param0, param1) {
  this.f = param0;
  this.size_hint = param1;
}
function _M0TPB4IterGiE(param0, param1) {
  this.f = param0;
  this.size_hint = param1;
}
function $make_array_len_and_init(a, b) {
  const arr = new Array(a);
  arr.fill(b);
  return arr;
}
function _M0TPB9ArrayViewGkE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function $makebytes(a, b) {
  const arr = new Uint8Array(a);
  if (b !== 0) {
    arr.fill(b);
  }
  return arr;
}
function _M0TPB8MutLocalGiE(param0) {
  this.val = param0;
}
function $unsafe_make_string(a, b) {
  return String.fromCodePoint(b).repeat(a);
}
var _M0FPB13js__index__of = (s, start, end, p) => {
  if (end - start < p.length) return -1;
  if (end === s.length) return s.indexOf(p, start);
  const i = s.substring(start, end).indexOf(p);
  return i < 0 ? i : start + i;
};
var _M0FPB13js__substring = (s, start, end) => start === 0 && end === s.length ? s : s.substring(start, end);
var _M0FPB22js__code__unit__string = (c) => String.fromCharCode(c);
function _M0TPB5ArrayGUisEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB4IterGRPC16string10StringViewE(param0, param1) {
  this.f = param0;
  this.size_hint = param1;
}
function _M0TPB8MutLocalGORPC16string10StringViewE(param0) {
  this.val = param0;
}
function _M0TPB5ArrayGRPC16string10StringViewE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRPC14json4JsonE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGiE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB3MapGsRPC14json4JsonE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPB3MapGiuE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPB5EntryGsRPC14json4JsonE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGiuE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB8MutLocalGORPB5EntryGsRPC14json4JsonEE(param0) {
  this.val = param0;
}
function _M0TPB8MutLocalGORPB5EntryGiuEE(param0) {
  this.val = param0;
}
function _M0TPB12MutArrayViewGRP25FZJJJ9cuesplice11RetimeEventE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB5ArrayGRP25FZJJJ9cuesplice3CueE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB9ArrayViewGsE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0DTPC16result6ResultGuRPB7FailureE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPB7FailureE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGuRPB7FailureE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPB7FailureE2Ok.prototype.$tag = 1;
function _M0DTPC15error5Error61moonbitlang_2fcore_2fjson_2eJsonDecodeError_2eJsonDecodeError(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error61moonbitlang_2fcore_2fjson_2eJsonDecodeError_2eJsonDecodeError.prototype.$tag = 7;
function _M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar.prototype.$tag = 6;
function _M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof() {}
_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof.prototype.$tag = 5;
var _M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__ = new _M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof();
function _M0DTPC15error5Error54moonbitlang_2fcore_2fjson_2eParseError_2eInvalidNumber(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC15error5Error54moonbitlang_2fcore_2fjson_2eParseError_2eInvalidNumber.prototype.$tag = 4;
function _M0DTPC15error5Error59moonbitlang_2fcore_2fjson_2eParseError_2eInvalidIdentEscape(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error59moonbitlang_2fcore_2fjson_2eParseError_2eInvalidIdentEscape.prototype.$tag = 3;
function _M0DTPC15error5Error53moonbitlang_2fcore_2fjson_2eParseError_2eDuplicateKey(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC15error5Error53moonbitlang_2fcore_2fjson_2eParseError_2eDuplicateKey.prototype.$tag = 2;
function _M0DTPC15error5Error59moonbitlang_2fcore_2fjson_2eParseError_2eDepthLimitExceeded() {}
_M0DTPC15error5Error59moonbitlang_2fcore_2fjson_2eParseError_2eDepthLimitExceeded.prototype.$tag = 1;
function _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPC16string10StringViewRPB7FailureE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC16string10StringViewRPB7FailureE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPC16string10StringViewRPB7FailureE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC16string10StringViewRPB7FailureE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGdRPB7FailureE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGdRPB7FailureE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGdRPB7FailureE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGdRPB7FailureE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0TPC28internal7strconv6Number(param0, param1, param2, param3) {
  this.exponent = param0;
  this.mantissa = param1;
  this.negative = param2;
  this.many_digits = param3;
}
function _M0DTPC16result6ResultGdRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGdRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGdRPC15error5ErrorE2Ok.prototype.$tag = 1;
function $i64_clz(a) {
  a = BigInt.asUintN(64, a);
  if (a === 0n) return 64;
  const hi = Number(a >> 32n);
  if (hi !== 0) {
    return Math.clz32(hi);
  }
  return 32 + Math.clz32(Number(a & 0xffffffffn));
}
function _M0TPC28internal7strconv12EiselProduct(param0, param1) {
  this.lo = param0;
  this.hi = param1;
}
function _M0TPC28internal7strconv7Decimal(param0, param1, param2, param3, param4, param5) {
  this.digits = param0;
  this.digits_num = param1;
  this.decimal_point = param2;
  this.negative = param3;
  this.truncated = param4;
  this.overflowed = param5;
}
function _M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE2Ok.prototype.$tag = 1;
function $f64_convert_i64_u(a) {
  return Number(a);
}
function _M0DTPC16option6OptionGdE4None() {}
_M0DTPC16option6OptionGdE4None.prototype.$tag = 0;
var _M0DTPC16option6OptionGdE4None__ = new _M0DTPC16option6OptionGdE4None();
function _M0DTPC16option6OptionGdE4Some(param0) {
  this._0 = param0;
}
_M0DTPC16option6OptionGdE4Some.prototype.$tag = 1;
function _M0TPC14json8Position(param0, param1) {
  this.line = param0;
  this.column = param1;
}
function _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGcRPC14json10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGcRPC14json10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGiRPC14json10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGiRPC14json10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGiRPC14json10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGiRPC14json10ParseErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGuRPC14json10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPC14json10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGuRPC14json10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPC14json10ParseErrorE2Ok.prototype.$tag = 1;
function _M0DTPC14json13DecodeContext4Root() {}
_M0DTPC14json13DecodeContext4Root.prototype.$tag = 0;
var _M0DTPC14json13DecodeContext4Root__ = new _M0DTPC14json13DecodeContext4Root();
function _M0DTPC14json13DecodeContext3Key(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC14json13DecodeContext3Key.prototype.$tag = 1;
function _M0DTPC14json13DecodeContext5Index(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC14json13DecodeContext5Index.prototype.$tag = 2;
function _M0DTPC16result6ResultGUisERPC14json15JsonDecodeErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGUisERPC14json15JsonDecodeErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGUisERPC14json15JsonDecodeErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGUisERPC14json15JsonDecodeErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGiRPC14json15JsonDecodeErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGiRPC14json15JsonDecodeErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGiRPC14json15JsonDecodeErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGiRPC14json15JsonDecodeErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGuRPC14json15JsonDecodeErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPC14json15JsonDecodeErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGuRPC14json15JsonDecodeErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPC14json15JsonDecodeErrorE2Ok.prototype.$tag = 1;
function $f64_convert_i64(a) {
  return Number(BigInt.asIntN(64, a));
}
function _M0TPC14json11LexedNumber(param0, param1) {
  this.repr = param0;
  this.value = param1;
}
function _M0TPC14json14JsonNumberScan(param0, param1, param2, param3, param4) {
  this.negative = param0;
  this.is_integer = param1;
  this.mantissa = param2;
  this.exponent = param3;
  this.many_digits = param4;
}
function _M0TPC14json12ParseContext(param0, param1, param2, param3, param4) {
  this.offset = param0;
  this.input = param1;
  this.end_offset = param2;
  this.reject_duplicate_keys = param3;
  this.preserve_number_repr = param4;
}
function _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok.prototype.$tag = 1;
function _M0TPB9ArrayViewGUsRPC14json4JsonEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0DTPC14json11ParserStack9Outermost() {}
_M0DTPC14json11ParserStack9Outermost.prototype.$tag = 0;
var _M0DTPC14json11ParserStack9Outermost__ = new _M0DTPC14json11ParserStack9Outermost();
function _M0DTPC14json11ParserStack11InsideArray(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC14json11ParserStack11InsideArray.prototype.$tag = 1;
function _M0DTPC14json11ParserStack12InsideObject(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTPC14json11ParserStack12InsideObject.prototype.$tag = 2;
function _M0TPB5ArrayGsE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRPC14json10WriteFrameE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTPC14json10WriteFrame5Array(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC14json10WriteFrame5Array.prototype.$tag = 0;
function _M0DTPC14json10WriteFrame6Object(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC14json10WriteFrame6Object.prototype.$tag = 1;
function _M0DTPC16result6ResultGsRPC14json15JsonDecodeErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGsRPC14json15JsonDecodeErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGsRPC14json15JsonDecodeErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGsRPC14json15JsonDecodeErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGRPB5ArrayGUisEERPC14json15JsonDecodeErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGUisEERPC14json15JsonDecodeErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPB5ArrayGUisEERPC14json15JsonDecodeErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGUisEERPC14json15JsonDecodeErrorE2Ok.prototype.$tag = 1;
var _M0MPC16bigint6BigInt9from__int = (x) => BigInt(x);
var _M0MPC16bigint6BigInt11compare__js = (x, y) => x < y ? -1 : x > y ? 1 : 0;
var _M0MPC16bigint6BigInt12op__add__ffi = (x, y) => x + y;
var _M0MPC16bigint6BigInt12op__mul__ffi = (x, y) => x * y;
var _M0MPC16bigint6BigInt12op__div__ffi = (x, y) => x / y;
var _M0MPC16bigint6BigInt12op__mod__ffi = (x, y) => x % y;
var _M0MPC16bigint6BigInt7to__int = (x) => Number(BigInt.asIntN(32, x));
function _M0TP25FZJJJ9cuesplice3Cue(param0, param1, param2, param3, param4) {
  this.start = param0;
  this.end = param1;
  this.text = param2;
  this.settings = param3;
  this.id = param4;
}
function _M0DTPB6ResultGURPB5ArrayGiERPB5ArrayGiEEsE3Err(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGURPB5ArrayGiERPB5ArrayGiEEsE3Err.prototype.$tag = 0;
function _M0DTPB6ResultGURPB5ArrayGiERPB5ArrayGiEEsE2Ok(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGURPB5ArrayGiERPB5ArrayGiEEsE2Ok.prototype.$tag = 1;
function _M0TPB5ArrayGRP25FZJJJ9cuesplice10ReviewFlagE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP25FZJJJ9cuesplice5Piece(param0, param1, param2, param3) {
  this.cue = param0;
  this.source = param1;
  this.clip = param2;
  this.flags = param3;
}
function _M0TPB5ArrayGRP25FZJJJ9cuesplice11RetimeEventE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP25FZJJJ9cuesplice11RetimeEvent(param0, param1, param2) {
  this.key = param0;
  this.is_cue = param1;
  this.index = param2;
}
function _M0TPB9ArrayViewGUiuEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB5ArrayGRP25FZJJJ9cuesplice5PieceE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP25FZJJJ9cuesplice4Plan(param0, param1) {
  this.pieces = param0;
  this.boundaries = param1;
}
function _M0TP25FZJJJ9cuesplice11PlanSummary(param0, param1, param2) {
  this.dropped = param0;
  this.repeated = param1;
  this.review = param2;
}
function _M0TPB5ArrayGRP25FZJJJ9cuesplice4ClipE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP25FZJJJ9cuesplice4Clip(param0, param1, param2) {
  this.start = param0;
  this.end = param1;
  this.rate = param2;
}
function _M0TPB5ArrayGRP25FZJJJ9cuesplice12ReadingIssueE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP25FZJJJ9cuesplice12ReadingIssue(param0, param1, param2, param3, param4, param5, param6) {
  this.index = param0;
  this.rate_x10 = param1;
  this.lines = param2;
  this.width = param3;
  this.fast = param4;
  this.crowded = param5;
  this.wide = param6;
}
var _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger = { method_0: _M0IPB13StringBuilderPB6Logger13write__string, method_1: _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE, method_2: _M0IPB13StringBuilderPB6Logger11write__view, method_3: _M0IPB13StringBuilderPB6Logger11write__char, method_4: _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE, method_5: _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE };
var _M0FPB18double__max__value = $i64_reinterpret_f64(9218868437227405311n);
var _M0FPB18double__min__value = $i64_reinterpret_f64(18442240474082181119n);
var _M0MPC16uint646UInt647mul__hiN4maskS411 = 4294967295n;
var _M0MPB4Iter4nextN6constrS456GUsRPC14json4JsonEE = 0;
var _M0MPB4Iter4nextN6constrS457GUsRPC14json4JsonEE = 0;
var _M0MPB4Iter4nextN6constrS472GcE = 0;
var _M0MPB4Iter4nextN6constrS473GcE = 0;
var _M0MPB4Iter4nextN6constrS480GiE = 0;
var _M0MPB4Iter4nextN6constrS481GiE = 0;
var _M0MPB4Iter4IterN6constrS490GUsRPC14json4JsonEE = 0;
var _M0MPB4Iter4IterN6constrS502GcE = 0;
var _M0MPB4Iter4IterN6constrS508GiE = 0;
var _M0FPC16double14not__a__number = $i64_reinterpret_f64(9221120237041090561n);
var _M0FPC16double8infinity = $i64_reinterpret_f64(9218868437227405312n);
var _M0FPC16double13neg__infinity = $i64_reinterpret_f64(18442240474082181120n);
var _M0FPC28internal7strconv15range__err__str = "value out of range";
var _M0FPC28internal7strconv16syntax__err__str = "invalid syntax";
var _M0FPC28internal7strconv17min__19digit__int = 1000000000000000000n;
var _M0FPC28internal7strconv27eisel__lemire__pow10__table = [18054884314459144840n, 1671618768450675795n, 11284302696536965525n, 1044761730281672372n, 14105378370671206906n, 5917638181279478369n, 17631722963339008632n, 16620419763454123769n, 11019826852086880395n, 10387762352158827356n, 13774783565108600494n, 8373016921771146291n, 17218479456385750618n, 1242899115359157055n, 10761549660241094136n, 5388497965526861063n, 13451937075301367670n, 6735622456908576329n, 16814921344126709587n, 17642900107990496220n, 10509325840079193492n, 8720969558280366185n, 13136657300098991865n, 10901211947850457732n, 16420821625123739831n, 18238200953240460069n, 10263013515702337394n, 18316404623416369399n, 12828766894627921743n, 13672133742415685941n, 16035958618284902179n, 12478481159592219522n, 10022474136428063862n, 5493207715531443249n, 12528092670535079827n, 16089881681269079869n, 15660115838168849784n, 15500666083158961933n, 9787572398855531115n, 9687916301974351208n, 12234465498569413894n, 7498209359040551106n, 15293081873211767368n, 149389661945913074n, 9558176170757354605n, 93368538716195671n, 11947720213446693256n, 4728396691822632493n, 14934650266808366570n, 5910495864778290617n, 9334156416755229106n, 8305745933913819539n, 11667695520944036383n, 1158810380537498616n, 14584619401180045478n, 15283571030954036982n, 18230774251475056848n, 9881091751837770420n, 11394233907171910530n, 6175682344898606512n, 14242792383964888162n, 16942974967978033949n, 17803490479956110203n, 11955346673117766628n, 11127181549972568877n, 5166248661484910190n, 13908976937465711096n, 11069496845283525642n, 17386221171832138870n, 13836871056604407053n, 10866388232395086794n, 4036358391950366504n, 13582985290493858492n, 14268820026792733938n, 16978731613117323115n, 17836025033490917422n, 10611707258198326947n, 8841672636718129437n, 13264634072747908684n, 6440404777470273892n, 16580792590934885855n, 8050505971837842365n, 10362995369334303659n, 11949095260039733334n, 12953744211667879574n, 10324683056622278764n, 16192180264584849468n, 3682481783923072647n, 10120112665365530917n, 11524923151806696212n, 12650140831706913647n, 571095884476206553n, 15812676039633642058n, 14548927910877421904n, 9882922524771026286n, 13704765962725776594n, 12353653155963782858n, 7907585416552444934n, 15442066444954728573n, 661109733835780360n, 9651291528096705358n, 2719036592861056677n, 12064114410120881697n, 12622167777931096654n, 15080143012651102122n, 1942651667131707105n, 9425089382906938826n, 5825843310384704845n, 11781361728633673532n, 16505676174835656864n, 14726702160792091916n, 2185351144835019464n, 18408377700990114895n, 2731688931043774330n, 11505236063118821809n, 8624834609543440812n, 14381545078898527261n, 15392729280356688919n, 17976931348623159077n, 5405853545163697437n, 11235582092889474423n, 5684501474941004850n, 14044477616111843029n, 2493940825248868159n, 17555597020139803786n, 7729112049988473103n, 10972248137587377366n, 9442381049670183593n, 13715310171984221708n, 2579604275232953683n, 17144137714980277135n, 3224505344041192104n, 10715086071862673209n, 8932844867666826921n, 13393857589828341511n, 15777742103010921555n, 16742321987285426889n, 15110491610336264040n, 10463951242053391806n, 2526528228819083169n, 13079939052566739757n, 12381532322878629770n, 16349923815708424697n, 1641857348316123500n, 10218702384817765435n, 12555375888766046947n, 12773377981022206794n, 11082533842530170780n, 15966722476277758493n, 4629795266307937667n, 9979201547673599058n, 5199465050656154994n, 12474001934591998822n, 15722703350174969551n, 15592502418239998528n, 10430007150863936130n, 9745314011399999080n, 6518754469289960081n, 12181642514249998850n, 8148443086612450102n, 15227053142812498563n, 962181821410786819n, 9516908214257811601n, 16742264702877599426n, 11896135267822264502n, 7092772823314835570n, 14870169084777830627n, 18089338065998320271n, 9293855677986144142n, 8999993282035256217n, 11617319597482680178n, 2026619565689294464n, 14521649496853350222n, 11756646493966393888n, 18152061871066687778n, 5472436080603216552n, 11345038669416679861n, 8031958568804398249n, 14181298336770849826n, 14651634229432885715n, 17726622920963562283n, 9091170749936331336n, 11079139325602226427n, 3376138709496513133n, 13848924157002783033n, 18055231442152805128n, 17311155196253478792n, 8733981247408842698n, 10819471997658424245n, 5458738279630526686n, 13524339997073030306n, 11435108867965546262n, 16905424996341287883n, 5070514048102157020n, 10565890622713304927n, 863228270850154185n, 13207363278391631158n, 14914093393844856443n, 16509204097989538948n, 9419244705451294746n, 10318252561243461842n, 15110399977761835024n, 12897815701554327303n, 9664627935347517973n, 16122269626942909129n, 7469098900757009562n, 10076418516839318205n, 16197401859041600736n, 12595523146049147757n, 6411694268519837208n, 15744403932561434696n, 12626303854077184414n, 9840252457850896685n, 7891439908798240259n, 12300315572313620856n, 14475985904425188227n, 15375394465392026070n, 18094982380531485284n, 9609621540870016294n, 6697677969404790399n, 12012026926087520367n, 17595469498610763806n, 15015033657609400459n, 17382650854836066854n, 9384396036005875287n, 8558313775058847832n, 11730495045007344109n, 6086206200396171886n, 14663118806259180136n, 12219443768922602761n, 18328898507823975170n, 15274304711153253452n, 11455561567389984481n, 14158126462898171311n, 14319451959237480602n, 3862600023340550427n, 17899314949046850752n, 14051622066030463842n, 11187071843154281720n, 8782263791269039901n, 13983839803942852150n, 10977829739086299876n, 17479799754928565188n, 4498915137003099037n, 10924874846830353242n, 12035193997481712706n, 13656093558537941553n, 5820620459997365075n, 17070116948172426941n, 11887461593424094248n, 10668823092607766838n, 9735506505103752857n, 13336028865759708548n, 2946011094524915263n, 16670036082199635685n, 3682513868156144079n, 10418772551374772303n, 4607414176811284001n, 13023465689218465379n, 1147581702586717097n, 16279332111523081723n, 15269535183515560084n, 10174582569701926077n, 7237616480483531100n, 12718228212127407596n, 13658706619031801779n, 15897785265159259495n, 17073383273789752224n, 9936115790724537184n, 17588393573759676996n, 12420144738405671481n, 3538747893490044629n, 15525180923007089351n, 9035120885289943691n, 9703238076879430844n, 12564479580947296663n, 12129047596099288555n, 15705599476184120828n, 15161309495124110694n, 15020313326802763131n, 9475818434452569184n, 4776009810824339053n, 11844773043065711480n, 5970012263530423816n, 14805966303832139350n, 7462515329413029771n, 9253728939895087094n, 52386062455755702n, 11567161174868858867n, 9288854614924470436n, 14458951468586073584n, 6999382250228200141n, 18073689335732591980n, 8749227812785250177n, 11296055834832869987n, 14691639419845557168n, 14120069793541087484n, 13752863256379558556n, 17650087241926359355n, 17191079070474448196n, 11031304526203974597n, 8438581409832836170n, 13789130657754968246n, 15159912780718433117n, 17236413322193710308n, 9726518939043265588n, 10772758326371068942n, 15302446373756816800n, 13465947907963836178n, 9904685930341245193n, 16832434884954795223n, 3157485376071780683n, 10520271803096747014n, 8890957387685944783n, 13150339753870933768n, 1890324697752655170n, 16437924692338667210n, 2362905872190818963n, 10273702932711667006n, 6088502188546649756n, 12842128665889583757n, 16833999772538088003n, 16052660832361979697n, 7207441660390446292n, 10032913020226237310n, 16033866083812498692n, 12541141275282796638n, 10818960567910847557n, 15676426594103495798n, 4300328673033783639n, 9797766621314684873n, 16522763475928278486n, 12247208276643356092n, 6818396289628184396n, 15309010345804195115n, 8522995362035230495n, 9568131466127621947n, 3021029092058325107n, 11960164332659527433n, 17611344420355070096n, 14950205415824409292n, 8179122470161673908n, 9343878384890255807n, 14335323580705822000n, 11679847981112819759n, 13307468457454889596n, 14599809976391024699n, 12022649553391224092n, 18249762470488780874n, 10416625923311642211n, 11406101544055488046n, 11122077220497164286n, 14257626930069360058n, 4679224488766679549n, 17822033662586700072n, 15072402647813125244n, 11138771039116687545n, 9420251654883203278n, 13923463798895859431n, 16387000587031392001n, 17404329748619824289n, 15872064715361852097n, 10877706092887390181n, 3002511419460075705n, 13597132616109237726n, 8364825292752482535n, 16996415770136547158n, 1232659579085827361n, 10622759856335341973n, 14605470292210805812n, 13278449820419177467n, 4421779809981343554n, 16598062275523971834n, 915538744049291538n, 10373788922202482396n, 5183897733458195115n, 12967236152753102995n, 6479872166822743894n, 16209045190941378744n, 3488154190101041964n, 10130653244338361715n, 2180096368813151227n, 12663316555422952143n, 16560178516298602746n, 15829145694278690179n, 16088537126945865529n, 9893216058924181362n, 7749492695127472003n, 12366520073655226703n, 463493832054564196n, 15458150092069033378n, 14414425345350368957n, 9661343807543145861n, 13620701859271368502n, 12076679759428932327n, 3190819268807046916n, 15095849699286165408n, 17823582141290972357n, 9434906062053853380n, 11139738838306857723n, 11793632577567316725n, 13924673547883572154n, 14742040721959145907n, 3570783879572301480n, 18427550902448932383n, 18298537904747540562n, 11517219314030582739n, 18354115218108294707n, 14396524142538228424n, 18330958004207980480n, 17995655178172785531n, 4466953431550423984n, 11247284486357990957n, 486002885505321038n, 14059105607947488696n, 5219189625309039202n, 17573882009934360870n, 6523987031636299002n, 10983676256208975543n, 17912549950054850588n, 13729595320261219429n, 17779001419141175331n, 17161994150326524287n, 8388693718644305452n, 10726246343954077679n, 12160462601793772764n, 13407807929942597099n, 10588892233814828051n, 16759759912428246374n, 8624429273841147159n, 10474849945267653984n, 778582277723329070n, 13093562431584567480n, 973227847154161338n, 16366953039480709350n, 1216534808942701673n, 10229345649675443343n, 14595392310871352257n, 12786682062094304179n, 13632554370161802418n, 15983352577617880224n, 12429006944274865118n, 9989595361011175140n, 7768129340171790699n, 12486994201263968925n, 9710161675214738374n, 15608742751579961156n, 16749388112445810871n, 9755464219737475723n, 1244995533423855986n, 12194330274671844653n, 15391302472061983695n, 15242912843339805817n, 5404070034795315907n, 9526820527087378635n, 14906758817815542202n, 11908525658859223294n, 14021762503842039848n, 14885657073574029118n, 8303831092947774002n, 9303535670983768199n, 578208414664970847n, 11629419588729710248n, 14557818573613377271n, 14536774485912137810n, 18197273217016721589n, 18170968107390172263n, 13523219484416126178n, 11356855067118857664n, 15369541205401160717n, 14196068833898572081n, 765182433041899281n, 17745086042373215101n, 5568164059729762005n, 11090678776483259438n, 5785945546544795205n, 13863348470604074297n, 16455803970035769814n, 17329185588255092872n, 6734696907262548556n, 10830740992659433045n, 4209185567039092847n, 13538426240824291306n, 9873167977226253963n, 16923032801030364133n, 3118087934678041646n, 10576895500643977583n, 4254647968387469981n, 13221119375804971979n, 706623942056949572n, 16526399219756214973n, 14718337982853350677n, 10328999512347634358n, 11504804248497038125n, 12911249390434542948n, 5157633273766521849n, 16139061738043178685n, 6447041592208152311n, 10086913586276986678n, 6335244004343789146n, 12608641982846233347n, 17142427042284512241n, 15760802478557791684n, 16816347784428252397n, 9850501549098619803n, 1286845328412881940n, 12313126936373274753n, 15443614715798266137n, 15391408670466593442n, 5469460339465668959n, 9619630419041620901n, 8030098730593431003n, 12024538023802026126n, 14649309431669176658n, 15030672529752532658n, 9088264752731695015n, 9394170331095332911n, 10291851488884697288n, 11742712913869166139n, 8253128342678483706n, 14678391142336457674n, 5704724409920716729n, 18347988927920572092n, 16354277549255671720n, 11467493079950357558n, 998051431430019017n, 14334366349937946947n, 10470936326142299579n, 17917957937422433684n, 8476984389250486570n, 11198723710889021052n, 14521487280136329914n, 13998404638611276315n, 18151859100170412392n, 17498005798264095394n, 18078137856785627587n, 10936253623915059621n, 15910522178918405146n, 13670317029893824527n, 6053094668365842720n, 17087896287367280659n, 2954682317029915496n, 10679935179604550411n, 17987577512639554849n, 13349918974505688014n, 17872785872372055657n, 16687398718132110018n, 13117610303610293764n, 10429624198832568761n, 12810192458183821506n, 13037030248540710952n, 2177682517447613171n, 16296287810675888690n, 2722103146809516464n, 10185179881672430431n, 6313000485183335694n, 12731474852090538039n, 3279564588051781713n, 15914343565113172548n, 17934513790346890853n, 9946464728195732843n, 1985699082112030975n, 12433080910244666053n, 16317181907922202431n, 15541351137805832567n, 6561419329620589327n, 9713344461128645354n, 11018416108653950185n, 12141680576410806693n, 4549648098962661924n, 15177100720513508366n, 10298746142130715309n, 9485687950320942729n, 1825030320404309164n, 11857109937901178411n, 6892973918932774359n, 14821387422376473014n, 4004531380238580045n, 9263367138985295633n, 16337890167931276240n, 11579208923731619542n, 6587304654631931588n, 14474011154664524427n, 17457502855144690293n, 18092513943330655534n, 17210192550503474962n, 11307821214581659709n, 6144684325637283947n, 14134776518227074636n, 12292541425473992838n, 17668470647783843295n, 15365676781842491048n, 11042794154864902059n, 16521077016292638761n, 13803492693581127574n, 16039660251938410547n, 17254365866976409468n, 10826203278068237376n, 10783978666860255917n, 15989749085647424168n, 13479973333575319897n, 6152128301777116498n, 16849966666969149871n, 12301846395648783526n, 10531229166855718669n, 14606183024921571560n, 13164036458569648337n, 4422670725869800738n, 16455045573212060421n, 10140024425764638826n, 10284403483257537763n, 8643358275316593218n, 12855504354071922204n, 6192511825718353619n, 16069380442589902755n, 7740639782147942024n, 10043362776618689222n, 2532056854628769813n, 12554203470773361527n, 12388443105140738074n, 15692754338466701909n, 10873867862998534689n, 9807971461541688693n, 9102010423587778132n, 12259964326927110866n, 15989199047912110569n, 15324955408658888583n, 10763126773035362404n, 9578097130411805364n, 13644483260788183358n, 11972621413014756705n, 17055604075985229198n, 14965776766268445882n, 7484447039699372786n, 9353610478917778676n, 9289465418239495895n, 11692013098647223345n, 11611831772799369869n, 14615016373309029182n, 679731660717048624n, 18268770466636286477n, 10073036612751086588n, 11417981541647679048n, 8601490892183123069n, 14272476927059598810n, 10751863615228903837n, 17840596158824498513n, 4216457482181353988n, 11150372599265311570n, 14164500972431816002n, 13937965749081639463n, 8482254178684994195n, 17422457186352049329n, 5991131704928854840n, 10889035741470030830n, 15273672361649004035n, 13611294676837538538n, 9868718415206479236n, 17014118346046923173n, 3112525982153323237n, 10633823966279326983n, 4251171748059520975n, 13292279957849158729n, 702278666647013314n, 16615349947311448411n, 5489534351736154547n, 10384593717069655257n, 1125115960621402640n, 12980742146337069071n, 6018080969204141204n, 16225927682921336339n, 2910915193077788601n, 10141204801825835211n, 17960223060169475539n, 12676506002282294014n, 17838592806784456520n, 15845632502852867518n, 13074868971625794843n, 9903520314283042199n, 3560107088838733872n, 12379400392853802748n, 18285191916330581053n, 15474250491067253436n, 4409745821703674700n, 9671406556917033397n, 11979463175419572495n, 12089258196146291747n, 1139270913992301907n, 15111572745182864683n, 15259146697772541096n, 9444732965739290427n, 7231123676894144233n, 11805916207174113034n, 4427218577690292387n, 14757395258967641292n, 14757395258967641292n, 9223372036854775808n, 0n, 11529215046068469760n, 0n, 14411518807585587200n, 0n, 18014398509481984000n, 0n, 11258999068426240000n, 0n, 14073748835532800000n, 0n, 17592186044416000000n, 0n, 10995116277760000000n, 0n, 13743895347200000000n, 0n, 17179869184000000000n, 0n, 10737418240000000000n, 0n, 13421772800000000000n, 0n, 16777216000000000000n, 0n, 10485760000000000000n, 0n, 13107200000000000000n, 0n, 16384000000000000000n, 0n, 10240000000000000000n, 0n, 12800000000000000000n, 0n, 16000000000000000000n, 0n, 10000000000000000000n, 0n, 12500000000000000000n, 0n, 15625000000000000000n, 0n, 9765625000000000000n, 0n, 12207031250000000000n, 0n, 15258789062500000000n, 0n, 9536743164062500000n, 0n, 11920928955078125000n, 0n, 14901161193847656250n, 0n, 9313225746154785156n, 4611686018427387904n, 11641532182693481445n, 5764607523034234880n, 14551915228366851806n, 11817445422220181504n, 18189894035458564758n, 5548434740920451072n, 11368683772161602973n, 17302829768357445632n, 14210854715202003717n, 7793479155164643328n, 17763568394002504646n, 14353534962383192064n, 11102230246251565404n, 4359273333062107136n, 13877787807814456755n, 5449091666327633920n, 17347234759768070944n, 2199678564482154496n, 10842021724855044340n, 1374799102801346560n, 13552527156068805425n, 1718498878501683200n, 16940658945086006781n, 6759809616554491904n, 10587911840678754238n, 6530724019560251392n, 13234889800848442797n, 17386777061305090048n, 16543612251060553497n, 7898413271349198848n, 10339757656912845935n, 16465723340661719040n, 12924697071141057419n, 15970468157399760896n, 16155871338926321774n, 15351399178322313216n, 10097419586828951109n, 4982938468024057856n, 12621774483536188886n, 10840359103457460224n, 15777218104420236108n, 4327076842467049472n, 9860761315262647567n, 11927795063396681728n, 12325951644078309459n, 10298057810818464256n, 15407439555097886824n, 8260886245095692416n, 9629649721936179265n, 5163053903184807760n, 12037062152420224081n, 11065503397408397604n, 15046327690525280101n, 18443565265187884909n, 9403954806578300063n, 13833071299956122020n, 11754943508222875079n, 12679653106517764621n, 14693679385278593849n, 11237880364719817872n, 18367099231598242312n, 212292400617608628n, 11479437019748901445n, 132682750386005392n, 14349296274686126806n, 4777539456409894645n, 17936620343357658507n, 15195296357367144114n, 11210387714598536567n, 7191217214140771119n, 14012984643248170709n, 4377335499248575995n, 17516230804060213386n, 10083355392488107898n, 10947644252537633366n, 10913783138732455340n, 13684555315672041708n, 4418856886560793367n, 17105694144590052135n, 5523571108200991709n, 10691058840368782584n, 10369760970266701674n, 13363823550460978230n, 12962201212833377092n, 16704779438076222788n, 6979379479186945558n, 10440487148797639242n, 13585484211346616781n, 13050608935997049053n, 7758483227328495169n, 16313261169996311316n, 14309790052588006865n, 10195788231247694572n, 18166990819722280098n, 12744735289059618216n, 4261994450943298507n, 15930919111324522770n, 5327493063679123134n, 9956824444577826731n, 7941369183226839863n, 12446030555722283414n, 5315025460606161924n, 15557538194652854267n, 15867153862612478214n, 9723461371658033917n, 7611128154919104931n, 12154326714572542396n, 14125596212076269068n, 15192908393215677995n, 17656995265095336336n, 9495567745759798747n, 8729779031470891258n, 11869459682199748434n, 6300537770911226168n, 14836824602749685542n, 17099044250493808518n, 9273015376718553464n, 6075216638131242420n, 11591269220898191830n, 7594020797664053025n, 14489086526122739788n, 269153960225290473n, 18111358157653424735n, 336442450281613091n, 11319598848533390459n, 7127805559067090038n, 14149498560666738074n, 4298070930406474644n, 17686873200833422592n, 14595960699862869113n, 11054295750520889120n, 9122475437414293195n, 13817869688151111400n, 11403094296767866494n, 17272337110188889250n, 14253867870959833118n, 10795210693868055781n, 13520353437777283602n, 13494013367335069727n, 3065383741939440791n, 16867516709168837158n, 17666787732706464701n, 10542197943230523224n, 6430056314514152534n, 13177747429038154030n, 8037570393142690668n, 16472184286297692538n, 823590954573587527n, 10295115178936057836n, 5126430365035880108n, 12868893973670072295n, 6408037956294850135n, 16086117467087590369n, 3398361426941174765n, 10053823416929743980n, 13653190937906703988n, 12567279271162179975n, 17066488672383379985n, 15709099088952724969n, 16721424822051837077n, 9818186930595453106n, 3533361486141316317n, 12272733663244316382n, 13640073894531421205n, 15340917079055395478n, 7826720331309500698n, 9588073174409622174n, 280014188641050032n, 11985091468012027717n, 9573389772656088348n, 14981364335015034646n, 16578423234247498339n, 9363352709384396654n, 5749828502977298558n, 11704190886730495817n, 16410657665576399005n, 14630238608413119772n, 6678264026688335045n, 18287798260516399715n, 8347830033360418806n, 11429873912822749822n, 2911550761636567802n, 14287342391028437277n, 12862810488900485560n, 17859177988785546597n, 2243455055843443238n, 11161986242990966623n, 3708002419115845976n, 13952482803738708279n, 23317005467419566n, 17440603504673385348n, 13864204312116438170n, 10900377190420865842n, 17888499731927549664n, 13625471488026082303n, 13137252628054661272n, 17031839360032602879n, 11809879766640938686n, 10644899600020376799n, 14298703881791668535n, 13306124500025470999n, 13261693833812197764n, 16632655625031838749n, 11965431273837859301n, 10395409765644899218n, 9784237555362356015n, 12994262207056124023n, 3006924907348169211n, 16242827758820155028n, 17593714189467375226n, 10151767349262596893n, 1772699331562333708n, 12689709186578246116n, 6827560182880305039n, 15862136483222807645n, 8534450228600381299n, 9913835302014254778n, 7639874402088932264n, 12392294127517818473n, 326470965756389522n, 15490367659397273091n, 5019774725622874806n, 9681479787123295682n, 831516194300602802n, 12101849733904119602n, 10262767279730529310n, 15127312167380149503n, 3605087062808385830n, 9454570104612593439n, 9170708441896323000n, 11818212630765741799n, 6851699533943015846n, 14772765788457177249n, 3952938399001381903n, 9232978617785735780n, 13999801545444333449n, 11541223272232169725n, 17499751931805416812n, 14426529090290212157n, 8039631859474607303n, 18033161362862765196n, 14661225842770647033n, 11270725851789228247n, 18386638188586430203n, 14088407314736535309n, 18371611717305649850n, 17610509143420669137n, 9129456591349898601n, 11006568214637918210n, 17235125415662156385n, 13758210268297397763n, 12320534732722919674n, 17197762835371747204n, 10788982397476261688n, 10748601772107342002n, 15966486035277439363n, 13435752215134177503n, 10734735507242023396n, 16794690268917721879n, 8806733365625141341n, 10496681418073576174n, 12421737381156795194n, 13120851772591970218n, 6303799689591218185n, 16401064715739962772n, 17103121648843798539n, 10250665447337476733n, 1466078993672598279n, 12813331809171845916n, 6444284760518135752n, 16016664761464807395n, 8055355950647669691n, 10010415475915504622n, 2728754459941099604n, 12513019344894380777n, 12634315111781150314n, 15641274181117975972n, 1957835834444274180n, 9775796363198734982n, 10447019433382447170n, 12219745453998418728n, 3835402254873283155n, 15274681817498023410n, 4794252818591603944n, 9546676135936264631n, 7608094030047140369n, 11933345169920330789n, 4898431519131537557n, 14916681462400413486n, 10734725417341809851n, 9322925914000258429n, 2097517367411243253n, 11653657392500323036n, 7233582727691441970n, 14567071740625403795n, 9041978409614302462n, 18208839675781754744n, 6690786993590490174n, 11380524797363596715n, 4181741870994056359n, 14225655996704495894n, 615491320315182544n, 17782069995880619867n, 9992736187248753989n, 11113793747425387417n, 3939617107816777291n, 13892242184281734271n, 9536207403198359517n, 17365302730352167839n, 7308573235570561493n, 10853314206470104899n, 11485387299872682789n, 13566642758087631124n, 9745048106413465582n, 16958303447609538905n, 12181310133016831978n, 10598939654755961816n, 695789805494438130n, 13248674568444952270n, 869737256868047663n, 16560843210556190337n, 10310543607939835386n, 10350527006597618960n, 17973304801030866876n, 12938158758247023701n, 4019886927579031980n, 16172698447808779626n, 9636544677901177879n, 10107936529880487266n, 10634526442115624078n, 12634920662350609083n, 4069786015789754290n, 15793650827938261354n, 475546501309804958n, 9871031767461413346n, 4908902581746016003n, 12338789709326766682n, 15359500264037295811n, 15423487136658458353n, 9976003293191843956n, 9639679460411536470n, 17764217104313372233n, 12049599325514420588n, 12981899343536939483n, 15061999156893025735n, 16227374179421174354n, 9413749473058141084n, 17059637889779315827n, 11767186841322676356n, 2877803288514593168n, 14708983551653345445n, 3597254110643241460n, 18386229439566681806n, 9108253656731439729n, 11491393399729176129n, 1080972517029761926n, 14364241749661470161n, 5962901664714590312n, 17955302187076837701n, 12065313099320625794n, 11222063866923023563n, 9846663696289085073n, 14027579833653779454n, 7696643601933968437n, 17534474792067224318n, 397432465562684739n, 10959046745042015198n, 14083453346258841674n, 13698808431302518998n, 8380944645968776284n, 17123510539128148748n, 1252808770606194547n, 10702194086955092967n, 10006377518483647400n, 13377742608693866209n, 7896285879677171346n, 16722178260867332761n, 14482043368023852087n, 10451361413042082976n, 2133748077373825698n, 13064201766302603720n, 2667185096717282123n, 16330252207878254650n, 3333981370896602653n, 10206407629923909156n, 6695424375237764562n, 12758009537404886445n, 8369280469047205703n, 15947511921756108056n, 15073286604736395033n, 9967194951097567535n, 9420804127960246895n, 12458993688871959419n, 7164319141522920715n, 15573742111089949274n, 4343712908476262990n, 9733588819431218296n, 7326506586225052273n, 12166986024289022870n, 9158133232781315341n, 15208732530361278588n, 2224294504121868368n, 9505457831475799117n, 10613556101930943538n, 11881822289344748896n, 17878631145841067327n, 14852277861680936121n, 3901544858591782542n, 9282673663550585075n, 13967680582688333849n, 11603342079438231344n, 12847914709933029407n, 14504177599297789180n, 16059893387416286759n, 18130221999122236476n, 1628122660560806833n, 11331388749451397797n, 10240948699705280078n, 14164235936814247246n, 17412871893058988002n, 17705294921017809058n, 12542717829468959195n, 11065809325636130661n, 12450884661845487401n, 13832261657045163327n, 1728547772024695539n, 17290327071306454158n, 15995742770313033136n, 10806454419566533849n, 5385653213018257806n, 13508068024458167311n, 11343752534700210161n, 16885085030572709139n, 9568004649947874797n, 10553178144107943212n, 3674159897003727796n, 13191472680134929015n, 4592699871254659745n, 16489340850168661269n, 1129188820640936778n, 10305838031355413293n, 3011586022114279438n, 12882297539194266616n, 8376168546070237202n, 16102871923992833270n, 10470210682587796502n, 10064294952495520794n, 1932195658189984910n, 12580368690619400992n, 11638616609592256945n, 15725460863274251240n, 14548270761990321182n, 9828413039546407025n, 9092669226243950738n, 12285516299433008781n, 15977522551232326327n, 15356895374291260977n, 6136845133758244197n, 9598059608932038110n, 15364743254667372383n, 11997574511165047638n, 9982557031479439671n, 14996968138956309548n, 3254824252494523781n, 9373105086847693467n, 11257637194663853171n, 11716381358559616834n, 9460360474902428559n, 14645476698199521043n, 2602078556773259891n, 18306845872749401303n, 17087656251248738576n, 11441778670468375814n, 17597314184671543466n, 14302223338085469768n, 12773270693984653525n, 17877779172606837210n, 15966588367480816906n, 11173611982879273256n, 14590803748102898470n, 13967014978599091570n, 18238504685128623088n, 17458768723248864463n, 13574758819556003052n, 10911730452030540289n, 15401753289863583763n, 13639663065038175362n, 5417133557047315992n, 17049578831297719202n, 15994788983163920798n, 10655986769561074501n, 14608429132904838403n, 13319983461951343127n, 4425478360848884291n, 16649979327439178909n, 920161932633717460n, 10406237079649486818n, 2880944217109767365n, 13007796349561858522n, 12824552308241985014n, 16259745436952323153n, 6807318348447705459n, 10162340898095201970n, 15783789013848285672n, 12702926122619002463n, 10506364230455581282n, 15878657653273753079n, 8521269269642088699n, 9924161033296095674n, 12243322321167387293n, 12405201291620119593n, 6080780864604458308n, 15506501614525149491n, 12212662099182960789n, 9691563509078218432n, 5327070802775656541n, 12114454386347773040n, 6658838503469570676n, 15143067982934716300n, 8323548129336963345n, 9464417489334197687n, 14425589617690377899n, 11830521861667747109n, 13420301003685584469n, 14788152327084683887n, 2940318199324816875n, 9242595204427927429n, 8755227902219092403n, 11553244005534909286n, 15555720896201253407n, 14441555006918636608n, 10221279083396790951n, 18051943758648295760n, 12776598854245988689n, 11282464849155184850n, 7985374283903742931n, 14103081061443981063n, 758345818024902856n, 17628851326804976328n, 14782990327813292282n, 11018032079253110205n, 9239368954883307676n, 13772540099066387756n, 16160897212031522499n, 17215675123832984696n, 1754377441329851508n, 10759796952395615435n, 1096485900831157192n, 13449746190494519293n, 15205665431321110202n, 16812182738118149117n, 5172023733869224041n, 10507614211323843198n, 5538357842881958977n, 13134517764154803997n, 16146319340457224530n, 16418147205193504997n, 6347841120289366950n, 10261342003245940623n, 6273243709394548296n, 12826677504057425779n, 3229868618315797466n, 16033346880071782223n, 17872393828176910545n, 10020841800044863889n, 18087775170251650946n, 12526052250056079862n, 8774660907532399971n, 15657565312570099828n, 1744954097560724156n, 9785978320356312392n, 10313968347830228405n, 12232472900445390490n, 12892460434787785506n, 15290591125556738113n, 6892203506629956075n, 9556619453472961320n, 15836842237712192307n, 11945774316841201651n, 1349308723430688768n, 14932217896051502063n, 15521693959570524672n, 9332636185032188789n, 16618587752372659776n, 11665795231290235987n, 6938176635183661008n, 14582244039112794984n, 4061034775552188356n, 18227805048890993730n, 5076293469440235445n, 11392378155556871081n, 7784369436827535057n, 14240472694446088851n, 14342147814461806725n, 17800590868057611064n, 13315998749649870503n, 11125369292536006915n, 8322499218531169064n, 13906711615670008644n, 5791438004736573426n, 17383389519587510805n, 7239297505920716783n, 10864618449742194253n, 6830403950414141941n, 13580773062177742816n, 13149690956445065330n, 16975966327722178520n, 16437113695556331663n, 10609978954826361575n, 10273196059722707289n, 13262473693532951969n, 8229809056225996208n, 16578092116916189961n, 14898947338709883164n, 10361307573072618726n, 2394313059052595121n, 12951634466340773407n, 12216263360670519709n, 16189543082925966759n, 10658643182410761733n, 10118464426828729224n, 13579181016647807939n, 12648080533535911530n, 16973976270809759924n, 15810100666919889413n, 11994098301657424097n, 9881312916824930883n, 9802154447749584012n, 12351641146031163604n, 7641007041259592112n, 15439551432538954505n, 9551258801574490140n, 9649719645336846565n, 17498751797052526097n, 12062149556671058207n, 8038381691033493909n, 15077686945838822759n, 5436291095364479483n];
var _M0FPC28internal7strconv12double__info = new _M0TPC28internal7strconv9FloatInfo(52, 11, -1023);
var _M0FPC28internal7strconv25min__exponent__fast__path = 18446744073709551594n;
var _M0FPC28internal7strconv25max__exponent__fast__path = 22n;
var _M0FPC28internal7strconv36max__exponent__disguised__fast__path = 37n;
var _M0FPC28internal7strconv25max__mantissa__fast__path = 9007199254740992n;
var _M0FPC28internal7strconv6powtab = [1, 3, 6, 9, 13, 16, 19, 23, 26, 29, 33, 36, 39, 43, 46, 49, 53, 56, 59];
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1977 = { _0: 0, _1: "" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1978 = { _0: 1, _1: "5" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1979 = { _0: 1, _1: "25" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1980 = { _0: 1, _1: "125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1981 = { _0: 2, _1: "625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1982 = { _0: 2, _1: "3125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1983 = { _0: 2, _1: "15625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1984 = { _0: 3, _1: "78125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1985 = { _0: 3, _1: "390625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1986 = { _0: 3, _1: "1953125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1987 = { _0: 4, _1: "9765625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1988 = { _0: 4, _1: "48828125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1989 = { _0: 4, _1: "244140625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1990 = { _0: 4, _1: "1220703125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1991 = { _0: 5, _1: "6103515625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1992 = { _0: 5, _1: "30517578125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1993 = { _0: 5, _1: "152587890625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1994 = { _0: 6, _1: "762939453125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1995 = { _0: 6, _1: "3814697265625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1996 = { _0: 6, _1: "19073486328125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1997 = { _0: 7, _1: "95367431640625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1998 = { _0: 7, _1: "476837158203125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1999 = { _0: 7, _1: "2384185791015625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2000 = { _0: 7, _1: "11920928955078125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2001 = { _0: 8, _1: "59604644775390625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2002 = { _0: 8, _1: "298023223876953125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2003 = { _0: 8, _1: "1490116119384765625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2004 = { _0: 9, _1: "7450580596923828125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2005 = { _0: 9, _1: "37252902984619140625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2006 = { _0: 9, _1: "186264514923095703125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2007 = { _0: 10, _1: "931322574615478515625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2008 = { _0: 10, _1: "4656612873077392578125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2009 = { _0: 10, _1: "23283064365386962890625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2010 = { _0: 10, _1: "116415321826934814453125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2011 = { _0: 11, _1: "582076609134674072265625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2012 = { _0: 11, _1: "2910383045673370361328125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2013 = { _0: 11, _1: "14551915228366851806640625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2014 = { _0: 12, _1: "72759576141834259033203125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2015 = { _0: 12, _1: "363797880709171295166015625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2016 = { _0: 12, _1: "1818989403545856475830078125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2017 = { _0: 13, _1: "9094947017729282379150390625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2018 = { _0: 13, _1: "45474735088646411895751953125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2019 = { _0: 13, _1: "227373675443232059478759765625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2020 = { _0: 13, _1: "1136868377216160297393798828125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2021 = { _0: 14, _1: "5684341886080801486968994140625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2022 = { _0: 14, _1: "28421709430404007434844970703125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2023 = { _0: 14, _1: "142108547152020037174224853515625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2024 = { _0: 15, _1: "710542735760100185871124267578125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2025 = { _0: 15, _1: "3552713678800500929355621337890625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2026 = { _0: 15, _1: "17763568394002504646778106689453125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2027 = { _0: 16, _1: "88817841970012523233890533447265625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2028 = { _0: 16, _1: "444089209850062616169452667236328125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2029 = { _0: 16, _1: "2220446049250313080847263336181640625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2030 = { _0: 16, _1: "11102230246251565404236316680908203125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2031 = { _0: 17, _1: "55511151231257827021181583404541015625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2032 = { _0: 17, _1: "277555756156289135105907917022705078125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2033 = { _0: 17, _1: "1387778780781445675529539585113525390625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2034 = { _0: 18, _1: "6938893903907228377647697925567626953125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2035 = { _0: 18, _1: "34694469519536141888238489627838134765625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2036 = { _0: 18, _1: "173472347597680709441192448139190673828125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2037 = { _0: 19, _1: "867361737988403547205962240695953369140625" };
var _M0FPC28internal7strconv19left__shift__cheats = [_M0FPC28internal7strconv19left__shift__cheatsN5tupleS1977, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1978, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1979, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1980, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1981, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1982, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1983, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1984, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1985, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1986, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1987, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1988, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1989, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1990, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1991, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1992, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1993, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1994, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1995, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1996, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1997, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1998, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1999, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2000, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2001, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2002, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2003, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2004, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2005, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2006, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2007, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2008, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2009, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2010, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2011, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2012, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2013, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2014, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2015, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2016, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2017, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2018, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2019, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2020, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2021, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2022, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2023, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2024, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2025, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2026, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2027, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2028, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2029, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2030, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2031, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2032, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2033, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2034, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2035, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2036, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2037];
var _M0FPC28internal7strconv10int__pow10 = [1n, 10n, 100n, 1000n, 10000n, 100000n, 1000000n, 10000000n, 100000000n, 1000000000n, 10000000000n, 100000000000n, 1000000000000n, 10000000000000n, 100000000000000n, 1000000000000000n];
var _M0FPC28internal7strconv5table = [1, 10, 100, 1000, 10000, 100000, 1000000, 10000000, 100000000, 1000000000, 10000000000, 100000000000, 1e+12, 1e+13, 1e+14, 1e+15, 1e+16, 1e+17, 1e+18, 1e+19, 1e+20, 1e+21, 1e+22, 0, 0, 0, 0, 0, 0, 0, 0, 0];
var _M0FPC28internal7strconv12checked__mulN6constrS2203 = 0n;
var _M0FPC14json4null = _M0DTPC14json4Json4Null__;
var _M0FPC14json17int__pow10__table = [1n, 10n, 100n, 1000n, 10000n, 100000n, 1000000n, 10000000n, 100000000n, 1000000000n, 10000000000n, 100000000000n, 1000000000000n, 10000000000000n, 100000000000000n, 1000000000000000n];
var _M0FPC14json12pow10__table = [1, 10, 100, 1000, 10000, 100000, 1000000, 10000000, 100000000, 1000000000, 10000000000, 100000000000, 1e+12, 1e+13, 1e+14, 1e+15, 1e+16, 1e+17, 1e+18, 1e+19, 1e+20, 1e+21, 1e+22, 0, 0, 0, 0, 0, 0, 0, 0, 0];
var _M0FPC14json12checked__mulN6constrS2525 = 0n;
var _M0MP25FZJJJ9cuesplice13CaptionFormat5parseN6constrS3498 = new _M0DTPB6ResultGRP25FZJJJ9cuesplice13CaptionFormatsE2Ok(0);
var _M0MP25FZJJJ9cuesplice13CaptionFormat5parseN6constrS3499 = new _M0DTPB6ResultGRP25FZJJJ9cuesplice13CaptionFormatsE2Ok(1);
var _M0MP25FZJJJ9cuesplice13CaptionFormat5parseN6constrS3500 = new _M0DTPB6ResultGRP25FZJJJ9cuesplice13CaptionFormatsE3Err("导出格式须为 srt 或 vtt");
var _M0MPC16string6String4trimN6recordS1094 = new _M0TPC16string10StringView("\t\n\r ", 0, 4);
var _M0MPC16string10StringView4findN6constrS724 = 0;
var _M0FP25FZJJJ9cuesplice14caption__clockN3badS3123 = new _M0DTPB6ResultGisE3Err("时间码格式错误或超出 00:00:00.000 至 99:59:59.999 范围");
var _M0FP25FZJJJ9cuesplice14caption__clockN6recordS3124 = new _M0TPC16string10StringView(":", 0, 1);
var _M0FP25FZJJJ9cuesplice14caption__clockN6constrS3125 = 46;
var _M0FPB4seed = _M0FPB12random__seed();
var _M0MPC16string10StringView4trimN6recordS1053 = new _M0TPC16string10StringView("\t\n\r ", 0, 4);
var _M0FP25FZJJJ9cuesplice12vtt__percentN6recordS3832 = new _M0TPC16string10StringView("%", 0, 1);
var _M0FP25FZJJJ9cuesplice12vtt__percentN6recordS3833 = new _M0TPC16string10StringView(".", 0, 1);
var _M0FP25FZJJJ9cuesplice12vtt__settingN6recordS3848 = new _M0TPC16string10StringView(",", 0, 1);
var _M0FP25FZJJJ9cuesplice12vtt__settingN6recordS3849 = new _M0TPC16string10StringView("line", 0, 4);
var _M0FP25FZJJJ9cuesplice12vtt__settingN6recordS3850 = new _M0TPC16string10StringView("position", 0, 8);
var _M0FP25FZJJJ9cuesplice12vtt__settingN6recordS3851 = new _M0TPC16string10StringView("-", 0, 1);
var _M0FP25FZJJJ9cuesplice12vtt__settingN6recordS3852 = new _M0TPC16string10StringView("auto", 0, 4);
var _M0FP25FZJJJ9cuesplice13vtt__settingsN6recordS3959 = new _M0TPC16string10StringView("\t", 0, 1);
var _M0FP25FZJJJ9cuesplice13vtt__settingsN6recordS3960 = new _M0TPC16string10StringView(" ", 0, 1);
var _M0FP25FZJJJ9cuesplice13vtt__settingsN6recordS3961 = new _M0TPC16string10StringView(" ", 0, 1);
var _M0FP25FZJJJ9cuesplice13vtt__settingsN6recordS3962 = new _M0TPC16string10StringView(":", 0, 1);
var _M0FP25FZJJJ9cuesplice13vtt__settingsN6recordS3963 = new _M0TPC16string10StringView("region", 0, 6);
var _M0FP25FZJJJ9cuesplice13vtt__settingsN6constrS3964 = new _M0DTPB6ResultGssE3Err("暂不支持 WebVTT 区域定位 REGION");
var _M0FP25FZJJJ9cuesplice13vtt__settingsN6constrS3965 = new _M0DTPB6ResultGssE3Err("WebVTT 定位参数重复");
var _M0FP25FZJJJ9cuesplice13vtt__settingsN6constrS3966 = new _M0DTPB6ResultGssE3Err("WebVTT 定位参数无效，仅支持 align、vertical、line、position、size");
var _M0FP25FZJJJ9cuesplice13vtt__settingsN6constrS3967 = new _M0DTPB6ResultGssE3Err("WebVTT 定位参数缺少冒号");
var _M0MPC16string10StringView11trim__startN6recordS1070 = new _M0TPC16string10StringView("\t\n\r ", 0, 4);
var _M0MPC16string10StringView9trim__endN6recordS1087 = new _M0TPC16string10StringView("\t\n\r ", 0, 4);
var _M0FP25FZJJJ9cuesplice15caption__timingN6recordS3980 = new _M0TPC16string10StringView("-->", 0, 3);
var _M0FP25FZJJJ9cuesplice15caption__timingN6constrS3981 = new _M0DTPB6ResultGUiisEsE3Err("--> 两侧需要空格或制表符");
var _M0FP25FZJJJ9cuesplice15caption__timingN6constrS3982 = new _M0DTPB6ResultGUiisEsE3Err("无法保留 SRT 时间码后的附加参数");
var _M0FP25FZJJJ9cuesplice15caption__timingN6constrS3983 = new _M0DTPB6ResultGUiisEsE3Err("结束时间必须晚于开始时间");
var _M0FP25FZJJJ9cuesplice15caption__timingN6constrS3984 = new _M0DTPB6ResultGUiisEsE3Err("缺少时间分隔符 -->");
var _M0FP25FZJJJ9cuesplice25is__vtt__metadata__headerN6recordS4023 = new _M0TPC16string10StringView("-->", 0, 3);
var _M0FP25FZJJJ9cuesplice25is__vtt__metadata__headerN6recordS4024 = new _M0TPC16string10StringView(":", 0, 1);
var _M0FP25FZJJJ9cuesplice25is__vtt__metadata__headerN6recordS4025 = new _M0TPC16string10StringView("x-timestamp-map", 0, 15);
var _M0FP25FZJJJ9cuesplice26caption__markup__supportedN6recordS3197 = new _M0TPC16string10StringView("{\\", 0, 2);
var _M0FP25FZJJJ9cuesplice26caption__markup__supportedN6recordS3198 = new _M0TPC16string10StringView("<", 0, 1);
var _M0FP25FZJJJ9cuesplice26caption__markup__supportedN6recordS3199 = new _M0TPC16string10StringView(">", 0, 1);
var _M0FP25FZJJJ9cuesplice26caption__markup__supportedN6recordS3200 = new _M0TPC16string10StringView(" ", 0, 1);
var _M0FP25FZJJJ9cuesplice26caption__markup__supportedN6recordS3201 = new _M0TPC16string10StringView("\t", 0, 1);
var _M0FP25FZJJJ9cuesplice26caption__markup__supportedN6recordS3202 = new _M0TPC16string10StringView(":", 0, 1);
var _M0FP25FZJJJ9cuesplice15parse__captionsN6constrS4043 = new _M0DTPB6ResultGRPB5ArrayGRP25FZJJJ9cuesplice3CueEsE3Err("原字幕过大，请拆分为 5 MB 内的文件");
var _M0FP25FZJJJ9cuesplice15parse__captionsN6constrS4044 = new _M0DTPB6ResultGRPB5ArrayGRP25FZJJJ9cuesplice3CueEsE3Err("字幕含空字符，请检查文件编码");
var _M0FP25FZJJJ9cuesplice15parse__captionsN6recordS4045 = new _M0TPC16string10StringView("\r\n", 0, 2);
var _M0FP25FZJJJ9cuesplice15parse__captionsN6recordS4046 = new _M0TPC16string10StringView("\n", 0, 1);
var _M0FP25FZJJJ9cuesplice15parse__captionsN6recordS4047 = new _M0TPC16string10StringView("\r", 0, 1);
var _M0FP25FZJJJ9cuesplice15parse__captionsN6recordS4048 = new _M0TPC16string10StringView("\n", 0, 1);
var _M0FP25FZJJJ9cuesplice15parse__captionsN6recordS4049 = new _M0TPC16string10StringView("﻿", 0, 1);
var _M0FP25FZJJJ9cuesplice15parse__captionsN6recordS4050 = new _M0TPC16string10StringView("\n", 0, 1);
var _M0FP25FZJJJ9cuesplice15parse__captionsN6recordS4051 = new _M0TPC16string10StringView("WEBVTT", 0, 6);
var _M0FP25FZJJJ9cuesplice15parse__captionsN6recordS4052 = new _M0TPC16string10StringView("WEBVTT ", 0, 7);
var _M0FP25FZJJJ9cuesplice15parse__captionsN6recordS4053 = new _M0TPC16string10StringView("WEBVTT\t", 0, 7);
var _M0FP25FZJJJ9cuesplice15parse__captionsN6recordS4054 = new _M0TPC16string10StringView("-->", 0, 3);
var _M0FP25FZJJJ9cuesplice15parse__captionsN6recordS4055 = new _M0TPC16string10StringView("NOTE", 0, 4);
var _M0FP25FZJJJ9cuesplice15parse__captionsN6recordS4056 = new _M0TPC16string10StringView("NOTE ", 0, 5);
var _M0FP25FZJJJ9cuesplice15parse__captionsN6recordS4057 = new _M0TPC16string10StringView("NOTE\t", 0, 5);
var _M0FP25FZJJJ9cuesplice15parse__captionsN6recordS4058 = new _M0TPC16string10StringView("-->", 0, 3);
var _M0FP25FZJJJ9cuesplice15parse__captionsN6recordS4059 = new _M0TPC16string10StringView("-->", 0, 3);
var _M0FP25FZJJJ9cuesplice15parse__captionsN6recordS4060 = new _M0TPC16string10StringView("STYLE", 0, 5);
var _M0FP25FZJJJ9cuesplice15parse__captionsN6recordS4061 = new _M0TPC16string10StringView("REGION", 0, 6);
var _M0FP25FZJJJ9cuesplice15parse__captionsN6recordS4062 = new _M0TPC16string10StringView("X-TIMESTAMP-MAP", 0, 15);
var _M0FP25FZJJJ9cuesplice15parse__captionsN6recordS4063 = new _M0TPC16string10StringView("-->", 0, 3);
var _M0FP25FZJJJ9cuesplice15parse__captionsN6constrS4064 = new _M0DTPB6ResultGRPB5ArrayGRP25FZJJJ9cuesplice3CueEsE3Err("字幕数量超出 50000 条限制");
var _M0FP25FZJJJ9cuesplice15parse__captionsN6recordS4065 = new _M0TPC16string10StringView("-->", 0, 3);
var _M0FP25FZJJJ9cuesplice15parse__captionsN6constrS4066 = new _M0DTPB6ResultGRPB5ArrayGRP25FZJJJ9cuesplice3CueEsE3Err("未找到字幕，请导入 SRT 或 WebVTT 文件");
var _M0FP35FZJJJ9cuesplice3ffi12source__dataN6constrS4136 = new _M0DTPB6ResultGRPB5ArrayGRP25FZJJJ9cuesplice3CueEsE3Err("原字幕过大，请拆分为 5 MB 内的文件");
var _M0FP35FZJJJ9cuesplice3ffi12source__dataN6constrS4137 = new _M0DTPB6ResultGRPB5ArrayGRP25FZJJJ9cuesplice3CueEsE3Err("请转存为 UTF-8 字幕后再试");
var _M0FP25FZJJJ9cuesplice15compact_2einnerN6constrS3734 = new _M0DTPB6ResultGRPB5ArrayGRP25FZJJJ9cuesplice4ClipEsE3Err("空白阈值需在 1 至 60000 毫秒内，且大于两侧留白之和");
var _M0FP25FZJJJ9cuesplice15compact_2einnerN6constrS3735 = new _M0DTPB6ResultGRPB5ArrayGRP25FZJJJ9cuesplice4ClipEsE3Err("原字幕为空");
var _M0FP25FZJJJ9cuesplice15compact_2einnerN6constrS3736 = new _M0DTPB6ResultGRPB5ArrayGRP25FZJJJ9cuesplice4ClipEsE3Err("将生成超过 500 个片段，请增大空白阈值");
var _M0FP25FZJJJ9cuesplice18parse__cmx__headerN6recordS3521 = new _M0TPC16string10StringView("# CMX", 0, 5);
var _M0FP25FZJJJ9cuesplice18parse__cmx__headerN6recordS3522 = new _M0TPC16string10StringView("\t", 0, 1);
var _M0FP25FZJJJ9cuesplice18parse__cmx__headerN6recordS3523 = new _M0TPC16string10StringView(" ", 0, 1);
var _M0FP25FZJJJ9cuesplice18parse__cmx__headerN6recordS3524 = new _M0TPC16string10StringView(" ", 0, 1);
var _M0FP25FZJJJ9cuesplice18parse__cmx__headerN6constrS3525 = new _M0DTPB6ResultGOURP25FZJJJ9cuesplice6CmxFpssEsE3Err("EDL 帧率仅支持 24、25、30、50 或 60 fps（如 # CMX25）");
var _M0FP25FZJJJ9cuesplice18parse__cmx__headerN6constrS3526 = new _M0DTPB6ResultGOURP25FZJJJ9cuesplice6CmxFpssEsE3Err("EDL 确认头格式应为 # CMX<帧率> 或 # CMX<帧率> ORIGIN HH:MM:SS:FF");
var _M0FP25FZJJJ9cuesplice18parse__cmx__headerN6recordS3527 = new _M0TPC16string10StringView("ORIGIN", 0, 6);
var _M0FP25FZJJJ9cuesplice18parse__cmx__headerN6constrS3528 = new _M0DTPB6ResultGOURP25FZJJJ9cuesplice6CmxFpssEsE3Err("EDL 确认头缺少帧率，请使用 # CMX24 / # CMX25 / # CMX30 / # CMX50 / # CMX60");
var _M0FP25FZJJJ9cuesplice11cmx__framesN6recordS3548 = new _M0TPC16string10StringView(":", 0, 1);
var _M0FP25FZJJJ9cuesplice18parse__cmx_2einnerN6constrS3572 = new _M0DTPB6ResultGRPB5ArrayGRP25FZJJJ9cuesplice4ClipEsE3Err("EDL 超过 256 Ki 个字符");
var _M0FP25FZJJJ9cuesplice18parse__cmx_2einnerN6constrS3573 = new _M0DTPB6ResultGRPB5ArrayGRP25FZJJJ9cuesplice4ClipEsE3Err("EDL 含空字符，请使用 UTF-8 文本");
var _M0FP25FZJJJ9cuesplice18parse__cmx_2einnerN6recordS3574 = new _M0TPC16string10StringView("﻿", 0, 1);
var _M0FP25FZJJJ9cuesplice18parse__cmx_2einnerN6recordS3575 = new _M0TPC16string10StringView("\r\n", 0, 2);
var _M0FP25FZJJJ9cuesplice18parse__cmx_2einnerN6recordS3576 = new _M0TPC16string10StringView("\n", 0, 1);
var _M0FP25FZJJJ9cuesplice18parse__cmx_2einnerN6recordS3577 = new _M0TPC16string10StringView("\r", 0, 1);
var _M0FP25FZJJJ9cuesplice18parse__cmx_2einnerN6recordS3578 = new _M0TPC16string10StringView("\n", 0, 1);
var _M0FP25FZJJJ9cuesplice18parse__cmx_2einnerN6recordS3579 = new _M0TPC16string10StringView("\n", 0, 1);
var _M0FP25FZJJJ9cuesplice18parse__cmx_2einnerN6recordS3580 = new _M0TPC16string10StringView("TITLE:", 0, 6);
var _M0FP25FZJJJ9cuesplice18parse__cmx_2einnerN6recordS3581 = new _M0TPC16string10StringView("FCM:", 0, 4);
var _M0FP25FZJJJ9cuesplice18parse__cmx_2einnerN6recordS3582 = new _M0TPC16string10StringView("NON-DROP FRAME", 0, 14);
var _M0FP25FZJJJ9cuesplice18parse__cmx_2einnerN6recordS3583 = new _M0TPC16string10StringView("* FROM CLIP NAME:", 0, 17);
var _M0FP25FZJJJ9cuesplice18parse__cmx_2einnerN6recordS3584 = new _M0TPC16string10StringView("*", 0, 1);
var _M0FP25FZJJJ9cuesplice18parse__cmx_2einnerN6recordS3585 = new _M0TPC16string10StringView("\t", 0, 1);
var _M0FP25FZJJJ9cuesplice18parse__cmx_2einnerN6recordS3586 = new _M0TPC16string10StringView(" ", 0, 1);
var _M0FP25FZJJJ9cuesplice18parse__cmx_2einnerN6recordS3587 = new _M0TPC16string10StringView(" ", 0, 1);
var _M0FP25FZJJJ9cuesplice18parse__cmx_2einnerN6recordS3588 = new _M0TPC16string10StringView("V", 0, 1);
var _M0FP25FZJJJ9cuesplice18parse__cmx_2einnerN6recordS3589 = new _M0TPC16string10StringView("C", 0, 1);
var _M0FP25FZJJJ9cuesplice18parse__cmx_2einnerN6recordS3590 = new _M0TPC16string10StringView("BL", 0, 2);
var _M0FP25FZJJJ9cuesplice18parse__cmx_2einnerN6recordS3591 = new _M0TPC16string10StringView("BLACK", 0, 5);
var _M0FP25FZJJJ9cuesplice18parse__cmx_2einnerN6constrS3592 = new _M0DTPB6ResultGRPB5ArrayGRP25FZJJJ9cuesplice4ClipEsE3Err("EDL 中没有视频直切事件");
var _M0FP25FZJJJ9cuesplice18parse__cmx_2einnerN6constrS3593 = new _M0DTPB6ResultGRPB5ArrayGRP25FZJJJ9cuesplice4ClipEsE3Err("EDL 缺少部分素材名，无法确认单一素材");
var _M0FP25FZJJJ9cuesplice12parse__editsN6constrS3673 = new _M0DTPB6ResultGRPB5ArrayGRP25FZJJJ9cuesplice4ClipEsE3Err("剪辑清单超过 256 Ki 个字符");
var _M0FP25FZJJJ9cuesplice12parse__editsN6recordS3674 = new _M0TPC16string10StringView("﻿", 0, 1);
var _M0FP25FZJJJ9cuesplice12parse__editsN6recordS3675 = new _M0TPC16string10StringView("\r\n", 0, 2);
var _M0FP25FZJJJ9cuesplice12parse__editsN6recordS3676 = new _M0TPC16string10StringView("\n", 0, 1);
var _M0FP25FZJJJ9cuesplice12parse__editsN6recordS3677 = new _M0TPC16string10StringView("\r", 0, 1);
var _M0FP25FZJJJ9cuesplice12parse__editsN6recordS3678 = new _M0TPC16string10StringView("\n", 0, 1);
var _M0FP25FZJJJ9cuesplice12parse__editsN6recordS3679 = new _M0TPC16string10StringView("\n", 0, 1);
var _M0FP25FZJJJ9cuesplice12parse__editsN6constrS3680 = new _M0DTPB6ResultGRPB5ArrayGRP25FZJJJ9cuesplice4ClipEsE3Err("EDL 中没有视频直切事件");
var _M0FP25FZJJJ9cuesplice12parse__editsN6recordS3681 = new _M0TPC16string10StringView("\n", 0, 1);
var _M0FP25FZJJJ9cuesplice12parse__editsN6recordS3682 = new _M0TPC16string10StringView("#", 0, 1);
var _M0FP25FZJJJ9cuesplice12parse__editsN6constrS3683 = new _M0DTPB6ResultGRPB5ArrayGRP25FZJJJ9cuesplice4ClipEsE3Err("请把剪辑清单拆分到每份 500 段以内");
var _M0FP25FZJJJ9cuesplice12parse__editsN6recordS3684 = new _M0TPC16string10StringView("\t", 0, 1);
var _M0FP25FZJJJ9cuesplice12parse__editsN6recordS3685 = new _M0TPC16string10StringView(" ", 0, 1);
var _M0FP25FZJJJ9cuesplice12parse__editsN6recordS3686 = new _M0TPC16string10StringView(" ", 0, 1);
var _M0FP25FZJJJ9cuesplice12parse__editsN6constrS3687 = new _M0DTPB6ResultGRPB5ArrayGRP25FZJJJ9cuesplice4ClipEsE3Err("请至少保留一段剪辑");
var _M0FP25FZJJJ9cuesplice14retime_2einnerN6constrS3299 = new _M0DTPB6ResultGRP25FZJJJ9cuesplice4PlansE3Err("最短字幕时长须在 0 至 359999999 毫秒内");
var _M0FP25FZJJJ9cuesplice14retime_2einnerN6constrS3300 = new _M0DTPB6ResultGRP25FZJJJ9cuesplice4PlansE3Err("请至少提供一个剪辑片段");
var _M0FP25FZJJJ9cuesplice14retime_2einnerN6constrS3301 = new _M0DTPB6ResultGRP25FZJJJ9cuesplice4PlansE3Err("输出字幕超过 100000 条，请减少重复片段或拆分项目");
var _M0FP25FZJJJ9cuesplice14retime_2einnerN6constrS3302 = new _M0DTPB6ResultGRP25FZJJJ9cuesplice4PlansE3Err("输出字幕文字与设置合计超过 10000000 个 UTF-16 单元，请减少重复片段或拆分项目");
var _M0FP25FZJJJ9cuesplice17check__correctionN6constrS3222 = new _M0DTPB6ResultGusE3Err("单条修改限 8192 个字符");
var _M0FP25FZJJJ9cuesplice17check__correctionN6constrS3223 = new _M0DTPB6ResultGusE3Err("字幕含无效控制字符");
var _M0FP25FZJJJ9cuesplice17check__correctionN6recordS3224 = new _M0TPC16string10StringView("\n", 0, 1);
var _M0FP25FZJJJ9cuesplice17check__correctionN6constrS3225 = new _M0DTPB6ResultGusE3Err("每行都须有文字，请删除多余的空行");
var _M0FP25FZJJJ9cuesplice17check__correctionN6recordS3226 = new _M0TPC16string10StringView("-->", 0, 3);
var _M0FP25FZJJJ9cuesplice17check__correctionN6constrS3227 = new _M0DTPB6ResultGusE3Err("请勿粘贴时间行或高级样式，仅支持 b、i、u 标签");
var _M0FP25FZJJJ9cuesplice18apply__correctionsN6constrS3234 = new _M0DTPB6ResultGRPB5ArrayGRP25FZJJJ9cuesplice3CueEsE3Err("修订序号错误或重复");
var _M0FP25FZJJJ9cuesplice11synchronizeN6constrS3083 = new _M0DTPB6ResultGRPB5ArrayGRP25FZJJJ9cuesplice3CueEsE3Err("字幕和视频的第二个校准点都须晚于第一个，且在有效时间范围内");
var _M0FP25FZJJJ9cuesplice11sync__sheetN6recordS3177 = new _M0TPC16string10StringView(",", 0, 1);
var _M0FP25FZJJJ9cuesplice11sync__sheetN6constrS3178 = new _M0DTPB6ResultGRPB5ArrayGRP25FZJJJ9cuesplice3CueEsE3Err("需要两组字幕与视频时间");
var _M0FP25FZJJJ9cuesplice11sync__sheetN6constrS3179 = new _M0DTPB6ResultGRPB5ArrayGRP25FZJJJ9cuesplice3CueEsE3Err("需要两组字幕与视频时间");
var _M0FPC28internal7strconv17parse__scientificN8exp__numS2075 = 0n;
var _M0FP25FZJJJ9cuesplice20plain__caption__textN6recordS3382 = new _M0TPC16string10StringView("<", 0, 1);
var _M0FP25FZJJJ9cuesplice20plain__caption__textN6recordS3383 = new _M0TPC16string10StringView(">", 0, 1);
var _M0FP25FZJJJ9cuesplice20plain__caption__textN6recordS3384 = new _M0TPC16string10StringView(">", 0, 1);
var _M0FP25FZJJJ9cuesplice18render__transcriptN6recordS3785 = new _M0TPC16string10StringView("\n", 0, 1);
var _M0FP25FZJJJ9cuesplice18render__transcriptN6recordS3786 = new _M0TPC16string10StringView(" ", 0, 1);
var _M0FP25FZJJJ9cuesplice18sanitize__md__cellN6recordS3437 = new _M0TPC16string10StringView("\n", 0, 1);
var _M0FP25FZJJJ9cuesplice18sanitize__md__cellN6recordS3438 = new _M0TPC16string10StringView(" ⏎ ", 0, 3);
var _M0FP25FZJJJ9cuesplice18sanitize__md__cellN6recordS3439 = new _M0TPC16string10StringView("|", 0, 1);
var _M0FP25FZJJJ9cuesplice18sanitize__md__cellN6recordS3440 = new _M0TPC16string10StringView("\\|", 0, 2);
var _M0FP25FZJJJ9cuesplice25lint__readability_2einnerN6constrS3751 = new _M0DTPB6ResultGRPB5ArrayGRP25FZJJJ9cuesplice12ReadingIssueEsE3Err("读速上限须为 1 到 999，行数与行宽上限须为正数");
var _M0FP25FZJJJ9cuesplice25lint__readability_2einnerN6recordS3752 = new _M0TPC16string10StringView("\n", 0, 1);
var _M0FP25FZJJJ9cuesplice31render__quality__report_2einnerN6recordS3806 = new _M0TPC16string10StringView(" / ", 0, 3);
function _M0MPC16string10StringView12unsafe__view(self, start, end) {
  return new _M0TPC16string10StringView(self.str, self.start + start | 0, self.start + end | 0);
}
function _M0FPB13consume4__acc(acc, input) {
  const _p = (acc >>> 0) + ((Math.imul(input, -1028477379) | 0) >>> 0) | 0;
  return Math.imul(_p << 17 | (_p >>> 15 | 0), 668265263) | 0;
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRPC16string10StringViewEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGiEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRP25FZJJJ9cuesplice10ReviewFlagEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPB18UninitializedArray12unsafe__blitGUisEE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRPC16string10StringViewEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray12unsafe__blitGiE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGiEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray12unsafe__blitGRP25FZJJJ9cuesplice10ReviewFlagE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRP25FZJJJ9cuesplice10ReviewFlagEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGUisEE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGUisEE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGiE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGiE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGRP25FZJJJ9cuesplice10ReviewFlagE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGRP25FZJJJ9cuesplice10ReviewFlagE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB13StringBuilder13write__objectGsE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGsE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB13StringBuilder13write__objectGiE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGiE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB13StringBuilder13write__objectGdE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGdE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGUisEE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGUisEE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGiE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGiE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGRP25FZJJJ9cuesplice10ReviewFlagE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGRP25FZJJJ9cuesplice10ReviewFlagE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB13StringBuilder21StringBuilder_2einner(capacity) {
  return capacity >= 0 ? new _M0TPB13StringBuilder("") : $panic("capacity must be non-negative");
}
function _M0IPB13StringBuilderPB6Logger11write__char(self, ch) {
  self.val = `${self.val}${String.fromCodePoint(ch)}`;
}
function _M0IPB13StringBuilderPB6Logger13write__string(self, str) {
  self.val = `${self.val}${str}`;
}
function _M0FPB32code__point__of__surrogate__pair(leading, trailing) {
  return (((Math.imul(leading - 55296 | 0, 1024) | 0) + trailing | 0) - 56320 | 0) + 65536 | 0;
}
function _M0MPC16string6String16unsafe__char__at(self, index) {
  const c1 = self.charCodeAt(index);
  if (c1 >= 55296 && c1 <= 56319) {
    const c2 = self.charCodeAt(index + 1 | 0);
    return _M0FPB32code__point__of__surrogate__pair(c1, c2);
  } else {
    return c1;
  }
}
function _M0MPC14byte4Byte7to__hexN14to__hex__digitS392(i) {
  if (i < 10) {
    const _p = (i + 48 | 0) & 255;
    return _p;
  } else {
    const _p = (i + 97 | 0) & 255;
    const _p$2 = (_p - 10 | 0) & 255;
    return _p$2;
  }
}
function _M0MPC14byte4Byte7to__hex(b) {
  const _self = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0IPB13StringBuilderPB6Logger11write__char(_self, _M0MPC14byte4Byte7to__hexN14to__hex__digitS392((b / 16 | 0) & 255));
  _M0IPB13StringBuilderPB6Logger11write__char(_self, _M0MPC14byte4Byte7to__hexN14to__hex__digitS392((b % 16 | 0) & 255));
  const _p = _self;
  return _p.val;
}
function _M0MPC16string6String26unsafe__clamp__end__offset(self, base, lo, end_bound, end) {
  const rel_lo = lo - base | 0;
  const len = end_bound - base | 0;
  if (end <= rel_lo) {
    return lo;
  } else {
    if (end >= len) {
      return end_bound;
    } else {
      const pos = base + end | 0;
      let _tmp;
      const _p = self.charCodeAt(pos);
      if (_p >= 56320 && _p <= 57343) {
        const _p$2 = self.charCodeAt(pos - 1 | 0);
        _tmp = _p$2 >= 55296 && _p$2 <= 56319;
      } else {
        _tmp = false;
      }
      if (_tmp) {
        return pos - 1 | 0;
      } else {
        return pos;
      }
    }
  }
}
function _M0MPC16string6String28unsafe__clamp__start__offset(self, base, end_bound, start) {
  const len = end_bound - base | 0;
  if (start <= 0) {
    return base;
  } else {
    if (start >= len) {
      return end_bound;
    } else {
      const pos = base + start | 0;
      let _tmp;
      const _p = self.charCodeAt(pos);
      if (_p >= 56320 && _p <= 57343) {
        const _p$2 = self.charCodeAt(pos - 1 | 0);
        _tmp = _p$2 >= 55296 && _p$2 <= 56319;
      } else {
        _tmp = false;
      }
      if (_tmp) {
        return pos + 1 | 0;
      } else {
        return pos;
      }
    }
  }
}
function _M0MPC16uint646UInt647mul__hi(self, other) {
  const a_lo = BigInt.asUintN(64, self & _M0MPC16uint646UInt647mul__hiN4maskS411);
  const a_hi = BigInt.asUintN(64, BigInt.asUintN(64, self) >> BigInt(32 & 63));
  const b_lo = BigInt.asUintN(64, other & _M0MPC16uint646UInt647mul__hiN4maskS411);
  const b_hi = BigInt.asUintN(64, BigInt.asUintN(64, other) >> BigInt(32 & 63));
  const x = BigInt.asUintN(64, a_lo * b_lo);
  const y = BigInt.asUintN(64, BigInt.asUintN(64, a_hi * b_lo) + BigInt.asUintN(64, BigInt.asUintN(64, x) >> BigInt(32 & 63)));
  const z = BigInt.asUintN(64, BigInt.asUintN(64, a_lo * b_hi) + BigInt.asUintN(64, y & _M0MPC16uint646UInt647mul__hiN4maskS411));
  return BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, a_hi * b_hi) + BigInt.asUintN(64, BigInt.asUintN(64, y) >> BigInt(32 & 63))) + BigInt.asUintN(64, BigInt.asUintN(64, z) >> BigInt(32 & 63)));
}
function _M0IP016_24default__implPB2Eq10not__equalGRP25FZJJJ9cuesplice11ClockSyntaxE(x, y) {
  return !_M0IP25FZJJJ9cuesplice11ClockSyntaxPB2Eq5equal(x, y);
}
function _M0IP016_24default__implPB2Eq10not__equalGOcE(x, y) {
  return !_M0IPC16option6OptionPB2Eq5equalGcE(x, y);
}
function _M0IP016_24default__implPB2Eq10not__equalGRPC16string10StringViewE(x, y) {
  return !_M0IPC16string10StringViewPB2Eq5equal(x, y);
}
function _M0IP016_24default__implPB7Compare2gtGRPC16bigint6BigIntE(x, y) {
  return _M0IPC16bigint6BigIntPB7Compare7compare(x, y) > 0;
}
function _M0FPB14avalanche__acc(acc) {
  let acc$2 = acc;
  acc$2 = acc$2 ^ (acc$2 >>> 15 | 0);
  acc$2 = Math.imul(acc$2, -2048144777) | 0;
  acc$2 = acc$2 ^ (acc$2 >>> 13 | 0);
  acc$2 = Math.imul(acc$2, -1028477379) | 0;
  acc$2 = acc$2 ^ (acc$2 >>> 16 | 0);
  return acc$2;
}
function _M0FPB13finalize__acc(acc) {
  return _M0FPB14avalanche__acc(acc);
}
function _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(self, value, start, len) {
  const _bind = start + len | 0;
  const _bind$2 = value.length;
  const _bind$3 = _M0MPC16string6String28unsafe__clamp__start__offset(value, 0, _bind$2, start);
  const _bind$4 = _M0MPC16string6String26unsafe__clamp__end__offset(value, 0, _bind$3, _bind$2, _bind);
  _M0IPB13StringBuilderPB6Logger11write__view(self, new _M0TPC16string10StringView(value, _bind$3, _bind$4));
}
function _M0IP016_24default__implPB4Show6outputGsE(self, logger) {
  logger.method_table.method_0(logger.self, self);
}
function _M0IP016_24default__implPB4Show6outputGiE(self, logger) {
  logger.method_table.method_0(logger.self, _M0IPC13int3IntPB4Show10to__string(self));
}
function _M0IP016_24default__implPB4Show6outputGdE(self, logger) {
  logger.method_table.method_0(logger.self, _M0IPC16double6DoublePB4Show10to__string(self));
}
function _M0MPB4Iter4nextGUsRPC14json4JsonEE(self) {
  const _func = self.f;
  const result = _func();
  const _bind = self.size_hint;
  if (result === undefined) {
    self.size_hint = _M0MPB4Iter4nextN6constrS457GUsRPC14json4JsonEE;
  } else {
    if (_bind === undefined) {
    } else {
      const _Some = _bind;
      const _n = _Some;
      self.size_hint = _n > 0 ? _n - 1 | 0 : _M0MPB4Iter4nextN6constrS456GUsRPC14json4JsonEE;
    }
  }
  return result;
}
function _M0MPB4Iter4nextGcE(self) {
  const _func = self.f;
  const result = _func();
  const _bind = self.size_hint;
  if (result === -1) {
    self.size_hint = _M0MPB4Iter4nextN6constrS473GcE;
  } else {
    if (_bind === undefined) {
    } else {
      const _Some = _bind;
      const _n = _Some;
      self.size_hint = _n > 0 ? _n - 1 | 0 : _M0MPB4Iter4nextN6constrS472GcE;
    }
  }
  return result;
}
function _M0MPB4Iter4nextGiE(self) {
  const _func = self.f;
  const result = _func();
  const _bind = self.size_hint;
  if (result === undefined) {
    self.size_hint = _M0MPB4Iter4nextN6constrS481GiE;
  } else {
    if (_bind === undefined) {
    } else {
      const _Some = _bind;
      const _n = _Some;
      self.size_hint = _n > 0 ? _n - 1 | 0 : _M0MPB4Iter4nextN6constrS480GiE;
    }
  }
  return result;
}
function _M0MPC13int3Int18to__string_2einner(self, radix) {
  return _M0FPB19int__to__string__js(self, radix);
}
function _M0MPB4Iter4IterGUsRPC14json4JsonEE(f, size_hint) {
  let size_hint$2;
  if (size_hint === undefined) {
    size_hint$2 = undefined;
  } else {
    const _Some = size_hint;
    const _n = _Some;
    size_hint$2 = _n > 0 ? _n : _M0MPB4Iter4IterN6constrS490GUsRPC14json4JsonEE;
  }
  return new _M0TPB4IterGUsRPC14json4JsonEE(f, size_hint$2);
}
function _M0MPB4Iter4IterGcE(f, size_hint) {
  let size_hint$2;
  if (size_hint === undefined) {
    size_hint$2 = undefined;
  } else {
    const _Some = size_hint;
    const _n = _Some;
    size_hint$2 = _n > 0 ? _n : _M0MPB4Iter4IterN6constrS502GcE;
  }
  return new _M0TPB4IterGcE(f, size_hint$2);
}
function _M0MPB4Iter4IterGiE(f, size_hint) {
  let size_hint$2;
  if (size_hint === undefined) {
    size_hint$2 = undefined;
  } else {
    const _Some = size_hint;
    const _n = _Some;
    size_hint$2 = _n > 0 ? _n : _M0MPB4Iter4IterN6constrS508GiE;
  }
  return new _M0TPB4IterGiE(f, size_hint$2);
}
function _M0MPC16string10StringView11code__units(self) {
  const _p = self.str.length;
  let _bind;
  if (_p <= 0) {
    _bind = [];
  } else {
    const _p$2 = $make_array_len_and_init(_p, self.str.charCodeAt(0));
    let _tmp = 1;
    while (true) {
      const _p$3 = _tmp;
      if (_p$3 < _p) {
        if (_p$3 >>> 0 < _p$2.length) {
          _p$2[_p$3] = self.str.charCodeAt(_p$3);
        } else {
          $oob();
        }
        _tmp = _p$3 + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _bind = _p$2;
  }
  const _bind$2 = self.start;
  const _bind$3 = self.end;
  const _bind$4 = _bind.length;
  const _bind$5 = _bind$2 < 0 ? 0 : _bind$2 > _bind$4 ? _bind$4 : _bind$2;
  const _bind$6 = _bind$3 < 0 ? 0 : _bind$3 > _bind$4 ? _bind$4 : _bind$3;
  return new _M0TPB9ArrayViewGkE(_bind, _bind$5, _bind$6 > _bind$5 ? _bind$6 : _bind$5);
}
function _M0MPC16string10StringView9to__owned(self) {
  return self.str.substring(self.start, self.end);
}
function _M0MPC16string10StringView4iter(self) {
  const start = self.start;
  const end = self.end;
  const index = new _M0TPB8MutLocalGiE(start);
  return _M0MPB4Iter4IterGcE(() => {
    if (index.val < end) {
      const c1 = self.str.charCodeAt(index.val);
      if (c1 >= 55296 && c1 <= 56319 && (index.val + 1 | 0) < self.end) {
        const c2 = self.str.charCodeAt(index.val + 1 | 0);
        if (c2 >= 56320 && c2 <= 57343) {
          index.val = index.val + 2 | 0;
          return _M0FPB32code__point__of__surrogate__pair(c1, c2);
        }
      }
      index.val = index.val + 1 | 0;
      return c1;
    } else {
      return -1;
    }
  }, undefined);
}
function _M0MPC16string6String20unsafe__range__equal(self, start, other, other_start, len) {
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < len) {
      if (self.charCodeAt(start + i | 0) === other.charCodeAt(other_start + i | 0)) {
      } else {
        return false;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return true;
}
function _M0IPC16string10StringViewPB2Eq5equal(self, other) {
  const len = self.end - self.start | 0;
  if (len === (other.end - other.start | 0)) {
    if (self.str === other.str && self.start === other.start) {
      return true;
    }
    return _M0MPC16string6String20unsafe__range__equal(self.str, self.start, other.str, other.start, len);
  } else {
    return false;
  }
}
function _M0MPC16string6String28unsafe__exact__start__offset(self, base, end_bound, start) {
  const len = end_bound - base | 0;
  if (start >= 0 && start <= len) {
    const pos = base + start | 0;
    if (start > 0 && start < len) {
      const _p = self.charCodeAt(pos);
      if (!(_p >= 56320 && _p <= 57343)) {
      } else {
        $panic();
      }
    }
    return pos;
  } else {
    return $panic();
  }
}
function _M0MPC16string6String26unsafe__exact__end__offset(self, base, lo, end_bound, end) {
  const rel_lo = lo - base | 0;
  const len = end_bound - base | 0;
  if (end >= rel_lo && end <= len) {
    const pos = base + end | 0;
    if (end > rel_lo && end < len) {
      const _p = self.charCodeAt(pos);
      if (!(_p >= 56320 && _p <= 57343)) {
      } else {
        $panic();
      }
    }
    return pos;
  } else {
    return $panic();
  }
}
function _M0MPC16string6String24char__length__ge_2einner(self, len, start, end) {
  let end$2;
  if (end === undefined) {
    end$2 = self.length;
  } else {
    const _Some = end;
    end$2 = _Some;
  }
  let _tmp = start;
  let _tmp$2 = 0;
  while (true) {
    const index = _tmp;
    const count = _tmp$2;
    if (index < end$2 && count < len) {
      const c1 = self.charCodeAt(index);
      if (c1 >= 55296 && c1 <= 56319 && (index + 1 | 0) < end$2) {
        const c2 = self.charCodeAt(index + 1 | 0);
        if (c2 >= 56320 && c2 <= 57343) {
          _tmp = index + 2 | 0;
          _tmp$2 = count + 1 | 0;
          continue;
        } else {
          $panic("invalid surrogate pair");
        }
      }
      _tmp = index + 1 | 0;
      _tmp$2 = count + 1 | 0;
      continue;
    } else {
      return count >= len;
    }
  }
}
function _M0MPC16string6String31offset__of__nth__char__backward(self, n, start_offset, end_offset) {
  let _tmp = end_offset;
  let _tmp$2 = 0;
  while (true) {
    const utf16_offset = _tmp;
    const char_count = _tmp$2;
    if ((utf16_offset - 1 | 0) >= start_offset && char_count < n) {
      const c = self.charCodeAt(utf16_offset - 1 | 0);
      if (c >= 56320 && c <= 57343) {
        _tmp = utf16_offset - 2 | 0;
        _tmp$2 = char_count + 1 | 0;
        continue;
      } else {
        _tmp = utf16_offset - 1 | 0;
        _tmp$2 = char_count + 1 | 0;
        continue;
      }
    } else {
      return char_count < n || utf16_offset < start_offset ? undefined : utf16_offset;
    }
  }
}
function _M0MPC16string6String30offset__of__nth__char__forward(self, n, start_offset, end_offset) {
  if (start_offset >= 0 && start_offset <= end_offset) {
    let _tmp = start_offset;
    let _tmp$2 = 0;
    while (true) {
      const utf16_offset = _tmp;
      const char_count = _tmp$2;
      if (utf16_offset < end_offset && char_count < n) {
        const c = self.charCodeAt(utf16_offset);
        if (c >= 55296 && c <= 56319) {
          _tmp = utf16_offset + 2 | 0;
          _tmp$2 = char_count + 1 | 0;
          continue;
        } else {
          _tmp = utf16_offset + 1 | 0;
          _tmp$2 = char_count + 1 | 0;
          continue;
        }
      } else {
        return char_count < n || utf16_offset >= end_offset ? undefined : utf16_offset;
      }
    }
  } else {
    return $panic("Invalid start index");
  }
}
function _M0MPC16string6String29offset__of__nth__char_2einner(self, i, start, end) {
  let end$2;
  if (end === undefined) {
    end$2 = self.length;
  } else {
    const _Some = end;
    end$2 = _Some;
  }
  return i >= 0 ? _M0MPC16string6String30offset__of__nth__char__forward(self, i, start, end$2) : i < (start - end$2 | 0) ? undefined : _M0MPC16string6String31offset__of__nth__char__backward(self, -i | 0, start, end$2);
}
function _M0FPB20unsafe__make__string(_tmp, _tmp$2) {
  return $unsafe_make_string(_tmp, _tmp$2);
}
function _M0MPC16string6String4make(length, value) {
  if (length >= 0) {
    if (value <= 65535) {
      return _M0FPB20unsafe__make__string(length, value);
    } else {
      const buf = _M0MPB13StringBuilder21StringBuilder_2einner(Math.imul(2, length) | 0);
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < length) {
          _M0IPB13StringBuilderPB6Logger11write__char(buf, value);
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return buf.val;
    }
  } else {
    return $panic("invalid length");
  }
}
function _M0MPB13StringBuilder11write__iter(self, iter) {
  while (true) {
    const _bind = _M0MPB4Iter4nextGcE(iter);
    if (_bind === -1) {
      return;
    } else {
      const _Some = _bind;
      const _ch = _Some;
      _M0IPB13StringBuilderPB6Logger11write__char(self, _ch);
      continue;
    }
  }
}
function _M0IPB13StringBuilderPB6Logger11write__view(self, str) {
  self.val = `${self.val}${_M0MPC16string10StringView9to__owned(str)}`;
}
function _M0FPB19kmp__failure__table(pattern) {
  const m = pattern.end - pattern.start | 0;
  const table = $make_array_len_and_init(m, 0);
  let k = 0;
  let _tmp = 1;
  while (true) {
    const i = _tmp;
    if (i < m) {
      const c = pattern.str.charCodeAt(pattern.start + i | 0);
      while (true) {
        if (k > 0 && c !== pattern.str.charCodeAt(pattern.start + k | 0)) {
          const _tmp$2 = k - 1 | 0;
          k = _tmp$2 >>> 0 < table.length ? table[_tmp$2] : $oob();
          continue;
        } else {
          break;
        }
      }
      if (c === pattern.str.charCodeAt(pattern.start + k | 0)) {
        k = k + 1 | 0;
      }
      if (i >>> 0 < table.length) {
        table[i] = k;
      } else {
        $oob();
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return table;
}
function _M0FPB24find__pattern__kmp__from(target, pattern, start) {
  const n = target.end - target.start | 0;
  const m = pattern.end - pattern.start | 0;
  const table = _M0FPB19kmp__failure__table(pattern);
  let k = 0;
  let _tmp = start;
  while (true) {
    const i = _tmp;
    if (i < n) {
      const c = target.str.charCodeAt(target.start + i | 0);
      while (true) {
        if (k > 0 && c !== pattern.str.charCodeAt(pattern.start + k | 0)) {
          const _tmp$2 = k - 1 | 0;
          k = _tmp$2 >>> 0 < table.length ? table[_tmp$2] : $oob();
          continue;
        } else {
          break;
        }
      }
      if (c === pattern.str.charCodeAt(pattern.start + k | 0)) {
        k = k + 1 | 0;
      }
      if (k === m) {
        return (i - m | 0) + 1 | 0;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return undefined;
}
function _M0FPB36find__two__anchor__candidate__scalar(data, start, candidate_end, first, last_offset, last) {
  let _tmp = start;
  while (true) {
    const pos = _tmp;
    if (pos < candidate_end) {
      if (data.charCodeAt(pos) === first && data.charCodeAt(pos + last_offset | 0) === last) {
        return pos;
      }
      _tmp = pos + 1 | 0;
      continue;
    } else {
      return -1;
    }
  }
}
function _M0FPB42find__two__anchor__candidate__from__string(data, start, candidate_end, first, last_offset, last) {
  return _M0FPB36find__two__anchor__candidate__scalar(data, start, candidate_end, first, last_offset, last);
}
function _M0FPB21string__ranges__equal(left, left_start, right, right_start, length) {
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < length) {
      if (left.charCodeAt(left_start + i | 0) !== right.charCodeAt(right_start + i | 0)) {
        return false;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return true;
}
function _M0FPB22find__by__two__anchors(target, pattern) {
  const target_len = target.end - target.start | 0;
  const pattern_len = pattern.end - pattern.start | 0;
  const target_start = target.start;
  const pattern_start = pattern.start;
  const last_offset = pattern_len - 1 | 0;
  const candidate_end = ((target_start + target_len | 0) - pattern_len | 0) + 1 | 0;
  const first = pattern.str.charCodeAt(pattern.start);
  const last = pattern.str.charCodeAt(pattern.start + last_offset | 0);
  const middle_len = last_offset - 1 | 0;
  let _tmp = target_start;
  let _tmp$2 = 0;
  while (true) {
    const pos = _tmp;
    const failures = _tmp$2;
    if (pos < candidate_end) {
      const found = _M0FPB42find__two__anchor__candidate__from__string(target.str, pos, candidate_end, first, last_offset, last);
      if (found < 0) {
        return undefined;
      }
      if (_M0FPB21string__ranges__equal(target.str, found + 1 | 0, pattern.str, pattern_start + 1 | 0, middle_len)) {
        return found - target_start | 0;
      }
      const failures$2 = failures + 1 | 0;
      const scanned = found - target_start | 0;
      if (failures$2 > 64 || failures$2 > (4 + (scanned / 8 | 0) | 0)) {
        return _M0FPB24find__pattern__kmp__from(target, pattern, scanned + 1 | 0);
      }
      _tmp = found + 1 | 0;
      _tmp$2 = failures$2;
      continue;
    } else {
      return undefined;
    }
  }
}
function _M0FPB13find__pattern(target, pattern) {
  if ((pattern.end - pattern.start | 0) <= 250) {
    const target_start = target.start;
    const pattern_start = pattern.start;
    const found = _M0FPB13js__index__of(target.str, target_start, target_start + (target.end - target.start | 0) | 0, _M0FPB13js__substring(pattern.str, pattern_start, pattern_start + (pattern.end - pattern.start | 0) | 0));
    return found < 0 ? undefined : found - target_start | 0;
  } else {
    return _M0FPB22find__by__two__anchors(target, pattern);
  }
}
function _M0FPB24find__code__unit__scalar(data, start, end, code) {
  let _tmp = start;
  while (true) {
    const pos = _tmp;
    if (pos < end) {
      if (data.charCodeAt(pos) === code) {
        return pos;
      }
      _tmp = pos + 1 | 0;
      continue;
    } else {
      return -1;
    }
  }
}
function _M0FPB30find__code__unit__from__string(data, start, end, code) {
  return (end - start | 0) <= 8 ? _M0FPB24find__code__unit__scalar(data, start, end, code) : _M0FPB13js__index__of(data, start, end, _M0FPB22js__code__unit__string(code));
}
function _M0FPB28find__code__unit__from__view(target, start, end, code) {
  const target_start = target.start;
  const found = _M0FPB30find__code__unit__from__string(target.str, target_start + start | 0, target_start + end | 0, code);
  return found < 0 ? -1 : found - target_start | 0;
}
function _M0MPC16string10StringView16find__code__unit(self, code) {
  const found = _M0FPB28find__code__unit__from__view(self, 0, self.end - self.start | 0, code);
  return found < 0 ? undefined : found;
}
function _M0MPC16string10StringView4find(self, str) {
  const pattern_len = str.end - str.start | 0;
  switch (pattern_len) {
    case 0: {
      return _M0MPC16string10StringView4findN6constrS724;
    }
    case 1: {
      return _M0MPC16string10StringView16find__code__unit(self, str.str.charCodeAt(str.start));
    }
    default: {
      return pattern_len > (self.end - self.start | 0) ? undefined : _M0FPB13find__pattern(self, str);
    }
  }
}
function _M0MPC16string6String4find(self, str) {
  return _M0MPC16string10StringView4find(new _M0TPC16string10StringView(self, 0, self.length), str);
}
function _M0MPC16string6String6repeat(self, n) {
  if (n < 0) {
    return $panic("negative repeat count");
  } else {
    if (n === 0) {
      return "";
    } else {
      if (n === 1) {
        return self;
      } else {
        const len = self.length;
        const total = Math.imul(len, n) | 0;
        if (len === 0 || (total / n | 0) === len) {
          const buf = _M0MPB13StringBuilder21StringBuilder_2einner(total);
          const str = self;
          let _tmp = 0;
          while (true) {
            const _ = _tmp;
            if (_ < n) {
              buf.val = `${buf.val}${str}`;
              _tmp = _ + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          return buf.val;
        } else {
          return $panic("repeat result too large");
        }
      }
    }
  }
}
function _M0MPC16string10StringView11has__prefix(self, str) {
  const str_len = str.end - str.start | 0;
  return str_len <= (self.end - self.start | 0) ? (str_len === 0 || self.str.charCodeAt(self.start) === str.str.charCodeAt(str.start) ? _M0MPC16string6String20unsafe__range__equal(self.str, self.start, str.str, str.start, str_len) : false) : false;
}
function _M0MPC16string10StringView13strip__suffix(self, suffix) {
  const self_len = self.end - self.start | 0;
  const suffix_len = suffix.end - suffix.start | 0;
  return self_len >= suffix_len && _M0IPC16string10StringViewPB2Eq5equal(_M0MPC16string10StringView12unsafe__view(self, self_len - suffix_len | 0, self.end - self.start | 0), suffix) ? _M0MPC16string10StringView12unsafe__view(self, 0, self_len - suffix_len | 0) : undefined;
}
function _M0MPC16string10StringView13strip__prefix(self, prefix) {
  const prefix_len = prefix.end - prefix.start | 0;
  return (self.end - self.start | 0) >= prefix_len && _M0IPC16string10StringViewPB2Eq5equal(_M0MPC16string10StringView12unsafe__view(self, 0, prefix_len), prefix) ? _M0MPC16string10StringView12unsafe__view(self, prefix_len, self.end - self.start | 0) : undefined;
}
function _M0MPC16string6String13strip__prefix(self, prefix) {
  return _M0MPC16string10StringView13strip__prefix(new _M0TPC16string10StringView(self, 0, self.length), prefix);
}
function _M0MPC15array5Array13Array_2einnerGUisEE(capacity) {
  return capacity >= 0 ? (capacity === 0 ? new _M0TPB5ArrayGUisEE([], 0) : new _M0TPB5ArrayGUisEE(new Array(capacity), 0)) : $panic("capacity must be non-negative");
}
function _M0FPB23array__growth__capacity(current, len, required) {
  if (required < len) {
    $panic("Array capacity overflow");
  }
  const start = current === 0 ? 8 : current;
  let _tmp = start;
  while (true) {
    const space = _tmp;
    if (space < required) {
      const next = Math.imul(space, 2) | 0;
      if (next <= space) {
        return required;
      }
      _tmp = next;
      continue;
    } else {
      return space;
    }
  }
}
function _M0MPC15array5Array8capacityGUisEE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array8capacityGiE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array8capacityGRP25FZJJJ9cuesplice10ReviewFlagE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array14resize__bufferGUisEE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGUisEE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array14resize__bufferGiE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGiE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array14resize__bufferGRP25FZJJJ9cuesplice10ReviewFlagE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGRP25FZJJJ9cuesplice10ReviewFlagE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array7reallocGUisEE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGUisEE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGUisEE(self, new_cap);
}
function _M0MPC15array5Array7reallocGiE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGiE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGiE(self, new_cap);
}
function _M0MPC15array5Array7reallocGRP25FZJJJ9cuesplice10ReviewFlagE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGRP25FZJJJ9cuesplice10ReviewFlagE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGRP25FZJJJ9cuesplice10ReviewFlagE(self, new_cap);
}
function _M0MPC15array5Array4pushGUisEE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGUisEE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0MPC15array5Array4pushGiE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGiE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0MPC15array5Array4pushGRP25FZJJJ9cuesplice10ReviewFlagE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGRP25FZJJJ9cuesplice10ReviewFlagE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0FPB36string__contains__code__unit__scalar(str, start, end, code) {
  let _tmp = start;
  while (true) {
    const i = _tmp;
    if (i < end) {
      if (str.charCodeAt(i) === code) {
        return true;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return false;
}
function _M0FPB28string__contains__code__unit(str, start, end, code) {
  return _M0FPB36string__contains__code__unit__scalar(str, start, end, code);
}
function _M0MPC16string10StringView20contains__code__unit(self, code) {
  return _M0FPB28string__contains__code__unit(self.str, self.start, self.end, code);
}
function _M0MPC16string10StringView8contains(self, str) {
  const _bind = str.end - str.start | 0;
  switch (_bind) {
    case 0: {
      return true;
    }
    case 1: {
      return _M0MPC16string10StringView20contains__code__unit(self, str.str.charCodeAt(str.start));
    }
    default: {
      const _bind$2 = _M0MPC16string10StringView4find(self, str);
      return !(_bind$2 === undefined);
    }
  }
}
function _M0FPB23build__ascii__char__set(chars) {
  let bits0 = 0;
  let bits1 = 0;
  let bits2 = 0;
  let bits3 = 0;
  const _bind = chars.str;
  const _bind$2 = chars.start;
  const _bind$3 = chars.end;
  let _tmp = _bind$2;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind$3) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$4 = _bind.charCodeAt(_string_index);
        if (_bind$4 >= 55296 && _bind$4 <= 56319 && (_string_index + 1 | 0) < _bind$3) {
          const _bind$5 = _bind.charCodeAt(_string_index + 1 | 0);
          if (_bind$5 >= 56320 && _bind$5 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$4 - 55296 | 0, 1024) | 0) + _bind$5 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$4;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$4;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      const code = _decoded_char;
      if (code >>> 0 < 128 >>> 0) {
        const bit = 1 << (code & 31);
        const _bind$4 = code >>> 5 | 0;
        switch (_bind$4) {
          case 0: {
            bits0 = bits0 | bit;
            break;
          }
          case 1: {
            bits1 = bits1 | bit;
            break;
          }
          case 2: {
            bits2 = bits2 | bit;
            break;
          }
          default: {
            bits3 = bits3 | bit;
          }
        }
      } else {
        return undefined;
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  return { _0: bits0, _1: bits1, _2: bits2, _3: bits3 };
}
function _M0FPB26ascii__char__set__contains(bits0, bits1, bits2, bits3, code) {
  if (code >>> 0 < 128 >>> 0) {
    const bit = 1 << (code & 31);
    const _bind = code >>> 5 | 0;
    switch (_bind) {
      case 0: {
        return (bits0 & bit) !== 0;
      }
      case 1: {
        return (bits1 & bit) !== 0;
      }
      case 2: {
        return (bits2 & bit) !== 0;
      }
      default: {
        return (bits3 & bit) !== 0;
      }
    }
  } else {
    return false;
  }
}
function _M0FPB34string__trim__start__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3) {
  let _tmp = start;
  while (true) {
    const pos = _tmp;
    let _tmp$2;
    if (pos < end) {
      const _p = str.charCodeAt(pos);
      _tmp$2 = _M0FPB26ascii__char__set__contains(bits0, bits1, bits2, bits3, _p);
    } else {
      _tmp$2 = false;
    }
    if (_tmp$2) {
      _tmp = pos + 1 | 0;
      continue;
    } else {
      return pos;
    }
  }
}
function _M0FPB32string__trim__end__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3) {
  let _tmp = end;
  while (true) {
    const pos = _tmp;
    let _tmp$2;
    if (pos > start) {
      const _p = str.charCodeAt(pos - 1 | 0);
      _tmp$2 = _M0FPB26ascii__char__set__contains(bits0, bits1, bits2, bits3, _p);
    } else {
      _tmp$2 = false;
    }
    if (_tmp$2) {
      _tmp = pos - 1 | 0;
      continue;
    } else {
      return pos;
    }
  }
}
function _M0FPB26string__trim__start__ascii(str, start, end, _chars, bits0, bits1, bits2, bits3) {
  return _M0FPB34string__trim__start__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3);
}
function _M0FPB24string__trim__end__ascii(str, start, end, _chars, bits0, bits1, bits2, bits3) {
  return _M0FPB32string__trim__end__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3);
}
function _M0MPC16string10StringView14contains__char(self, c) {
  const len = self.end - self.start | 0;
  if (len > 0) {
    const c$2 = c;
    if (c$2 >= 0 && c$2 <= 65535) {
      return _M0MPC16string10StringView20contains__code__unit(self, c$2 & 65535);
    } else {
      if (c$2 < 0) {
        return false;
      } else {
        if (len >= 2) {
          const adj = c$2 - 65536 | 0;
          const high = 55296 + (adj >> 10) | 0;
          if (high <= 65535) {
            const high$2 = high & 65535;
            const low = (56320 + (adj & 1023) | 0) & 65535;
            let _tmp = 0;
            while (true) {
              const i = _tmp;
              if (i < (len - 1 | 0)) {
                if (self.str.charCodeAt(self.start + i | 0) === high$2) {
                  if (self.str.charCodeAt(self.start + (i + 1 | 0) | 0) === low) {
                    return true;
                  }
                  _tmp = i + 2 | 0;
                  continue;
                }
                _tmp = i + 1 | 0;
                continue;
              } else {
                break;
              }
            }
          } else {
            return false;
          }
        } else {
          return false;
        }
      }
    }
    return false;
  } else {
    return false;
  }
}
function _M0MPC16string10StringView24trim__start__with__chars(self, chars) {
  let _tmp = self;
  while (true) {
    const x = _tmp;
    if ((x.end - x.start | 0) === 0) {
      return x;
    } else {
      const _c = _M0MPC16string6String16unsafe__char__at(x.str, _M0MPC16string6String29offset__of__nth__char_2einner(x.str, 0, x.start, x.end));
      const _tmp$2 = x.str;
      const _bind = _M0MPC16string6String29offset__of__nth__char_2einner(x.str, 1, x.start, x.end);
      let _tmp$3;
      if (_bind === undefined) {
        _tmp$3 = x.end;
      } else {
        const _Some = _bind;
        _tmp$3 = _Some;
      }
      const _x = new _M0TPC16string10StringView(_tmp$2, _tmp$3, x.end);
      if (_M0MPC16string10StringView14contains__char(chars, _c)) {
        _tmp = _x;
        continue;
      } else {
        return x;
      }
    }
  }
}
function _M0MPC16string10StringView22trim__end__with__chars(self, chars) {
  let _tmp = self;
  while (true) {
    const x = _tmp;
    if ((x.end - x.start | 0) === 0) {
      return x;
    } else {
      const _c = _M0MPC16string6String16unsafe__char__at(x.str, _M0MPC16string6String29offset__of__nth__char_2einner(x.str, -1, x.start, x.end));
      const _x = new _M0TPC16string10StringView(x.str, x.start, _M0MPC16string6String29offset__of__nth__char_2einner(x.str, -1, x.start, x.end));
      if (_M0MPC16string10StringView14contains__char(chars, _c)) {
        _tmp = _x;
        continue;
      } else {
        return x;
      }
    }
  }
}
function _M0MPC16string10StringView12trim_2einner(self, chars) {
  const _bind = _M0FPB23build__ascii__char__set(chars);
  if (_bind === undefined) {
    return _M0MPC16string10StringView22trim__end__with__chars(_M0MPC16string10StringView24trim__start__with__chars(self, chars), chars);
  } else {
    const _Some = _bind;
    const _x = _Some;
    const _bits0 = _x._0;
    const _bits1 = _x._1;
    const _bits2 = _x._2;
    const _bits3 = _x._3;
    const start = _M0FPB26string__trim__start__ascii(self.str, self.start, self.end, chars, _bits0, _bits1, _bits2, _bits3);
    const end = _M0FPB24string__trim__end__ascii(self.str, start, self.end, chars, _bits0, _bits1, _bits2, _bits3);
    return new _M0TPC16string10StringView(self.str, start, end);
  }
}
function _M0MPC16string10StringView4trim(self, chars$46$opt) {
  let chars;
  if (chars$46$opt === undefined) {
    chars = _M0MPC16string10StringView4trimN6recordS1053;
  } else {
    const _Some = chars$46$opt;
    chars = _Some;
  }
  return _M0MPC16string10StringView12trim_2einner(self, chars);
}
function _M0MPC16string6String14contains__char(self, c) {
  return _M0MPC16string10StringView14contains__char(new _M0TPC16string10StringView(self, 0, self.length), c);
}
function _M0MPC16string10StringView19trim__start_2einner(self, chars) {
  const _bind = _M0FPB23build__ascii__char__set(chars);
  if (_bind === undefined) {
    return _M0MPC16string10StringView24trim__start__with__chars(self, chars);
  } else {
    const _Some = _bind;
    const _x = _Some;
    const _bits0 = _x._0;
    const _bits1 = _x._1;
    const _bits2 = _x._2;
    const _bits3 = _x._3;
    const start = _M0FPB26string__trim__start__ascii(self.str, self.start, self.end, chars, _bits0, _bits1, _bits2, _bits3);
    return new _M0TPC16string10StringView(self.str, start, self.end);
  }
}
function _M0MPC16string10StringView11trim__start(self, chars$46$opt) {
  let chars;
  if (chars$46$opt === undefined) {
    chars = _M0MPC16string10StringView11trim__startN6recordS1070;
  } else {
    const _Some = chars$46$opt;
    chars = _Some;
  }
  return _M0MPC16string10StringView19trim__start_2einner(self, chars);
}
function _M0MPC16string6String19trim__start_2einner(self, chars) {
  return _M0MPC16string10StringView19trim__start_2einner(new _M0TPC16string10StringView(self, 0, self.length), chars);
}
function _M0MPC16string10StringView17trim__end_2einner(self, chars) {
  const _bind = _M0FPB23build__ascii__char__set(chars);
  if (_bind === undefined) {
    return _M0MPC16string10StringView22trim__end__with__chars(self, chars);
  } else {
    const _Some = _bind;
    const _x = _Some;
    const _bits0 = _x._0;
    const _bits1 = _x._1;
    const _bits2 = _x._2;
    const _bits3 = _x._3;
    const end = _M0FPB24string__trim__end__ascii(self.str, self.start, self.end, chars, _bits0, _bits1, _bits2, _bits3);
    return new _M0TPC16string10StringView(self.str, self.start, end);
  }
}
function _M0MPC16string10StringView9trim__end(self, chars$46$opt) {
  let chars;
  if (chars$46$opt === undefined) {
    chars = _M0MPC16string10StringView9trim__endN6recordS1087;
  } else {
    const _Some = chars$46$opt;
    chars = _Some;
  }
  return _M0MPC16string10StringView17trim__end_2einner(self, chars);
}
function _M0MPC16string6String12trim_2einner(self, chars) {
  return _M0MPC16string10StringView12trim_2einner(new _M0TPC16string10StringView(self, 0, self.length), chars);
}
function _M0MPC16string6String4trim(self, chars$46$opt) {
  let chars;
  if (chars$46$opt === undefined) {
    chars = _M0MPC16string6String4trimN6recordS1094;
  } else {
    const _Some = chars$46$opt;
    chars = _Some;
  }
  return _M0MPC16string6String12trim_2einner(self, chars);
}
function _M0MPC16string10StringView9is__blank(self) {
  const _p = _M0MPC16string10StringView4trim(self, undefined);
  return (_p.end - _p.start | 0) === 0;
}
function _M0MPC16string6String4iter(self) {
  const len = self.length;
  const index = new _M0TPB8MutLocalGiE(0);
  return _M0MPB4Iter4IterGcE(() => {
    if (index.val < len) {
      const c1 = self.charCodeAt(index.val);
      if (c1 >= 55296 && c1 <= 56319 && (index.val + 1 | 0) < len) {
        const c2 = self.charCodeAt(index.val + 1 | 0);
        if (c2 >= 56320 && c2 <= 57343) {
          const c = _M0FPB32code__point__of__surrogate__pair(c1, c2);
          index.val = index.val + 2 | 0;
          return c;
        }
      }
      index.val = index.val + 1 | 0;
      return c1;
    } else {
      return -1;
    }
  }, undefined);
}
function _M0MPC16string6String10pad__start(self, total_width, padding_char) {
  const len = self.length;
  if (len < total_width) {
    const deficit = total_width - len | 0;
    const count = padding_char <= 65535 ? deficit : deficit - (deficit / 2 | 0) | 0;
    const padding = _M0MPC16string6String4make(count, padding_char);
    const _self = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    _M0MPB13StringBuilder11write__iter(_self, _M0MPC16string6String4iter(padding));
    _M0MPB13StringBuilder11write__iter(_self, _M0MPC16string6String4iter(self));
    const _p = _self;
    return _p.val;
  } else {
    return self;
  }
}
function _M0MPB4Iter3mapGcRPC16string10StringViewE(self, f) {
  return new _M0TPB4IterGRPC16string10StringViewE(() => {
    const _bind = _M0MPB4Iter4nextGcE(self);
    if (_bind === -1) {
      return undefined;
    } else {
      const _Some = _bind;
      const _x = _Some;
      return f(_x);
    }
  }, self.size_hint);
}
function _M0IPC14char4CharPB4Show10to__string(self) {
  return String.fromCodePoint(self);
}
function _M0MPC16string10StringView5split(self, sep) {
  const sep_len = sep.end - sep.start | 0;
  if (sep_len === 0) {
    return _M0MPB4Iter3mapGcRPC16string10StringViewE(_M0MPC16string10StringView4iter(self), (c) => {
      const _bind = _M0IPC14char4CharPB4Show10to__string(c);
      return new _M0TPC16string10StringView(_bind, 0, _bind.length);
    });
  }
  const remaining = new _M0TPB8MutLocalGORPC16string10StringViewE(self);
  return _M0MPB4Iter4IterGUsRPC14json4JsonEE(() => {
    const _bind = remaining.val;
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _view = _Some;
      const _bind$2 = _M0MPC16string10StringView4find(_view, sep);
      if (_bind$2 === undefined) {
        remaining.val = undefined;
        return _view;
      } else {
        const _Some$2 = _bind$2;
        const _end = _Some$2;
        remaining.val = _M0MPC16string10StringView12unsafe__view(_view, _end + sep_len | 0, _view.end - _view.start | 0);
        return _M0MPC16string10StringView12unsafe__view(_view, 0, _end);
      }
    }
  }, undefined);
}
function _M0MPC16string6String5split(self, sep) {
  return _M0MPC16string10StringView5split(new _M0TPC16string10StringView(self, 0, self.length), sep);
}
function _M0MPC16string10StringView11split__once(self, needle) {
  const _bind = _M0MPC16string10StringView4find(self, needle);
  if (_bind === undefined) {
    return undefined;
  } else {
    const _Some = _bind;
    const _index = _Some;
    return { _0: _M0MPC16string10StringView12unsafe__view(self, 0, _index), _1: _M0MPC16string10StringView12unsafe__view(self, _index + (needle.end - needle.start | 0) | 0, self.end - self.start | 0) };
  }
}
function _M0MPC16string10StringView6before(self, needle) {
  const _bind = _M0MPC16string10StringView4find(self, needle);
  if (_bind === undefined) {
    return undefined;
  } else {
    const _Some = _bind;
    const _index = _Some;
    return _M0MPC16string10StringView12unsafe__view(self, 0, _index);
  }
}
function _M0MPC16string10StringView5after(self, needle) {
  const _bind = _M0MPC16string10StringView4find(self, needle);
  if (_bind === undefined) {
    return undefined;
  } else {
    const _Some = _bind;
    const _index = _Some;
    return _M0MPC16string10StringView12unsafe__view(self, _index + (needle.end - needle.start | 0) | 0, self.end - self.start | 0);
  }
}
function _M0MPB4Iter9to__arrayGRPC16string10StringViewE(self) {
  const _bind = self.size_hint;
  let result;
  if (_bind === undefined) {
    result = new _M0TPB5ArrayGRPC16string10StringViewE([], 0);
  } else {
    const _Some = _bind;
    const _n = _Some;
    result = _M0MPC15array5Array13Array_2einnerGUisEE(_n);
  }
  while (true) {
    const _bind$2 = _M0MPB4Iter4nextGUsRPC14json4JsonEE(self);
    if (_bind$2 === undefined) {
      break;
    } else {
      const _Some = _bind$2;
      const _x = _Some;
      _M0MPC15array5Array4pushGUisEE(result, _x);
      continue;
    }
  }
  return result;
}
function _M0MPC16string10StringView12replace__all(self, old, new$$) {
  const len = self.end - self.start | 0;
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(len);
  const old_len = old.end - old.start | 0;
  const new$2 = _M0MPC16string10StringView9to__owned(new$$);
  if (old_len === 0) {
    buf.val = `${buf.val}${new$2}`;
    const _bind = self.str;
    const _bind$2 = self.start;
    const _bind$3 = self.end;
    let _tmp = _bind$2;
    while (true) {
      const _string_index = _tmp;
      if (_string_index < _bind$3) {
        let _decoded_next_string_index;
        let _decoded_char;
        _L: {
          const _bind$4 = _bind.charCodeAt(_string_index);
          if (_bind$4 >= 55296 && _bind$4 <= 56319 && (_string_index + 1 | 0) < _bind$3) {
            const _bind$5 = _bind.charCodeAt(_string_index + 1 | 0);
            if (_bind$5 >= 56320 && _bind$5 <= 57343) {
              const _tmp$2 = _string_index + 2 | 0;
              const _p = (((Math.imul(_bind$4 - 55296 | 0, 1024) | 0) + _bind$5 | 0) - 56320 | 0) + 65536 | 0;
              _decoded_next_string_index = _tmp$2;
              _decoded_char = _p;
              break _L;
            } else {
              const _tmp$2 = _string_index + 1 | 0;
              const _p = _bind$4;
              _decoded_next_string_index = _tmp$2;
              _decoded_char = _p;
              break _L;
            }
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$4;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        }
        _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char);
        buf.val = `${buf.val}${new$2}`;
        _tmp = _decoded_next_string_index;
        continue;
      } else {
        break;
      }
    }
    const _bind$4 = buf.val;
    return new _M0TPC16string10StringView(_bind$4, 0, _bind$4.length);
  } else {
    const first_end = _M0MPC16string10StringView4find(self, old);
    if (first_end === undefined) {
      return self;
    } else {
      const _Some = first_end;
      const _end = _Some;
      let _tmp = self;
      let _tmp$2 = _end;
      while (true) {
        const view = _tmp;
        const end = _tmp$2;
        const seg = _M0MPC16string10StringView12unsafe__view(view, 0, end);
        _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(buf, seg.str, seg.start, seg.end - seg.start | 0);
        buf.val = `${buf.val}${new$2}`;
        if ((end + old_len | 0) <= len) {
          const next_view = _M0MPC16string10StringView12unsafe__view(view, end + old_len | 0, view.end - view.start | 0);
          const _bind = _M0MPC16string10StringView4find(next_view, old);
          if (_bind === undefined) {
            _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(buf, next_view.str, next_view.start, next_view.end - next_view.start | 0);
            break;
          } else {
            const _Some$2 = _bind;
            const _next_end = _Some$2;
            _tmp = next_view;
            _tmp$2 = _next_end;
            continue;
          }
        } else {
          break;
        }
      }
      const _bind = buf.val;
      return new _M0TPC16string10StringView(_bind, 0, _bind.length);
    }
  }
}
function _M0MPC16string6String12replace__all(self, old, new$$) {
  const len = self.length;
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(len);
  const old_len = old.end - old.start | 0;
  const new$2 = _M0MPC16string10StringView9to__owned(new$$);
  if (old_len === 0) {
    buf.val = `${buf.val}${new$2}`;
    const _bind = self.length;
    let _tmp = 0;
    while (true) {
      const _string_index = _tmp;
      if (_string_index < _bind) {
        let _decoded_next_string_index;
        let _decoded_char;
        _L: {
          const _bind$2 = self.charCodeAt(_string_index);
          if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
            const _bind$3 = self.charCodeAt(_string_index + 1 | 0);
            if (_bind$3 >= 56320 && _bind$3 <= 57343) {
              const _tmp$2 = _string_index + 2 | 0;
              const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
              _decoded_next_string_index = _tmp$2;
              _decoded_char = _p;
              break _L;
            } else {
              const _tmp$2 = _string_index + 1 | 0;
              const _p = _bind$2;
              _decoded_next_string_index = _tmp$2;
              _decoded_char = _p;
              break _L;
            }
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        }
        _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char);
        buf.val = `${buf.val}${new$2}`;
        _tmp = _decoded_next_string_index;
        continue;
      } else {
        break;
      }
    }
    return buf.val;
  } else {
    const first_end = _M0MPC16string6String4find(self, old);
    if (first_end === undefined) {
      return self;
    } else {
      const _Some = first_end;
      const _end = _Some;
      let _tmp = new _M0TPC16string10StringView(self, 0, self.length);
      let _tmp$2 = _end;
      while (true) {
        const view = _tmp;
        const end = _tmp$2;
        const seg = _M0MPC16string10StringView12unsafe__view(view, 0, end);
        _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(buf, seg.str, seg.start, seg.end - seg.start | 0);
        buf.val = `${buf.val}${new$2}`;
        if ((end + old_len | 0) <= len) {
          const next_view = _M0MPC16string10StringView12unsafe__view(view, end + old_len | 0, view.end - view.start | 0);
          const _bind = _M0MPC16string10StringView4find(next_view, old);
          if (_bind === undefined) {
            _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(buf, next_view.str, next_view.start, next_view.end - next_view.start | 0);
            break;
          } else {
            const _Some$2 = _bind;
            const _next_end = _Some$2;
            _tmp = next_view;
            _tmp$2 = _next_end;
            continue;
          }
        } else {
          break;
        }
      }
      return buf.val;
    }
  }
}
function _M0MPC14char4Char20is__ascii__uppercase(self) {
  return self >= 65 && self <= 90;
}
function _M0MPC16string10StringView9to__lower(self) {
  const _p = self.str;
  const _p$2 = self.start;
  const _p$3 = self.end;
  let _bind;
  let _tmp = _p$2;
  let _tmp$2 = 0;
  while (true) {
    const _p$4 = _tmp;
    const _p$5 = _tmp$2;
    if (_p$4 < _p$3) {
      let _p$6;
      let _p$7;
      _L: {
        const _p$8 = _p.charCodeAt(_p$4);
        if (_p$8 >= 55296 && _p$8 <= 56319 && (_p$4 + 1 | 0) < _p$3) {
          const _p$9 = _p.charCodeAt(_p$4 + 1 | 0);
          if (_p$9 >= 56320 && _p$9 <= 57343) {
            const _tmp$3 = _p$4 + 2 | 0;
            const _p$10 = (((Math.imul(_p$8 - 55296 | 0, 1024) | 0) + _p$9 | 0) - 56320 | 0) + 65536 | 0;
            _p$6 = _tmp$3;
            _p$7 = _p$10;
            break _L;
          } else {
            const _tmp$3 = _p$4 + 1 | 0;
            const _p$10 = _p$8;
            _p$6 = _tmp$3;
            _p$7 = _p$10;
            break _L;
          }
        } else {
          const _tmp$3 = _p$4 + 1 | 0;
          const _p$9 = _p$8;
          _p$6 = _tmp$3;
          _p$7 = _p$9;
          break _L;
        }
      }
      if (_M0MPC14char4Char20is__ascii__uppercase(_p$7)) {
        _bind = _p$5;
        break;
      }
      _tmp = _p$6;
      const _p$8 = _p$7;
      _tmp$2 = _p$5 + (_p$8 <= 65535 ? 1 : 2) | 0;
      continue;
    } else {
      _bind = undefined;
      break;
    }
  }
  if (_bind === undefined) {
    return self;
  } else {
    const _Some = _bind;
    const _idx = _Some;
    const buf = _M0MPB13StringBuilder21StringBuilder_2einner(self.end - self.start | 0);
    const head = _M0MPC16string10StringView12unsafe__view(self, 0, _idx);
    _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(buf, head.str, head.start, head.end - head.start | 0);
    const _bind$2 = _M0MPC16string10StringView12unsafe__view(self, _idx, self.end - self.start | 0);
    const _bind$3 = _bind$2.str;
    const _bind$4 = _bind$2.start;
    const _bind$5 = _bind$2.end;
    let _tmp$3 = _bind$4;
    while (true) {
      const _string_index = _tmp$3;
      if (_string_index < _bind$5) {
        let _decoded_next_string_index;
        let _decoded_char;
        _L: {
          const _bind$6 = _bind$3.charCodeAt(_string_index);
          if (_bind$6 >= 55296 && _bind$6 <= 56319 && (_string_index + 1 | 0) < _bind$5) {
            const _bind$7 = _bind$3.charCodeAt(_string_index + 1 | 0);
            if (_bind$7 >= 56320 && _bind$7 <= 57343) {
              const _tmp$4 = _string_index + 2 | 0;
              const _p$4 = (((Math.imul(_bind$6 - 55296 | 0, 1024) | 0) + _bind$7 | 0) - 56320 | 0) + 65536 | 0;
              _decoded_next_string_index = _tmp$4;
              _decoded_char = _p$4;
              break _L;
            } else {
              const _tmp$4 = _string_index + 1 | 0;
              const _p$4 = _bind$6;
              _decoded_next_string_index = _tmp$4;
              _decoded_char = _p$4;
              break _L;
            }
          } else {
            const _tmp$4 = _string_index + 1 | 0;
            const _p$4 = _bind$6;
            _decoded_next_string_index = _tmp$4;
            _decoded_char = _p$4;
            break _L;
          }
        }
        if (_M0MPC14char4Char20is__ascii__uppercase(_decoded_char)) {
          _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char + 32 | 0);
        } else {
          _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char);
        }
        _tmp$3 = _decoded_next_string_index;
        continue;
      } else {
        break;
      }
    }
    const _bind$6 = buf.val;
    return new _M0TPC16string10StringView(_bind$6, 0, _bind$6.length);
  }
}
function _M0MPC16string10StringView3get(self, idx) {
  return idx >= 0 && idx < (self.end - self.start | 0) ? self.str.charCodeAt(self.start + idx | 0) : -1;
}
function _M0MPC16string10StringView9get__char(self, idx) {
  if (idx >= 0 && idx < (self.end - self.start | 0)) {
    const c = self.str.charCodeAt(self.start + idx | 0);
    if (c >= 55296 && c <= 56319) {
      if ((idx + 1 | 0) < (self.end - self.start | 0)) {
        const next = self.str.charCodeAt(self.start + (idx + 1 | 0) | 0);
        return next >= 56320 && next <= 57343 ? _M0FPB32code__point__of__surrogate__pair(c, next) : -1;
      } else {
        return -1;
      }
    } else {
      return c >= 56320 && c <= 57343 ? -1 : c;
    }
  } else {
    return -1;
  }
}
function _M0IPC16string6StringPB12ToStringView16to__string__view(self) {
  return new _M0TPC16string10StringView(self, 0, self.length);
}
function _M0FPB19join__string__viewsGsE(parts, separator) {
  if ((parts.end - parts.start | 0) === 0) {
    return "";
  } else {
    if ((parts.end - parts.start | 0) === 1) {
      const _one = parts.buf[parts.start];
      return _M0MPC16string10StringView9to__owned(_M0IPC16string6StringPB12ToStringView16to__string__view(_one));
    } else {
      const _first = parts.buf[parts.start];
      const _x_buf = parts.buf;
      const _x_start = 1 + parts.start | 0;
      const _x_end = parts.end;
      const separator$2 = _M0MPC16string10StringView9to__owned(separator);
      let result = _M0MPC16string10StringView9to__owned(_M0IPC16string6StringPB12ToStringView16to__string__view(_first));
      const _bind = _x_end - _x_start | 0;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind) {
          const part = _x_buf[_x_start + _ | 0];
          result = `${result}${separator$2}`;
          result = `${result}${_M0MPC16string10StringView9to__owned(_M0IPC16string6StringPB12ToStringView16to__string__view(part))}`;
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return result;
    }
  }
}
function _M0IPC13int3IntPB4Show10to__string(self) {
  return _M0MPC13int3Int18to__string_2einner(self, 10);
}
function _M0MPC15array5Array20unsafe__make__uninitGRPC14json4JsonE(len) {
  return new _M0TPB5ArrayGRPC14json4JsonE(new Array(len), len);
}
function _M0MPC15array5Array20unsafe__make__uninitGiE(len) {
  return new _M0TPB5ArrayGiE(new Array(len), len);
}
function _M0MPC15array9ArrayView4joinGsE(self, separator) {
  return _M0FPB19join__string__viewsGsE(self, separator);
}
function _M0IPC16option6OptionPB2Eq5equalGcE(self, other) {
  if (self === -1) {
    return other === -1;
  } else {
    const _Some = self;
    const _x = _Some;
    if (other === -1) {
      return false;
    } else {
      const _Some$2 = other;
      const _y = _Some$2;
      return _x === _y;
    }
  }
}
function _M0MPC16option6Option10unwrap__orGRPC16string10StringViewE(self, default$$) {
  if (self === undefined) {
    return default$$;
  } else {
    const _Some = self;
    const _t = _Some;
    return _t;
  }
}
function _M0MPC16option6Option10unwrap__orGcE(self, default$$) {
  if (self === -1) {
    return default$$;
  } else {
    const _Some = self;
    const _t = _Some;
    return _t;
  }
}
function _M0MPC16option6Option10unwrap__orGiE(self, default$$) {
  if (self === undefined) {
    return default$$;
  } else {
    const _Some = self;
    const _t = _Some;
    return _t;
  }
}
function _M0MPC16option6Option3mapGRPC16string10StringViewsE(self, f) {
  if (self === undefined) {
    return undefined;
  } else {
    const _Some = self;
    const _t = _Some;
    return f(_t);
  }
}
function _M0FPB21calc__grow__threshold(capacity) {
  return (Math.imul(capacity / 16 | 0, 13) | 0) + ((Math.imul(capacity % 16 | 0, 13) | 0) / 16 | 0) | 0;
}
function _M0MPC13int3Int20next__power__of__two(self) {
  if (self >= 0) {
    if (self <= 1) {
      return 1;
    }
    if (self > 1073741824) {
      return 1073741824;
    }
    return (2147483647 >> (Math.clz32(self - 1 | 0) - 1 | 0)) + 1 | 0;
  } else {
    return $panic();
  }
}
function _M0FPB8new__mapGsRPC14json4JsonE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind = capacity$2 - 1 | 0;
  const _bind$2 = _M0FPB21calc__grow__threshold(capacity$2);
  const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$4 = undefined;
  return new _M0TPB3MapGsRPC14json4JsonE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
}
function _M0FPB8new__mapGiuE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind = capacity$2 - 1 | 0;
  const _bind$2 = _M0FPB21calc__grow__threshold(capacity$2);
  const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$4 = undefined;
  return new _M0TPB3MapGiuE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
}
function _M0FPB21capacity__for__length(length) {
  if (length <= _M0FPB21calc__grow__threshold(1073741824)) {
    let capacity = _M0MPC13int3Int20next__power__of__two(length);
    if (length > _M0FPB21calc__grow__threshold(capacity)) {
      capacity = Math.imul(capacity, 2) | 0;
    }
    return capacity;
  } else {
    return $panic("Map capacity overflow");
  }
}
function _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry) {
  const _bind = self.tail;
  if (_bind === -1) {
    self.head = entry;
  } else {
    const _tmp = self.entries;
    const _p = _bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob();
    let _tmp$2;
    if (_p === undefined) {
      _tmp$2 = $panic();
    } else {
      const _p$2 = _p;
      _tmp$2 = _p$2;
    }
    _tmp$2.next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPB3Map20add__entry__to__tailGiuE(self, idx, entry) {
  const _bind = self.tail;
  if (_bind === -1) {
    self.head = entry;
  } else {
    const _tmp = self.entries;
    const _p = _bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob();
    let _tmp$2;
    if (_p === undefined) {
      _tmp$2 = $panic();
    } else {
      const _p$2 = _p;
      _tmp$2 = _p$2;
    }
    _tmp$2.next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPB3Map10set__entryGsRPC14json4JsonE(self, entry, new_idx) {
  const _bind = entry.next;
  if (_bind === undefined) {
    self.tail = new_idx;
  } else {
    const _Some = _bind;
    const _next = _Some;
    _next.prev = new_idx;
  }
  self.entries[new_idx] = entry;
}
function _M0MPB3Map10set__entryGiuE(self, entry, new_idx) {
  const _bind = entry.next;
  if (_bind === undefined) {
    self.tail = new_idx;
  } else {
    const _Some = _bind;
    const _next = _Some;
    _next.prev = new_idx;
  }
  self.entries[new_idx] = entry;
}
function _M0MPB3Map10push__awayGsRPC14json4JsonE(self, idx, entry) {
  let _tmp = entry.psl + 1 | 0;
  let _tmp$2 = idx + 1 & self.capacity_mask;
  let _tmp$3 = entry;
  while (true) {
    const psl = _tmp;
    const idx$2 = _tmp$2;
    const entry$2 = _tmp$3;
    const _bind = self.entries[idx$2];
    if (_bind === undefined) {
      entry$2.psl = psl;
      _M0MPB3Map10set__entryGsRPC14json4JsonE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGsRPC14json4JsonE(self, entry$2, idx$2);
        _tmp = _curr_entry.psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        _tmp$3 = _curr_entry;
        continue;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map10push__awayGiuE(self, idx, entry) {
  let _tmp = entry.psl + 1 | 0;
  let _tmp$2 = idx + 1 & self.capacity_mask;
  let _tmp$3 = entry;
  while (true) {
    const psl = _tmp;
    const idx$2 = _tmp$2;
    const entry$2 = _tmp$3;
    const _bind = self.entries[idx$2];
    if (_bind === undefined) {
      entry$2.psl = psl;
      _M0MPB3Map10set__entryGiuE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGiuE(self, entry$2, idx$2);
        _tmp = _curr_entry.psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        _tmp$3 = _curr_entry;
        continue;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map20rehash__place__entryGsRPC14json4JsonE(self, outer) {
  const hash = outer.hash;
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      outer.psl = psl;
      outer.prev = self.tail;
      _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPB3Map10push__awayGsRPC14json4JsonE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, outer);
        return undefined;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map20rehash__place__entryGiuE(self, outer) {
  const hash = outer.hash;
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      outer.psl = psl;
      outer.prev = self.tail;
      _M0MPB3Map20add__entry__to__tailGiuE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPB3Map10push__awayGiuE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGiuE(self, idx, outer);
        return undefined;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map4growGsRPC14json4JsonE(self) {
  const old_head = self.head;
  const new_capacity = self.capacity << 1;
  self.entries = $make_array_len_and_init(new_capacity, undefined);
  self.capacity = new_capacity;
  self.capacity_mask = new_capacity - 1 | 0;
  self.grow_at = _M0FPB21calc__grow__threshold(self.capacity);
  self.size = 0;
  self.head = undefined;
  self.tail = -1;
  let _tmp = old_head;
  while (true) {
    const x = _tmp;
    if (x === undefined) {
      return;
    } else {
      const _Some = x;
      const _e = _Some;
      const next_in_chain = _e.next;
      _e.next = undefined;
      _M0MPB3Map20rehash__place__entryGsRPC14json4JsonE(self, _e);
      _tmp = next_in_chain;
      continue;
    }
  }
}
function _M0MPB3Map4growGiuE(self) {
  const old_head = self.head;
  const new_capacity = self.capacity << 1;
  self.entries = $make_array_len_and_init(new_capacity, undefined);
  self.capacity = new_capacity;
  self.capacity_mask = new_capacity - 1 | 0;
  self.grow_at = _M0FPB21calc__grow__threshold(self.capacity);
  self.size = 0;
  self.head = undefined;
  self.tail = -1;
  let _tmp = old_head;
  while (true) {
    const x = _tmp;
    if (x === undefined) {
      return;
    } else {
      const _Some = x;
      const _e = _Some;
      const next_in_chain = _e.next;
      _e.next = undefined;
      _M0MPB3Map20rehash__place__entryGiuE(self, _e);
      _tmp = next_in_chain;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsRPC14json4JsonE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGsRPC14json4JsonE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsRPC14json4JsonE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGsRPC14json4JsonE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGsRPC14json4JsonE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsRPC14json4JsonE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGiuE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGiuE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGiuE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGiuE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGiuE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGiuE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGiuE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGiuE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3setGsRPC14json4JsonE(self, key, value) {
  _M0MPB3Map15set__with__hashGsRPC14json4JsonE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3setGiuE(self, key, value) {
  _M0MPB3Map15set__with__hashGiuE(self, key, value, _M0IPC13int3IntPB4Hash4hash(key));
}
function _M0MPB3Map3MapGsRPC14json4JsonE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGsRPC14json4JsonE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsRPC14json4JsonE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGiuE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGiuE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGiuE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map8containsGsRPC14json4JsonE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return false;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return true;
      }
      if (i > _entry.psl) {
        return false;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map13remove__entryGiuE(self, entry) {
  const _bind = entry.prev;
  if (_bind === -1) {
    self.head = entry.next;
  } else {
    const _tmp = self.entries;
    const _p = _bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob();
    let _tmp$2;
    if (_p === undefined) {
      _tmp$2 = $panic();
    } else {
      const _p$2 = _p;
      _tmp$2 = _p$2;
    }
    _tmp$2.next = entry.next;
  }
  const _bind$2 = entry.next;
  if (_bind$2 === undefined) {
    self.tail = entry.prev;
    return;
  } else {
    const _Some = _bind$2;
    const _next = _Some;
    _next.prev = entry.prev;
    return;
  }
}
function _M0MPB3Map11shift__backGiuE(self, idx) {
  let _tmp = idx;
  while (true) {
    const cur = _tmp;
    const next = cur + 1 & self.capacity_mask;
    _L: {
      const _bind = self.entries[next];
      if (_bind === undefined) {
        break _L;
      } else {
        const _Some = _bind;
        const _x = _Some;
        const _x$2 = _x.psl;
        if (_x$2 === 0) {
          break _L;
        } else {
          _x.psl = _x.psl - 1 | 0;
          _M0MPB3Map10set__entryGiuE(self, _x, cur);
          _tmp = next;
          continue;
        }
      }
    }
    self.entries[cur] = undefined;
    return;
  }
}
function _M0MPB3Map18remove__with__hashGiuE(self, key, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        _M0MPB3Map13remove__entryGiuE(self, _entry);
        _M0MPB3Map11shift__backGiuE(self, idx);
        self.size = self.size - 1 | 0;
        return;
      }
      if (i > _entry.psl) {
        return;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map6removeGiuE(self, key) {
  _M0MPB3Map18remove__with__hashGiuE(self, key, _M0IPC13int3IntPB4Hash4hash(key));
}
function _M0MPB3Map4iterGsRPC14json4JsonE(self) {
  const curr_entry = new _M0TPB8MutLocalGORPB5EntryGsRPC14json4JsonEE(self.head);
  const len = self.size;
  const remaining = new _M0TPB8MutLocalGiE(len);
  return _M0MPB4Iter4IterGUsRPC14json4JsonEE(() => {
    _L: {
      if (remaining.val > 0) {
        const _bind = curr_entry.val;
        if (_bind === undefined) {
          break _L;
        } else {
          const _Some = _bind;
          const _x = _Some;
          const _key = _x.key;
          const _value = _x.value;
          const _next = _x.next;
          curr_entry.val = _next;
          remaining.val = remaining.val - 1 | 0;
          return { _0: _key, _1: _value };
        }
      } else {
        break _L;
      }
    }
    return undefined;
  }, len);
}
function _M0MPB3Map4keysGiuE(self) {
  const curr_entry = new _M0TPB8MutLocalGORPB5EntryGiuEE(self.head);
  const len = self.size;
  const remaining = new _M0TPB8MutLocalGiE(len);
  return _M0MPB4Iter4IterGiE(() => {
    _L: {
      if (remaining.val > 0) {
        const _bind = curr_entry.val;
        if (_bind === undefined) {
          break _L;
        } else {
          const _Some = _bind;
          const _x = _Some;
          const _key = _x.key;
          const _next = _x.next;
          curr_entry.val = _next;
          remaining.val = remaining.val - 1 | 0;
          return _key;
        }
      } else {
        break _L;
      }
    }
    return undefined;
  }, len);
}
function _M0MPB4Iter6filterGRPC16string10StringViewE(self, f) {
  return _M0MPB4Iter4IterGUsRPC14json4JsonEE(() => {
    while (true) {
      const _bind = _M0MPB4Iter4nextGUsRPC14json4JsonEE(self);
      if (_bind === undefined) {
        return undefined;
      } else {
        const _Some = _bind;
        const _x = _Some;
        if (f(_x)) {
          return _x;
        }
        continue;
      }
    }
  }, undefined);
}
function _M0IPC16string6StringPB4Hash4hash(self) {
  let acc = (_M0FPB4seed >>> 0) + (374761393 >>> 0) | 0;
  const _bind = self.length;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const cu = self.charCodeAt(_);
      acc = (acc >>> 0) + (4 >>> 0) | 0;
      acc = _M0FPB13consume4__acc(acc, cu);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return _M0FPB13finalize__acc(acc);
}
function _M0IPC13int3IntPB4Hash4hash(self) {
  const acc = (((_M0FPB4seed >>> 0) + (374761393 >>> 0) | 0) >>> 0) + (4 >>> 0) | 0;
  return _M0FPB13finalize__acc(_M0FPB13consume4__acc(acc, self));
}
function _M0MPC16double6Double7to__int(self) {
  return self !== self ? 0 : self >= 2147483647 ? 2147483647 : self <= -2147483648 ? -2147483648 : self | 0;
}
function _M0MPC16double6Double5floor(_tmp) {
  return Math.floor(_tmp);
}
function _M0IPC16double6DoublePB4Show10to__string(self) {
  return String(self);
}
function _M0MPC15array12MutArrayView4swapGRP25FZJJJ9cuesplice11RetimeEventE(arr, i, j) {
  const temp = arr.buf[arr.start + i | 0];
  arr.buf[arr.start + i | 0] = arr.buf[arr.start + j | 0];
  arr.buf[arr.start + j | 0] = temp;
}
function _M0MPC15array12MutArrayView5sliceGRP25FZJJJ9cuesplice11RetimeEventE(arr, start, end) {
  const _bind = arr.end - arr.start | 0;
  if (start < 0 || (start > end || end > _bind)) {
    $panic();
  }
  return new _M0TPB12MutArrayViewGRP25FZJJJ9cuesplice11RetimeEventE(arr.buf, start + arr.start | 0, end + arr.start | 0);
}
function _M0MPC15array12MutArrayView14rev__in__placeGRP25FZJJJ9cuesplice11RetimeEventE(arr) {
  const len = arr.end - arr.start | 0;
  const mid_len = len / 2 | 0;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < mid_len) {
      const j = (len - i | 0) - 1 | 0;
      const temp = arr.buf[arr.start + i | 0];
      arr.buf[arr.start + i | 0] = arr.buf[arr.start + j | 0];
      arr.buf[arr.start + j | 0] = temp;
      _tmp = i + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB17fixed__get__limit(len) {
  let _tmp = len;
  let _tmp$2 = 0;
  while (true) {
    const len$2 = _tmp;
    const limit = _tmp$2;
    if (len$2 > 0) {
      _tmp = len$2 / 2 | 0;
      _tmp$2 = limit + 1 | 0;
      continue;
    } else {
      return limit;
    }
  }
}
function _M0FPB23fixed__bubble__sort__byGRP25FZJJJ9cuesplice11RetimeEventE(arr, cmp) {
  const _bind = arr.end - arr.start | 0;
  let _tmp = 1;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      let _tmp$2 = i;
      while (true) {
        const j = _tmp$2;
        if (j > 0 && cmp(arr.buf[arr.start + (j - 1 | 0) | 0], arr.buf[arr.start + j | 0]) > 0) {
          _M0MPC15array12MutArrayView4swapGRP25FZJJJ9cuesplice11RetimeEventE(arr, j, j - 1 | 0);
          _tmp$2 = j - 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB24fixed__choose__pivot__byN7sort__2S1615GRP25FZJJJ9cuesplice11RetimeEventE(arr, cmp, swaps, a, b) {
  if (cmp(arr.buf[arr.start + a | 0], arr.buf[arr.start + b | 0]) > 0) {
    _M0MPC15array12MutArrayView4swapGRP25FZJJJ9cuesplice11RetimeEventE(arr, a, b);
    swaps.val = swaps.val + 1 | 0;
    return;
  } else {
    return;
  }
}
function _M0FPB24fixed__choose__pivot__byN7sort__3S1616GRP25FZJJJ9cuesplice11RetimeEventE(arr, cmp, swaps, a, b, c) {
  _M0FPB24fixed__choose__pivot__byN7sort__2S1615GRP25FZJJJ9cuesplice11RetimeEventE(arr, cmp, swaps, a, b);
  _M0FPB24fixed__choose__pivot__byN7sort__2S1615GRP25FZJJJ9cuesplice11RetimeEventE(arr, cmp, swaps, b, c);
  _M0FPB24fixed__choose__pivot__byN7sort__2S1615GRP25FZJJJ9cuesplice11RetimeEventE(arr, cmp, swaps, a, b);
}
function _M0FPB24fixed__choose__pivot__byGRP25FZJJJ9cuesplice11RetimeEventE(arr, cmp) {
  const len = arr.end - arr.start | 0;
  const swaps = new _M0TPB8MutLocalGiE(0);
  const b = Math.imul(len / 4 | 0, 2) | 0;
  if (len >= 8) {
    const a = Math.imul(len / 4 | 0, 1) | 0;
    const c = Math.imul(len / 4 | 0, 3) | 0;
    if (len > 50) {
      _M0FPB24fixed__choose__pivot__byN7sort__3S1616GRP25FZJJJ9cuesplice11RetimeEventE(arr, cmp, swaps, a - 1 | 0, a, a + 1 | 0);
      _M0FPB24fixed__choose__pivot__byN7sort__3S1616GRP25FZJJJ9cuesplice11RetimeEventE(arr, cmp, swaps, b - 1 | 0, b, b + 1 | 0);
      _M0FPB24fixed__choose__pivot__byN7sort__3S1616GRP25FZJJJ9cuesplice11RetimeEventE(arr, cmp, swaps, c - 1 | 0, c, c + 1 | 0);
    }
    _M0FPB24fixed__choose__pivot__byN7sort__3S1616GRP25FZJJJ9cuesplice11RetimeEventE(arr, cmp, swaps, a, b, c);
  }
  if (swaps.val === 12) {
    _M0MPC15array12MutArrayView14rev__in__placeGRP25FZJJJ9cuesplice11RetimeEventE(arr);
    return { _0: (len - b | 0) - 1 | 0, _1: true };
  } else {
    return { _0: b, _1: swaps.val === 0 };
  }
}
function _M0FPB21fixed__sift__down__byGRP25FZJJJ9cuesplice11RetimeEventE(arr, index, cmp) {
  const len = arr.end - arr.start | 0;
  const half = len / 2 | 0;
  let _tmp = index;
  while (true) {
    const index$2 = _tmp;
    if (index$2 < half) {
      const left = (Math.imul(index$2, 2) | 0) + 1 | 0;
      const right = left + 1 | 0;
      const child = right < len && cmp(arr.buf[arr.start + left | 0], arr.buf[arr.start + right | 0]) < 0 ? right : left;
      if (cmp(arr.buf[arr.start + index$2 | 0], arr.buf[arr.start + child | 0]) >= 0) {
        return undefined;
      }
      _M0MPC15array12MutArrayView4swapGRP25FZJJJ9cuesplice11RetimeEventE(arr, index$2, child);
      _tmp = child;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB21fixed__heap__sort__byGRP25FZJJJ9cuesplice11RetimeEventE(arr, cmp) {
  const len = arr.end - arr.start | 0;
  const _bind = len / 2 | 0;
  let _tmp = _bind - 1 | 0;
  let _tmp$2 = _bind > 0;
  while (true) {
    const i = _tmp;
    const _more = _tmp$2;
    if (_more) {
      _M0FPB21fixed__sift__down__byGRP25FZJJJ9cuesplice11RetimeEventE(arr, i, cmp);
      _tmp = i - 1 | 0;
      _tmp$2 = i > 0;
      continue;
    } else {
      break;
    }
  }
  let _tmp$3 = len - 1 | 0;
  let _tmp$4 = len > 1;
  while (true) {
    const i = _tmp$3;
    const _more = _tmp$4;
    if (_more) {
      _M0MPC15array12MutArrayView4swapGRP25FZJJJ9cuesplice11RetimeEventE(arr, 0, i);
      _M0FPB21fixed__sift__down__byGRP25FZJJJ9cuesplice11RetimeEventE(_M0MPC15array12MutArrayView5sliceGRP25FZJJJ9cuesplice11RetimeEventE(arr, 0, i), 0, cmp);
      _tmp$3 = i - 1 | 0;
      _tmp$4 = i > 1;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB20fixed__partition__byGRP25FZJJJ9cuesplice11RetimeEventE(arr, cmp, pivot_index) {
  _M0MPC15array12MutArrayView4swapGRP25FZJJJ9cuesplice11RetimeEventE(arr, pivot_index, (arr.end - arr.start | 0) - 1 | 0);
  const pivot = arr.buf[arr.start + ((arr.end - arr.start | 0) - 1 | 0) | 0];
  const _bind = (arr.end - arr.start | 0) - 1 | 0;
  let _tmp = 0;
  let _tmp$2 = 0;
  let _tmp$3 = true;
  while (true) {
    const j = _tmp;
    const i = _tmp$2;
    const partitioned = _tmp$3;
    if (j < _bind) {
      if (cmp(arr.buf[arr.start + j | 0], pivot) < 0) {
        if (i !== j) {
          _M0MPC15array12MutArrayView4swapGRP25FZJJJ9cuesplice11RetimeEventE(arr, i, j);
          _tmp = j + 1 | 0;
          _tmp$2 = i + 1 | 0;
          _tmp$3 = false;
          continue;
        } else {
          _tmp = j + 1 | 0;
          _tmp$2 = i + 1 | 0;
          continue;
        }
      } else {
        _tmp = j + 1 | 0;
        continue;
      }
    } else {
      _M0MPC15array12MutArrayView4swapGRP25FZJJJ9cuesplice11RetimeEventE(arr, i, (arr.end - arr.start | 0) - 1 | 0);
      return { _0: i, _1: partitioned };
    }
  }
}
function _M0FPB28fixed__try__bubble__sort__byGRP25FZJJJ9cuesplice11RetimeEventE(arr, cmp) {
  const _bind = arr.end - arr.start | 0;
  let _tmp = 1;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp;
    const tries = _tmp$2;
    if (i < _bind) {
      let sorted;
      let _tmp$3 = i;
      let _tmp$4 = true;
      while (true) {
        const j = _tmp$3;
        const sorted$2 = _tmp$4;
        if (j > 0 && cmp(arr.buf[arr.start + (j - 1 | 0) | 0], arr.buf[arr.start + j | 0]) > 0) {
          _M0MPC15array12MutArrayView4swapGRP25FZJJJ9cuesplice11RetimeEventE(arr, j, j - 1 | 0);
          _tmp$3 = j - 1 | 0;
          _tmp$4 = false;
          continue;
        } else {
          sorted = sorted$2;
          break;
        }
      }
      if (!sorted) {
        const tries$2 = tries + 1 | 0;
        if (tries$2 > 8) {
          return false;
        }
        _tmp = i + 1 | 0;
        _tmp$2 = tries$2;
        continue;
      } else {
        _tmp = i + 1 | 0;
        continue;
      }
    } else {
      return true;
    }
  }
}
function _M0FPB22fixed__quick__sort__byGRP25FZJJJ9cuesplice11RetimeEventE(arr, cmp, pred, limit) {
  let _tmp = limit;
  let _tmp$2 = arr;
  let _tmp$3 = pred;
  let _tmp$4 = true;
  let _tmp$5 = true;
  while (true) {
    const limit$2 = _tmp;
    const arr$2 = _tmp$2;
    const pred$2 = _tmp$3;
    const was_partitioned = _tmp$4;
    const balanced = _tmp$5;
    const len = arr$2.end - arr$2.start | 0;
    if (len <= 16) {
      if (len >= 2) {
        _M0FPB23fixed__bubble__sort__byGRP25FZJJJ9cuesplice11RetimeEventE(arr$2, cmp);
      }
      return undefined;
    }
    if (limit$2 === 0) {
      _M0FPB21fixed__heap__sort__byGRP25FZJJJ9cuesplice11RetimeEventE(arr$2, cmp);
      return undefined;
    }
    const _bind = _M0FPB24fixed__choose__pivot__byGRP25FZJJJ9cuesplice11RetimeEventE(arr$2, cmp);
    const _pivot_index = _bind._0;
    const _likely_sorted = _bind._1;
    if (was_partitioned && (balanced && _likely_sorted)) {
      if (_M0FPB28fixed__try__bubble__sort__byGRP25FZJJJ9cuesplice11RetimeEventE(arr$2, cmp)) {
        return undefined;
      }
    }
    const _bind$2 = _M0FPB20fixed__partition__byGRP25FZJJJ9cuesplice11RetimeEventE(arr$2, cmp, _pivot_index);
    const _pivot = _bind$2._0;
    const _partitioned = _bind$2._1;
    const _p = len - _pivot | 0;
    const balanced$2 = (_pivot > _p ? _p : _pivot) >= (len / 8 | 0);
    const limit$3 = !balanced$2 ? limit$2 - 1 | 0 : limit$2;
    if (pred$2 === undefined) {
    } else {
      const _Some = pred$2;
      const _p$2 = _Some;
      if (cmp(_p$2, arr$2.buf[arr$2.start + _pivot | 0]) === 0) {
        let i;
        let _tmp$6 = _pivot;
        while (true) {
          const i$2 = _tmp$6;
          if (i$2 < len && cmp(_p$2, arr$2.buf[arr$2.start + i$2 | 0]) === 0) {
            _tmp$6 = i$2 + 1 | 0;
            continue;
          } else {
            i = i$2;
            break;
          }
        }
        _tmp = limit$3;
        _tmp$2 = _M0MPC15array12MutArrayView5sliceGRP25FZJJJ9cuesplice11RetimeEventE(arr$2, i, len);
        _tmp$4 = _partitioned;
        _tmp$5 = balanced$2;
        continue;
      }
    }
    const left = _M0MPC15array12MutArrayView5sliceGRP25FZJJJ9cuesplice11RetimeEventE(arr$2, 0, _pivot);
    const right = _M0MPC15array12MutArrayView5sliceGRP25FZJJJ9cuesplice11RetimeEventE(arr$2, _pivot + 1 | 0, len);
    if ((left.end - left.start | 0) < (right.end - right.start | 0)) {
      _M0FPB22fixed__quick__sort__byGRP25FZJJJ9cuesplice11RetimeEventE(left, cmp, pred$2, limit$3);
      _tmp = limit$3;
      _tmp$2 = right;
      _tmp$3 = arr$2.buf[arr$2.start + _pivot | 0];
      _tmp$4 = _partitioned;
      _tmp$5 = balanced$2;
      continue;
    } else {
      _M0FPB22fixed__quick__sort__byGRP25FZJJJ9cuesplice11RetimeEventE(right, cmp, arr$2.buf[arr$2.start + _pivot | 0], limit$3);
      _tmp = limit$3;
      _tmp$2 = left;
      _tmp$4 = _partitioned;
      _tmp$5 = balanced$2;
      continue;
    }
  }
}
function _M0MPC15array12MutArrayView8sort__byGRP25FZJJJ9cuesplice11RetimeEventE(self, cmp) {
  _M0FPB22fixed__quick__sort__byGRP25FZJJJ9cuesplice11RetimeEventE(self, cmp, undefined, _M0FPB17fixed__get__limit(self.end - self.start | 0));
}
function _M0MPC15array5Array8sort__byGRP25FZJJJ9cuesplice11RetimeEventE(self, cmp) {
  const _bind = self.len;
  _M0MPC15array12MutArrayView8sort__byGRP25FZJJJ9cuesplice11RetimeEventE(new _M0TPB12MutArrayViewGRP25FZJJJ9cuesplice11RetimeEventE(self.buf, 0, _bind), cmp);
}
function _M0MPC15array5Array12unsafe__blitGRP25FZJJJ9cuesplice3CueE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRPC16string10StringViewEE(dst.buf, dst_offset, src.buf, src_offset, len);
}
function _M0MPC15array5Array4makeGiE(len, elem) {
  const arr = _M0MPC15array5Array20unsafe__make__uninitGiE(len);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < len) {
      arr.buf[i] = elem;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return arr;
}
function _M0MPC15array5Array3popGRPC14json10WriteFrameE(self) {
  const len = self.len;
  if (len === 0) {
    return undefined;
  } else {
    const index = len - 1 | 0;
    const v = self.buf[index];
    self.len = index;
    return v;
  }
}
function _M0MPC15array5Array4copyGRP25FZJJJ9cuesplice3CueE(self) {
  const len = self.len;
  if (len === 0) {
    return new _M0TPB5ArrayGRP25FZJJJ9cuesplice3CueE([], 0);
  }
  const arr = _M0MPC15array5Array20unsafe__make__uninitGRPC14json4JsonE(len);
  _M0MPC15array5Array12unsafe__blitGRP25FZJJJ9cuesplice3CueE(arr, 0, self, 0, len);
  return arr;
}
function _M0MPC15array5Array8containsGRPC16string10StringViewE(self, value) {
  const _bind = self.len;
  const _bind$2 = self.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const v = _bind$2[_];
      if (_M0IPC16string10StringViewPB2Eq5equal(v, value)) {
        return true;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      return false;
    }
  }
}
function _M0MPC15array5Array4joinGsE(self, separator) {
  return _M0MPC15array9ArrayView4joinGsE(new _M0TPB9ArrayViewGsE(self.buf, 0, self.len), separator);
}
function _M0FPC28internal7strconv10range__errGuE() {
  return new _M0DTPC16result6ResultGuRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv15range__err__str));
}
function _M0FPC28internal7strconv11syntax__errGRPC16string10StringViewE() {
  return new _M0DTPC16result6ResultGRPC16string10StringViewRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv16syntax__err__str));
}
function _M0FPC28internal7strconv11syntax__errGORPC28internal7strconv6NumberE() {
  return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv16syntax__err__str));
}
function _M0FPC28internal7strconv11syntax__errGuE() {
  return new _M0DTPC16result6ResultGuRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv16syntax__err__str));
}
function _M0FPC28internal7strconv11syntax__errGdE() {
  return new _M0DTPC16result6ResultGdRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv16syntax__err__str));
}
function _M0EPC16string10StringViewPC28internal7strconv12fold__digitsGlE(self, init, f) {
  let _tmp = self;
  let _tmp$2 = init;
  let _tmp$3 = 0;
  while (true) {
    const str = _tmp;
    const ret = _tmp$2;
    const len = _tmp$3;
    _L: {
      if ((str.end - str.start | 0) >= 1) {
        const _x = str.str.charCodeAt(str.start);
        if (_x >= 48 && _x <= 57) {
          const _x$2 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
          _tmp = _x$2;
          _tmp$2 = f(_x - 48 | 0, ret);
          _tmp$3 = len + 1 | 0;
          continue;
        } else {
          if (_x === 95) {
            const _x$2 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
            _tmp = _x$2;
            continue;
          } else {
            break _L;
          }
        }
      } else {
        break _L;
      }
    }
    return { _0: str, _1: ret, _2: len };
  }
}
function _M0FPC28internal7strconv13parse__digits(s, x) {
  return _M0EPC16string10StringViewPC28internal7strconv12fold__digitsGlE(s, x, (digit, acc) => BigInt.asUintN(64, BigInt.asUintN(64, acc * 10n) + BigInt.asUintN(64, BigInt(digit >>> 0))));
}
function _M0FPC28internal7strconv20try__parse__19digits(s, x) {
  let _tmp = s;
  let _tmp$2 = x;
  let _tmp$3 = 0;
  while (true) {
    const s$2 = _tmp;
    const x$2 = _tmp$2;
    const len = _tmp$3;
    let s$3;
    _L: {
      if ((s$2.end - s$2.start | 0) >= 1) {
        const _x = s$2.str.charCodeAt(s$2.start);
        if (_x >= 48 && _x <= 57) {
          const _x$2 = new _M0TPC16string10StringView(s$2.str, s$2.start + 1 | 0, s$2.end);
          if (BigInt.asUintN(64, x$2) < BigInt.asUintN(64, _M0FPC28internal7strconv17min__19digit__int)) {
            _tmp = _x$2;
            _tmp$2 = BigInt.asUintN(64, BigInt.asUintN(64, x$2 * 10n) + BigInt.asUintN(64, BigInt((_x - 48 | 0) >>> 0)));
            _tmp$3 = len + 1 | 0;
            continue;
          } else {
            s$3 = s$2;
            break _L;
          }
        } else {
          if (_x === 95) {
            const _x$2 = new _M0TPC16string10StringView(s$2.str, s$2.start + 1 | 0, s$2.end);
            _tmp = _x$2;
            continue;
          } else {
            s$3 = s$2;
            break _L;
          }
        }
      } else {
        s$3 = s$2;
        break _L;
      }
    }
    return { _0: s$3, _1: x$2, _2: len };
  }
}
function _M0FPC28internal7strconv17parse__scientific(s) {
  let s$2 = s;
  let neg_exp = false;
  let rest;
  let ch;
  _L: {
    _L$2: {
      const _bind = s$2;
      if ((_bind.end - _bind.start | 0) >= 1) {
        const _x = _bind.str.charCodeAt(_bind.start);
        switch (_x) {
          case 43: {
            const _x$2 = new _M0TPC16string10StringView(_bind.str, _bind.start + 1 | 0, _bind.end);
            rest = _x$2;
            ch = _x;
            break _L$2;
          }
          case 45: {
            const _x$3 = new _M0TPC16string10StringView(_bind.str, _bind.start + 1 | 0, _bind.end);
            rest = _x$3;
            ch = _x;
            break _L$2;
          }
        }
      }
      break _L;
    }
    neg_exp = ch === 45;
    s$2 = rest;
  }
  _L$2: {
    const _bind = s$2;
    if ((_bind.end - _bind.start | 0) >= 1) {
      const _x = _bind.str.charCodeAt(_bind.start);
      if (_x >= 48 && _x <= 57) {
        const _bind$2 = _M0EPC16string10StringViewPC28internal7strconv12fold__digitsGlE(s$2, _M0FPC28internal7strconv17parse__scientificN8exp__numS2075, (digit, exp_num) => BigInt.asIntN(64, exp_num) < BigInt.asIntN(64, 65536n) ? BigInt.asUintN(64, BigInt.asUintN(64, 10n * exp_num) + BigInt.asUintN(64, BigInt(digit))) : exp_num);
        const _s = _bind$2._0;
        const _exp_num = _bind$2._1;
        return neg_exp ? { _0: _s, _1: BigInt.asUintN(64, -_exp_num) } : { _0: _s, _1: _exp_num };
      } else {
        break _L$2;
      }
    } else {
      break _L$2;
    }
  }
  return undefined;
}
function _M0FPC28internal7strconv13parse__number(s) {
  let s$2;
  let negative;
  _L: {
    let rest;
    _L$2: {
      if ((s.end - s.start | 0) >= 1) {
        const _x = s.str.charCodeAt(s.start);
        switch (_x) {
          case 45: {
            const _x$2 = new _M0TPC16string10StringView(s.str, s.start + 1 | 0, s.end);
            s$2 = _x$2;
            negative = true;
            break _L;
          }
          case 43: {
            const _x$3 = new _M0TPC16string10StringView(s.str, s.start + 1 | 0, s.end);
            rest = _x$3;
            break _L$2;
          }
          default: {
            rest = s;
            break _L$2;
          }
        }
      } else {
        rest = s;
        break _L$2;
      }
    }
    s$2 = rest;
    negative = false;
    break _L;
  }
  if ((s$2.end - s$2.start | 0) === 0) {
    return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(undefined);
  }
  const _bind = _M0FPC28internal7strconv13parse__digits(s$2, 0n);
  const _s = _bind._0;
  const _mantissa = _bind._1;
  const _consumed = _bind._2;
  let mantissa = _mantissa;
  let s$3 = _s;
  let n_digits = _consumed;
  let n_after_dot = 0;
  let exponent = 0n;
  const _bind$2 = s$3;
  if ((_bind$2.end - _bind$2.start | 0) >= 1) {
    const _x = _bind$2.str.charCodeAt(_bind$2.start);
    if (_x === 46) {
      const _x$2 = new _M0TPC16string10StringView(_bind$2.str, _bind$2.start + 1 | 0, _bind$2.end);
      s$3 = _x$2;
      const _bind$3 = _M0FPC28internal7strconv13parse__digits(s$3, mantissa);
      const _new_s = _bind$3._0;
      const _new_mantissa = _bind$3._1;
      const _consumed_digit = _bind$3._2;
      s$3 = _new_s;
      mantissa = _new_mantissa;
      n_after_dot = _consumed_digit;
      exponent = BigInt.asUintN(64, -BigInt.asUintN(64, BigInt(n_after_dot)));
    }
  }
  n_digits = n_digits + n_after_dot | 0;
  if (n_digits === 0) {
    return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(undefined);
  }
  let exp_number = 0n;
  let rest;
  _L$2: {
    _L$3: {
      const _bind$3 = s$3;
      if ((_bind$3.end - _bind$3.start | 0) >= 1) {
        const _x = _bind$3.str.charCodeAt(_bind$3.start);
        switch (_x) {
          case 101: {
            const _x$2 = new _M0TPC16string10StringView(_bind$3.str, _bind$3.start + 1 | 0, _bind$3.end);
            rest = _x$2;
            break _L$3;
          }
          case 69: {
            const _x$3 = new _M0TPC16string10StringView(_bind$3.str, _bind$3.start + 1 | 0, _bind$3.end);
            rest = _x$3;
            break _L$3;
          }
        }
      }
      break _L$2;
    }
    const _bind$3 = _M0FPC28internal7strconv17parse__scientific(rest);
    let _bind$4;
    if (_bind$3 === undefined) {
      return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(undefined);
    } else {
      const _Some = _bind$3;
      _bind$4 = _Some;
    }
    const _new_s = _bind$4._0;
    const _exp_number_val = _bind$4._1;
    s$3 = _new_s;
    exp_number = _exp_number_val;
    exponent = BigInt.asUintN(64, exponent + exp_number);
  }
  const _bind$3 = s$3;
  if ((_bind$3.end - _bind$3.start | 0) === 0) {
    if (n_digits <= 19) {
      return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(new _M0TPC28internal7strconv6Number(exponent, mantissa, negative, false));
    }
    n_digits = n_digits - 19 | 0;
    let many_digits = false;
    let _tmp = s.str;
    let _tmp$2 = s.start;
    let _tmp$3 = s.end;
    _L$3: while (true) {
      const s_str = _tmp;
      const s_start = _tmp$2;
      const s_end = _tmp$3;
      _L$4: {
        let rest$2;
        let ch;
        _L$5: {
          if ((s_end - s_start | 0) >= 1) {
            const _x = s_str.charCodeAt(s_start);
            switch (_x) {
              case 48: {
                const _x$2 = new _M0TPC16string10StringView(s_str, s_start + 1 | 0, s_end);
                rest$2 = _x$2;
                ch = _x;
                break _L$5;
              }
              case 46: {
                const _x$3 = new _M0TPC16string10StringView(s_str, s_start + 1 | 0, s_end);
                rest$2 = _x$3;
                ch = _x;
                break _L$5;
              }
              default: {
                break _L$4;
              }
            }
          } else {
            break _L$4;
          }
        }
        n_digits = n_digits - ((ch - 46 | 0) / 2 | 0) | 0;
        _tmp = rest$2.str;
        _tmp$2 = rest$2.start;
        _tmp$3 = rest$2.end;
        continue;
      }
      break;
    }
    if (n_digits > 0) {
      many_digits = true;
      mantissa = 0n;
      const _bind$4 = _M0FPC28internal7strconv20try__parse__19digits(s, mantissa);
      const _s$2 = _bind$4._0;
      const _new_mantissa = _bind$4._1;
      const _consumed_digit = _bind$4._2;
      mantissa = _new_mantissa;
      let _tmp$4;
      if (BigInt.asUintN(64, mantissa) >= BigInt.asUintN(64, _M0FPC28internal7strconv17min__19digit__int)) {
        _tmp$4 = _consumed_digit;
      } else {
        if (_M0MPC16string6String24char__length__ge_2einner(_s$2.str, 1, _s$2.start, _s$2.end)) {
          const _tmp$5 = _s$2.str;
          const _bind$5 = _M0MPC16string6String29offset__of__nth__char_2einner(_s$2.str, 1, _s$2.start, _s$2.end);
          let _tmp$6;
          if (_bind$5 === undefined) {
            _tmp$6 = _s$2.end;
          } else {
            const _Some = _bind$5;
            _tmp$6 = _Some;
          }
          const _x = new _M0TPC16string10StringView(_tmp$5, _tmp$6, _s$2.end);
          const _bind$6 = _M0FPC28internal7strconv20try__parse__19digits(_x, mantissa);
          const _new_mantissa$2 = _bind$6._1;
          const _consumed_digit$2 = _bind$6._2;
          mantissa = _new_mantissa$2;
          _tmp$4 = _consumed_digit$2;
        } else {
          return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(undefined);
        }
      }
      exponent = BigInt.asUintN(64, BigInt(_tmp$4));
      exponent = BigInt.asUintN(64, exponent + exp_number);
    }
    return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(new _M0TPC28internal7strconv6Number(exponent, mantissa, negative, many_digits));
  } else {
    return _M0FPC28internal7strconv11syntax__errGORPC28internal7strconv6NumberE();
  }
}
function _M0FPC28internal7strconv15parse__inf__nan(rest) {
  let pos;
  let rest$2;
  _L: {
    let rest$3;
    _L$2: {
      if ((rest.end - rest.start | 0) >= 1) {
        const _x = rest.str.charCodeAt(rest.start);
        switch (_x) {
          case 45: {
            const _x$2 = new _M0TPC16string10StringView(rest.str, rest.start + 1 | 0, rest.end);
            pos = false;
            rest$2 = _x$2;
            break _L;
          }
          case 43: {
            const _x$3 = new _M0TPC16string10StringView(rest.str, rest.start + 1 | 0, rest.end);
            rest$3 = _x$3;
            break _L$2;
          }
          default: {
            rest$3 = rest;
            break _L$2;
          }
        }
      } else {
        rest$3 = rest;
        break _L$2;
      }
    }
    pos = true;
    rest$2 = rest$3;
    break _L;
  }
  let _cursor_297 = 0;
  const _input_end_299 = rest$2.end - rest$2.start | 0;
  let _accept_state_300 = -1;
  let _match_end_301 = -1;
  let _labelled_block_result;
  _L$2: {
    let _labelled_block_result$2;
    _L$3: {
      if ((_cursor_297 + 2 | 0) < _input_end_299) {
        let _labelled_block_result$3;
        _L$4: {
          let _labelled_block_result$4;
          _L$5: {
            const _next_char_322 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
            _cursor_297 = _cursor_297 + 1 | 0;
            if (_next_char_322 < 79) {
              if (_next_char_322 < 74) {
                if (_next_char_322 < 73) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$3 = undefined;
                  break _L$4;
                }
              } else {
                if (_next_char_322 > 77) {
                  _labelled_block_result$4 = undefined;
                  break _L$5;
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            } else {
              if (_next_char_322 > 104) {
                if (_next_char_322 < 110) {
                  if (_next_char_322 < 106) {
                    _labelled_block_result$3 = undefined;
                    break _L$4;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  if (_next_char_322 > 110) {
                    _labelled_block_result = undefined;
                    break _L$2;
                  } else {
                    _labelled_block_result$4 = undefined;
                    break _L$5;
                  }
                }
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            }
          }
          let _labelled_block_result$5;
          _L$6: {
            const _next_char_320 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
            _cursor_297 = _cursor_297 + 1 | 0;
            if (_next_char_320 < 66) {
              if (_next_char_320 < 65) {
                _labelled_block_result = undefined;
                break _L$2;
              } else {
                _labelled_block_result$5 = undefined;
                break _L$6;
              }
            } else {
              if (_next_char_320 > 96) {
                if (_next_char_320 < 98) {
                  _labelled_block_result$5 = undefined;
                  break _L$6;
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            }
          }
          let _labelled_block_result$6;
          _L$7: {
            const _next_char_318 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
            _cursor_297 = _cursor_297 + 1 | 0;
            if (_next_char_318 < 79) {
              if (_next_char_318 < 78) {
                _labelled_block_result = undefined;
                break _L$2;
              } else {
                _labelled_block_result$6 = undefined;
                break _L$7;
              }
            } else {
              if (_next_char_318 > 109) {
                if (_next_char_318 < 111) {
                  _labelled_block_result$6 = undefined;
                  break _L$7;
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            }
          }
          if (_cursor_297 < _input_end_299) {
            _labelled_block_result = undefined;
            break _L$2;
          } else {
            _accept_state_300 = 0;
            _match_end_301 = _cursor_297;
            _labelled_block_result = undefined;
            break _L$2;
          }
        }
        let _labelled_block_result$4;
        _L$5: {
          const _next_char_316 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
          _cursor_297 = _cursor_297 + 1 | 0;
          if (_next_char_316 < 79) {
            if (_next_char_316 < 78) {
              _labelled_block_result = undefined;
              break _L$2;
            } else {
              _labelled_block_result$4 = undefined;
              break _L$5;
            }
          } else {
            if (_next_char_316 > 109) {
              if (_next_char_316 < 111) {
                _labelled_block_result$4 = undefined;
                break _L$5;
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            } else {
              _labelled_block_result = undefined;
              break _L$2;
            }
          }
        }
        let _labelled_block_result$5;
        _L$6: {
          const _next_char_314 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
          _cursor_297 = _cursor_297 + 1 | 0;
          if (_next_char_314 < 71) {
            if (_next_char_314 < 70) {
              _labelled_block_result = undefined;
              break _L$2;
            } else {
              _labelled_block_result$5 = undefined;
              break _L$6;
            }
          } else {
            if (_next_char_314 > 101) {
              if (_next_char_314 < 103) {
                _labelled_block_result$5 = undefined;
                break _L$6;
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            } else {
              _labelled_block_result = undefined;
              break _L$2;
            }
          }
        }
        if (_cursor_297 < _input_end_299) {
          let _labelled_block_result$6;
          _L$7: {
            const _next_char_312 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
            _cursor_297 = _cursor_297 + 1 | 0;
            if (_next_char_312 < 74) {
              if (_next_char_312 < 73) {
                _labelled_block_result = undefined;
                break _L$2;
              } else {
                _labelled_block_result$6 = undefined;
                break _L$7;
              }
            } else {
              if (_next_char_312 > 104) {
                if (_next_char_312 < 106) {
                  _labelled_block_result$6 = undefined;
                  break _L$7;
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            }
          }
          if ((_cursor_297 + 3 | 0) < _input_end_299) {
            let _labelled_block_result$7;
            _L$8: {
              const _next_char_310 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
              _cursor_297 = _cursor_297 + 1 | 0;
              if (_next_char_310 < 79) {
                if (_next_char_310 < 78) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$7 = undefined;
                  break _L$8;
                }
              } else {
                if (_next_char_310 > 109) {
                  if (_next_char_310 < 111) {
                    _labelled_block_result$7 = undefined;
                    break _L$8;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            }
            let _labelled_block_result$8;
            _L$9: {
              const _next_char_308 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
              _cursor_297 = _cursor_297 + 1 | 0;
              if (_next_char_308 < 74) {
                if (_next_char_308 < 73) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$8 = undefined;
                  break _L$9;
                }
              } else {
                if (_next_char_308 > 104) {
                  if (_next_char_308 < 106) {
                    _labelled_block_result$8 = undefined;
                    break _L$9;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            }
            let _labelled_block_result$9;
            _L$10: {
              const _next_char_306 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
              _cursor_297 = _cursor_297 + 1 | 0;
              if (_next_char_306 < 85) {
                if (_next_char_306 < 84) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$9 = undefined;
                  break _L$10;
                }
              } else {
                if (_next_char_306 > 115) {
                  if (_next_char_306 < 117) {
                    _labelled_block_result$9 = undefined;
                    break _L$10;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            }
            let _labelled_block_result$10;
            _L$11: {
              const _next_char_304 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
              _cursor_297 = _cursor_297 + 1 | 0;
              if (_next_char_304 < 90) {
                if (_next_char_304 < 89) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$10 = undefined;
                  break _L$11;
                }
              } else {
                if (_next_char_304 > 120) {
                  if (_next_char_304 < 122) {
                    _labelled_block_result$10 = undefined;
                    break _L$11;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            }
            if (_cursor_297 < _input_end_299) {
              _labelled_block_result = undefined;
              break _L$2;
            } else {
              _labelled_block_result$2 = undefined;
              break _L$3;
            }
          } else {
            _labelled_block_result = undefined;
            break _L$2;
          }
        } else {
          _labelled_block_result$2 = undefined;
          break _L$3;
        }
      } else {
        _labelled_block_result = undefined;
        break _L$2;
      }
    }
    _accept_state_300 = 1;
    _match_end_301 = _cursor_297;
    _labelled_block_result = undefined;
    break _L$2;
  }
  const _bind = _accept_state_300;
  switch (_bind) {
    case 0: {
      return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(_M0FPC16double14not__a__number);
    }
    case 1: {
      return pos ? new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(_M0FPC16double8infinity) : new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(_M0FPC16double13neg__infinity);
    }
    default: {
      return _M0FPC28internal7strconv11syntax__errGdE();
    }
  }
}
function _M0FPC28internal7strconv12checked__mul(a, b) {
  if (BigInt.asUintN(64, a) === BigInt.asUintN(64, 0n) || BigInt.asUintN(64, b) === BigInt.asUintN(64, 0n)) {
    return _M0FPC28internal7strconv12checked__mulN6constrS2203;
  }
  if (BigInt.asUintN(64, a) === BigInt.asUintN(64, 1n)) {
    return b;
  }
  if (BigInt.asUintN(64, b) === BigInt.asUintN(64, 1n)) {
    return a;
  }
  if ($i64_clz(b) === 0 || $i64_clz(a) === 0) {
    return undefined;
  }
  if (b === 0n) {
    $panic();
  }
  const quotient = BigInt.asUintN(64, BigInt.asUintN(64, 18446744073709551615n) / BigInt.asUintN(64, b));
  if (BigInt.asUintN(64, a) > BigInt.asUintN(64, quotient)) {
    return undefined;
  }
  return BigInt.asUintN(64, a * b);
}
function _M0FPC28internal7strconv17check__underscore(str) {
  if (_M0MPC16string10StringView20contains__code__unit(str, 95)) {
    let rest;
    if ((str.end - str.start | 0) >= 1) {
      const _x = str.str.charCodeAt(str.start);
      switch (_x) {
        case 43: {
          const _x$2 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
          rest = _x$2;
          break;
        }
        case 45: {
          const _x$3 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
          rest = _x$3;
          break;
        }
        default: {
          rest = str;
        }
      }
    } else {
      rest = str;
    }
    let rest$2;
    let allow_underscore;
    let hex;
    _L: {
      let _cursor_216 = 0;
      const _input_end_218 = rest.end - rest.start | 0;
      let _accept_state_219 = -1;
      let _match_end_220 = -1;
      let _labelled_block_result;
      _L$2: {
        if ((_cursor_216 + 1 | 0) < _input_end_218) {
          if (rest.str.charCodeAt(rest.start + _cursor_216 | 0) === 48) {
            _cursor_216 = _cursor_216 + 1 | 0;
            let _labelled_block_result$2;
            _L$3: {
              let _labelled_block_result$3;
              _L$4: {
                let _labelled_block_result$4;
                _L$5: {
                  const _next_char_222 = rest.str.charCodeAt(rest.start + _cursor_216 | 0);
                  _cursor_216 = _cursor_216 + 1 | 0;
                  if (_next_char_222 < 89) {
                    if (_next_char_222 < 79) {
                      if (_next_char_222 === 66) {
                        _labelled_block_result$2 = undefined;
                        break _L$3;
                      } else {
                        _labelled_block_result = undefined;
                        break _L$2;
                      }
                    } else {
                      if (_next_char_222 > 79) {
                        if (_next_char_222 < 88) {
                          _labelled_block_result = undefined;
                          break _L$2;
                        } else {
                          _labelled_block_result$4 = undefined;
                          break _L$5;
                        }
                      } else {
                        _labelled_block_result$3 = undefined;
                        break _L$4;
                      }
                    }
                  } else {
                    if (_next_char_222 > 97) {
                      if (_next_char_222 < 112) {
                        if (_next_char_222 < 99) {
                          _labelled_block_result$2 = undefined;
                          break _L$3;
                        } else {
                          if (_next_char_222 > 110) {
                            _labelled_block_result$3 = undefined;
                            break _L$4;
                          } else {
                            _labelled_block_result = undefined;
                            break _L$2;
                          }
                        }
                      } else {
                        if (_next_char_222 > 119) {
                          if (_next_char_222 < 121) {
                            _labelled_block_result$4 = undefined;
                            break _L$5;
                          } else {
                            _labelled_block_result = undefined;
                            break _L$2;
                          }
                        } else {
                          _labelled_block_result = undefined;
                          break _L$2;
                        }
                      }
                    } else {
                      _labelled_block_result = undefined;
                      break _L$2;
                    }
                  }
                }
                _accept_state_219 = 2;
                _match_end_220 = _cursor_216;
                _labelled_block_result = undefined;
                break _L$2;
              }
              _accept_state_219 = 1;
              _match_end_220 = _cursor_216;
              _labelled_block_result = undefined;
              break _L$2;
            }
            _accept_state_219 = 0;
            _match_end_220 = _cursor_216;
            _labelled_block_result = undefined;
            break _L$2;
          } else {
            _labelled_block_result = undefined;
            break _L$2;
          }
        } else {
          _labelled_block_result = undefined;
          break _L$2;
        }
      }
      const _bind = _accept_state_219;
      switch (_bind) {
        case 2: {
          const rest$3 = _M0MPC16string10StringView12unsafe__view(rest, _match_end_220, _input_end_218);
          rest$2 = rest$3;
          allow_underscore = true;
          hex = true;
          break _L;
        }
        case 1: {
          const rest$4 = _M0MPC16string10StringView12unsafe__view(rest, _match_end_220, _input_end_218);
          rest$2 = rest$4;
          allow_underscore = true;
          hex = false;
          break _L;
        }
        case 0: {
          const rest$5 = _M0MPC16string10StringView12unsafe__view(rest, _match_end_220, _input_end_218);
          rest$2 = rest$5;
          allow_underscore = true;
          hex = false;
          break _L;
        }
        default: {
          rest$2 = rest;
          allow_underscore = false;
          hex = false;
          break _L;
        }
      }
    }
    let _tmp = rest$2.str;
    let _tmp$2 = rest$2.start;
    let _tmp$3 = rest$2.end;
    let _tmp$4 = allow_underscore;
    let _tmp$5 = false;
    while (true) {
      const rest_str = _tmp;
      const rest_start = _tmp$2;
      const rest_end = _tmp$3;
      const allow_underscore$2 = _tmp$4;
      const follow_underscore = _tmp$5;
      let rest$3;
      _L$2: {
        _L$3: {
          let rest$4;
          _L$4: {
            _L$5: {
              let rest$5;
              _L$6: {
                let rest$6;
                _L$7: {
                  if ((rest_end - rest_start | 0) === 0) {
                    return true;
                  } else {
                    if ((rest_end - rest_start | 0) === 1) {
                      const _x = rest_str.charCodeAt(rest_start);
                      if (_x === 95) {
                        return false;
                      } else {
                        if (_x >= 48 && _x <= 57) {
                          const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                          rest$6 = _x$2;
                          break _L$7;
                        } else {
                          if (_x >= 97 && _x <= 102) {
                            const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                            if (hex) {
                              rest$5 = _x$2;
                              break _L$6;
                            } else {
                              if (_x === 101) {
                                if (follow_underscore === true) {
                                  break _L$5;
                                } else {
                                  rest$4 = _x$2;
                                  break _L$4;
                                }
                              } else {
                                if (follow_underscore === true) {
                                  break _L$3;
                                } else {
                                  rest$3 = _x$2;
                                  break _L$2;
                                }
                              }
                            }
                          } else {
                            if (_x >= 65 && _x <= 70) {
                              const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                              if (hex) {
                                rest$5 = _x$2;
                                break _L$6;
                              } else {
                                if (_x === 69) {
                                  if (follow_underscore === true) {
                                    break _L$5;
                                  } else {
                                    rest$4 = _x$2;
                                    break _L$4;
                                  }
                                } else {
                                  if (follow_underscore === true) {
                                    break _L$3;
                                  } else {
                                    rest$3 = _x$2;
                                    break _L$2;
                                  }
                                }
                              }
                            } else {
                              if (_x === 46) {
                                if (follow_underscore === true) {
                                  break _L$5;
                                } else {
                                  const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                  rest$4 = _x$2;
                                  break _L$4;
                                }
                              } else {
                                if (_x === 43) {
                                  if (follow_underscore === true) {
                                    break _L$5;
                                  } else {
                                    const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                    rest$4 = _x$2;
                                    break _L$4;
                                  }
                                } else {
                                  if (_x === 45) {
                                    if (follow_underscore === true) {
                                      break _L$5;
                                    } else {
                                      const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                      rest$4 = _x$2;
                                      break _L$4;
                                    }
                                  } else {
                                    if (follow_underscore === true) {
                                      break _L$3;
                                    } else {
                                      const _bind = _M0MPC16string6String29offset__of__nth__char_2einner(rest_str, 1, rest_start, rest_end);
                                      let _tmp$6;
                                      if (_bind === undefined) {
                                        _tmp$6 = rest_end;
                                      } else {
                                        const _Some = _bind;
                                        _tmp$6 = _Some;
                                      }
                                      const _x$2 = new _M0TPC16string10StringView(rest_str, _tmp$6, rest_end);
                                      rest$3 = _x$2;
                                      break _L$2;
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    } else {
                      const _x = rest_str.charCodeAt(rest_start);
                      if (_x === 95) {
                        if (allow_underscore$2 === false) {
                          return false;
                        } else {
                          const _bind = rest_start + 1 | 0;
                          _tmp$2 = _bind;
                          _tmp$4 = false;
                          _tmp$5 = true;
                          continue;
                        }
                      } else {
                        if (_x >= 48 && _x <= 57) {
                          const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                          rest$6 = _x$2;
                          break _L$7;
                        } else {
                          if (_x >= 97 && _x <= 102) {
                            const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                            if (hex) {
                              rest$5 = _x$2;
                              break _L$6;
                            } else {
                              if (_x === 101) {
                                if (follow_underscore === true) {
                                  break _L$5;
                                } else {
                                  rest$4 = _x$2;
                                  break _L$4;
                                }
                              } else {
                                if (follow_underscore === true) {
                                  break _L$3;
                                } else {
                                  rest$3 = _x$2;
                                  break _L$2;
                                }
                              }
                            }
                          } else {
                            if (_x >= 65 && _x <= 70) {
                              const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                              if (hex) {
                                rest$5 = _x$2;
                                break _L$6;
                              } else {
                                if (_x === 69) {
                                  if (follow_underscore === true) {
                                    break _L$5;
                                  } else {
                                    rest$4 = _x$2;
                                    break _L$4;
                                  }
                                } else {
                                  if (follow_underscore === true) {
                                    break _L$3;
                                  } else {
                                    rest$3 = _x$2;
                                    break _L$2;
                                  }
                                }
                              }
                            } else {
                              if (_x === 46) {
                                if (follow_underscore === true) {
                                  break _L$5;
                                } else {
                                  const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                  rest$4 = _x$2;
                                  break _L$4;
                                }
                              } else {
                                if (_x === 43) {
                                  if (follow_underscore === true) {
                                    break _L$5;
                                  } else {
                                    const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                    rest$4 = _x$2;
                                    break _L$4;
                                  }
                                } else {
                                  if (_x === 45) {
                                    if (follow_underscore === true) {
                                      break _L$5;
                                    } else {
                                      const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                      rest$4 = _x$2;
                                      break _L$4;
                                    }
                                  } else {
                                    if (follow_underscore === true) {
                                      break _L$3;
                                    } else {
                                      const _bind = _M0MPC16string6String29offset__of__nth__char_2einner(rest_str, 1, rest_start, rest_end);
                                      let _tmp$6;
                                      if (_bind === undefined) {
                                        _tmp$6 = rest_end;
                                      } else {
                                        const _Some = _bind;
                                        _tmp$6 = _Some;
                                      }
                                      const _x$2 = new _M0TPC16string10StringView(rest_str, _tmp$6, rest_end);
                                      rest$3 = _x$2;
                                      break _L$2;
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
                _tmp = rest$6.str;
                _tmp$2 = rest$6.start;
                _tmp$3 = rest$6.end;
                _tmp$4 = true;
                _tmp$5 = false;
                continue;
              }
              _tmp = rest$5.str;
              _tmp$2 = rest$5.start;
              _tmp$3 = rest$5.end;
              _tmp$4 = true;
              _tmp$5 = false;
              continue;
            }
            return false;
          }
          _tmp = rest$4.str;
          _tmp$2 = rest$4.start;
          _tmp$3 = rest$4.end;
          _tmp$4 = false;
          _tmp$5 = false;
          continue;
        }
        return false;
      }
      _tmp = rest$3.str;
      _tmp$2 = rest$3.start;
      _tmp$3 = rest$3.end;
      _tmp$4 = false;
      _tmp$5 = false;
      continue;
    }
  } else {
    return true;
  }
}
function _M0FPC28internal7strconv14eisel__umul128(a, b) {
  return new _M0TPC28internal7strconv12EiselProduct(BigInt.asUintN(64, a * b), _M0MPC16uint646UInt647mul__hi(a, b));
}
function _M0FPC28internal7strconv20try__eisel__lemire64(mantissa, exponent, negative) {
  if (BigInt.asUintN(64, mantissa) === BigInt.asUintN(64, 0n)) {
    return negative ? $i64_reinterpret_f64(9223372036854775808n) : 0;
  }
  if (BigInt.asIntN(64, exponent) < BigInt.asIntN(64, 18446744073709551268n) || BigInt.asIntN(64, exponent) > BigInt.asIntN(64, 347n)) {
    return _M0FPC16double14not__a__number;
  }
  const exponent$2 = Number(BigInt.asIntN(32, exponent)) | 0;
  const table_index = Math.imul(exponent$2 - -348 | 0, 2) | 0;
  const pow_hi = table_index >>> 0 < _M0FPC28internal7strconv27eisel__lemire__pow10__table.length ? _M0FPC28internal7strconv27eisel__lemire__pow10__table[table_index] : $oob();
  const _p = table_index + 1 | 0;
  const pow_lo = _p >>> 0 < _M0FPC28internal7strconv27eisel__lemire__pow10__table.length ? _M0FPC28internal7strconv27eisel__lemire__pow10__table[_p] : $oob();
  const pow_exp2 = 1 + (Math.imul(exponent$2, 108853) >> 15) | 0;
  const leading_zeros = $i64_clz(mantissa);
  const normalized = BigInt.asUintN(64, mantissa << BigInt(leading_zeros & 63));
  let result_exp2 = ((pow_exp2 + 63 | 0) + 1023 | 0) - leading_zeros | 0;
  const product = _M0FPC28internal7strconv14eisel__umul128(normalized, pow_hi);
  let product_hi = product.hi;
  let product_lo = product.lo;
  if (BigInt.asUintN(64, BigInt.asUintN(64, product_hi & 511n)) === BigInt.asUintN(64, 511n) && BigInt.asUintN(64, BigInt.asUintN(64, product_lo + normalized)) < BigInt.asUintN(64, normalized)) {
    const wider = _M0FPC28internal7strconv14eisel__umul128(normalized, pow_lo);
    let merged_hi = product_hi;
    const merged_lo = BigInt.asUintN(64, product_lo + wider.hi);
    if (BigInt.asUintN(64, merged_lo) < BigInt.asUintN(64, product_lo)) {
      merged_hi = BigInt.asUintN(64, merged_hi + 1n);
    }
    if (BigInt.asUintN(64, BigInt.asUintN(64, merged_hi & 511n)) === BigInt.asUintN(64, 511n) && (BigInt.asUintN(64, BigInt.asUintN(64, merged_lo + 1n)) === BigInt.asUintN(64, 0n) && BigInt.asUintN(64, BigInt.asUintN(64, wider.lo + normalized)) < BigInt.asUintN(64, normalized))) {
      return _M0FPC16double14not__a__number;
    }
    product_hi = merged_hi;
    product_lo = merged_lo;
  }
  const top_bit = Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, product_hi) >> BigInt(63 & 63)))) | 0;
  let result_mantissa = BigInt.asUintN(64, BigInt.asUintN(64, product_hi) >> BigInt(top_bit + 9 & 63));
  result_exp2 = result_exp2 - (1 - top_bit | 0) | 0;
  if (BigInt.asUintN(64, product_lo) === BigInt.asUintN(64, 0n) && (BigInt.asUintN(64, BigInt.asUintN(64, product_hi & 511n)) === BigInt.asUintN(64, 0n) && BigInt.asUintN(64, BigInt.asUintN(64, result_mantissa & 3n)) === BigInt.asUintN(64, 1n))) {
    return _M0FPC16double14not__a__number;
  }
  result_mantissa = BigInt.asUintN(64, result_mantissa + BigInt.asUintN(64, result_mantissa & 1n));
  result_mantissa = BigInt.asUintN(64, BigInt.asUintN(64, result_mantissa) >> BigInt(1 & 63));
  if (BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, result_mantissa) >> BigInt(53 & 63))) > BigInt.asUintN(64, 0n)) {
    result_mantissa = BigInt.asUintN(64, BigInt.asUintN(64, result_mantissa) >> BigInt(1 & 63));
    result_exp2 = result_exp2 + 1 | 0;
  }
  if (result_exp2 <= 0 || result_exp2 >= 2047) {
    return _M0FPC16double14not__a__number;
  }
  const exponent_bits = BigInt.asUintN(64, BigInt.asUintN(64, BigInt(result_exp2 >>> 0)) << BigInt(52 & 63));
  let result_bits = BigInt.asUintN(64, exponent_bits | BigInt.asUintN(64, result_mantissa & 4503599627370495n));
  if (negative) {
    result_bits = BigInt.asUintN(64, result_bits | 9223372036854775808n);
  }
  return $i64_reinterpret_f64(result_bits);
}
function _M0MPC28internal7strconv7Decimal9new__priv() {
  return new _M0TPC28internal7strconv7Decimal($makebytes(800, 0), 0, 0, false, false, 0);
}
function _M0MPC28internal7strconv7Decimal4trim(self) {
  while (true) {
    let _tmp;
    if (self.digits_num > 0) {
      const _tmp$2 = self.digits;
      const _tmp$3 = self.digits_num - 1 | 0;
      _tmp = (_tmp$3 >>> 0 < _tmp$2.length ? _tmp$2[_tmp$3] : $oob()) === 0;
    } else {
      _tmp = false;
    }
    if (_tmp) {
      self.digits_num = self.digits_num - 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (self.digits_num === 0) {
    self.decimal_point = 0;
    return;
  } else {
    return;
  }
}
function _M0FPC28internal7strconv26parse__decimal__from__view(str) {
  const d = _M0MPC28internal7strconv7Decimal9new__priv();
  let has_dp = false;
  let has_digits = false;
  let rest;
  _L: {
    _L$2: {
      if ((str.end - str.start | 0) >= 1) {
        const _x = str.str.charCodeAt(str.start);
        switch (_x) {
          case 45: {
            const _x$2 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
            d.negative = true;
            rest = _x$2;
            break;
          }
          case 43: {
            rest = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
            break;
          }
          default: {
            break _L$2;
          }
        }
      } else {
        break _L$2;
      }
      break _L;
    }
    rest = str;
  }
  let rest$2;
  let _tmp = rest;
  while (true) {
    const rest$3 = _tmp;
    let rest$4;
    _L$2: {
      _L$3: {
        if ((rest$3.end - rest$3.start | 0) >= 1) {
          const _x = rest$3.str.charCodeAt(rest$3.start);
          if (_x === 95) {
            const _x$2 = new _M0TPC16string10StringView(rest$3.str, rest$3.start + 1 | 0, rest$3.end);
            _tmp = _x$2;
            continue;
          } else {
            if (_x === 46) {
              const _x$2 = new _M0TPC16string10StringView(rest$3.str, rest$3.start + 1 | 0, rest$3.end);
              if (!has_dp) {
                has_dp = true;
                d.decimal_point = d.digits_num;
                _tmp = _x$2;
                continue;
              } else {
                const _bind = _M0FPC28internal7strconv11syntax__errGuE();
                if (_bind.$tag === 1) {
                  const _ok = _bind;
                  _ok._0;
                } else {
                  return _bind;
                }
              }
            } else {
              if (_x >= 48 && _x <= 57) {
                const _x$2 = new _M0TPC16string10StringView(rest$3.str, rest$3.start + 1 | 0, rest$3.end);
                has_digits = true;
                if (_x === 48 && d.digits_num === 0) {
                  d.decimal_point = d.decimal_point - 1 | 0;
                  _tmp = _x$2;
                  continue;
                }
                if (d.digits_num < d.digits.length) {
                  const _tmp$2 = d.digits;
                  const _tmp$3 = d.digits_num;
                  if (_tmp$3 >>> 0 < _tmp$2.length) {
                    _tmp$2[_tmp$3] = (_x - 48 | 0) & 255;
                  } else {
                    $oob();
                  }
                  d.digits_num = d.digits_num + 1 | 0;
                } else {
                  if (!has_dp) {
                    d.overflowed = d.overflowed + 1 | 0;
                  }
                  if (_x !== 48) {
                    d.truncated = true;
                  }
                }
                _tmp = _x$2;
                continue;
              } else {
                rest$4 = rest$3;
                break _L$3;
              }
            }
          }
        } else {
          rest$4 = rest$3;
          break _L$3;
        }
        break _L$2;
      }
      rest$2 = rest$4;
      break;
    }
    continue;
  }
  if (has_digits) {
    if (!has_dp) {
      d.decimal_point = d.digits_num;
    }
    let rest$3;
    let rest$4;
    _L$2: {
      _L$3: {
        if ((rest$2.end - rest$2.start | 0) >= 1) {
          const _x = rest$2.str.charCodeAt(rest$2.start);
          switch (_x) {
            case 101: {
              const _x$2 = new _M0TPC16string10StringView(rest$2.str, rest$2.start + 1 | 0, rest$2.end);
              rest$4 = _x$2;
              break _L$3;
            }
            case 69: {
              const _x$3 = new _M0TPC16string10StringView(rest$2.str, rest$2.start + 1 | 0, rest$2.end);
              rest$4 = _x$3;
              break _L$3;
            }
            default: {
              rest$3 = rest$2;
            }
          }
        } else {
          rest$3 = rest$2;
        }
        break _L$2;
      }
      let exp_sign = 1;
      let rest$5;
      if ((rest$4.end - rest$4.start | 0) >= 1) {
        const _x = rest$4.str.charCodeAt(rest$4.start);
        switch (_x) {
          case 43: {
            rest$5 = new _M0TPC16string10StringView(rest$4.str, rest$4.start + 1 | 0, rest$4.end);
            break;
          }
          case 45: {
            const _x$2 = new _M0TPC16string10StringView(rest$4.str, rest$4.start + 1 | 0, rest$4.end);
            exp_sign = -1;
            rest$5 = _x$2;
            break;
          }
          default: {
            rest$5 = rest$4;
          }
        }
      } else {
        rest$5 = rest$4;
      }
      _L$4: {
        _L$5: {
          if ((rest$5.end - rest$5.start | 0) >= 1) {
            const _x = rest$5.str.charCodeAt(rest$5.start);
            if (_x >= 48 && _x <= 57) {
              const effective_dp = d.decimal_point + d.overflowed | 0;
              const exp_limit = exp_sign > 0 ? (effective_dp < 311 ? 311 - effective_dp | 0 : 0) : effective_dp > -331 ? effective_dp + 331 | 0 : 0;
              let exp = 0;
              let rest$6;
              let _tmp$2 = rest$5;
              while (true) {
                const rest$7 = _tmp$2;
                let rest$8;
                _L$6: {
                  if ((rest$7.end - rest$7.start | 0) >= 1) {
                    const _x$2 = rest$7.str.charCodeAt(rest$7.start);
                    if (_x$2 === 95) {
                      const _x$3 = new _M0TPC16string10StringView(rest$7.str, rest$7.start + 1 | 0, rest$7.end);
                      _tmp$2 = _x$3;
                      continue;
                    } else {
                      if (_x$2 >= 48 && _x$2 <= 57) {
                        const _x$3 = new _M0TPC16string10StringView(rest$7.str, rest$7.start + 1 | 0, rest$7.end);
                        if (exp < exp_limit) {
                          exp = (Math.imul(exp, 10) | 0) + (_x$2 - 48 | 0) | 0;
                          if (exp > exp_limit) {
                            exp = exp_limit;
                          }
                        }
                        _tmp$2 = _x$3;
                        continue;
                      } else {
                        rest$8 = rest$7;
                        break _L$6;
                      }
                    }
                  } else {
                    rest$8 = rest$7;
                    break _L$6;
                  }
                }
                rest$6 = rest$8;
                break;
              }
              d.decimal_point = d.decimal_point + (Math.imul(exp_sign, exp) | 0) | 0;
              rest$3 = rest$6;
            } else {
              break _L$5;
            }
          } else {
            break _L$5;
          }
          break _L$4;
        }
        const _bind = _M0FPC28internal7strconv11syntax__errGRPC16string10StringViewE();
        if (_bind.$tag === 1) {
          const _ok = _bind;
          rest$3 = _ok._0;
        } else {
          return _bind;
        }
      }
    }
    if ((rest$3.end - rest$3.start | 0) === 0) {
      _M0MPC28internal7strconv7Decimal4trim(d);
      return new _M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE2Ok(d);
    } else {
      return _M0FPC28internal7strconv11syntax__errGRPC16string10StringViewE();
    }
  } else {
    return _M0FPC28internal7strconv11syntax__errGRPC16string10StringViewE();
  }
}
function _M0FPC28internal7strconv20parse__decimal__priv(str) {
  return _M0FPC28internal7strconv26parse__decimal__from__view(str);
}
function _M0FPC28internal7strconv14assemble__bits(mantissa, exponent, negative) {
  const biased_exp = exponent - _M0FPC28internal7strconv12double__info.bias | 0;
  let bits = BigInt.asUintN(64, mantissa & BigInt.asUintN(64, BigInt.asUintN(64, 1n << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)) - 1n));
  const exp_bits = BigInt.asUintN(64, BigInt(biased_exp & ((1 << _M0FPC28internal7strconv12double__info.exponent_bits) - 1 | 0)));
  bits = BigInt.asUintN(64, bits | BigInt.asUintN(64, exp_bits << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)));
  if (negative) {
    bits = BigInt.asUintN(64, bits | BigInt.asUintN(64, BigInt.asUintN(64, 1n << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)) << BigInt(_M0FPC28internal7strconv12double__info.exponent_bits & 63)));
  }
  return bits;
}
function _M0MPC28internal7strconv7Decimal17should__round__up(self, d) {
  if (d < 0 || d >= self.digits_num) {
    return false;
  }
  let _tmp;
  const _tmp$2 = self.digits;
  if ((d >>> 0 < _tmp$2.length ? _tmp$2[d] : $oob()) === 5) {
    _tmp = (d + 1 | 0) === self.digits_num;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    if (self.truncated) {
      return true;
    }
    let _tmp$3;
    if (d > 0) {
      const _tmp$4 = self.digits;
      const _tmp$5 = d - 1 | 0;
      _tmp$3 = ((_tmp$5 >>> 0 < _tmp$4.length ? _tmp$4[_tmp$5] : $oob()) % 2 | 0) !== 0;
    } else {
      _tmp$3 = false;
    }
    return _tmp$3;
  }
  const _tmp$3 = self.digits;
  return (d >>> 0 < _tmp$3.length ? _tmp$3[d] : $oob()) >= 5;
}
function _M0MPC28internal7strconv7Decimal16rounded__integer(self) {
  if (self.decimal_point > 20) {
    return 18446744073709551615n;
  }
  let _tmp = 0n;
  let _tmp$2 = 0;
  while (true) {
    const n = _tmp;
    const i = _tmp$2;
    if (i < self.decimal_point && i < self.digits_num) {
      const _tmp$3 = BigInt.asUintN(64, n * 10n);
      const _tmp$4 = self.digits;
      const _p = i >>> 0 < _tmp$4.length ? _tmp$4[i] : $oob();
      _tmp = BigInt.asUintN(64, _tmp$3 + BigInt.asUintN(64, BigInt(_p)));
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      let n$2;
      let _tmp$3 = n;
      let _tmp$4 = i;
      while (true) {
        const n$3 = _tmp$3;
        const i$2 = _tmp$4;
        if (i$2 < self.decimal_point) {
          _tmp$3 = BigInt.asUintN(64, n$3 * 10n);
          _tmp$4 = i$2 + 1 | 0;
          continue;
        } else {
          n$2 = n$3;
          break;
        }
      }
      return _M0MPC28internal7strconv7Decimal17should__round__up(self, self.decimal_point) ? BigInt.asUintN(64, n$2 + 1n) : n$2;
    }
  }
}
function _M0MPC28internal7strconv7Decimal11new__digits(self, s) {
  const new_digits = (s >>> 0 < _M0FPC28internal7strconv19left__shift__cheats.length ? _M0FPC28internal7strconv19left__shift__cheats[s] : $oob())._0;
  const cheat_num = (s >>> 0 < _M0FPC28internal7strconv19left__shift__cheats.length ? _M0FPC28internal7strconv19left__shift__cheats[s] : $oob())._1;
  const _bind = cheat_num.length;
  let less;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      const code_unit = cheat_num.charCodeAt(i);
      if (i >= self.digits_num) {
        less = true;
        break;
      }
      const d = code_unit - 48 | 0;
      const _tmp$2 = self.digits;
      if ((i >>> 0 < _tmp$2.length ? _tmp$2[i] : $oob()) !== d) {
        const _tmp$3 = self.digits;
        less = (i >>> 0 < _tmp$3.length ? _tmp$3[i] : $oob()) < d;
        break;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      less = false;
      break;
    }
  }
  return less ? new_digits - 1 | 0 : new_digits;
}
function _M0MPC28internal7strconv7Decimal11left__shift(self, s) {
  const new_digits = _M0MPC28internal7strconv7Decimal11new__digits(self, s);
  let read_index = self.digits_num - 1 | 0;
  let write_index = self.digits_num + new_digits | 0;
  let acc = 0n;
  while (true) {
    if (read_index >= 0) {
      const _tmp = self.digits;
      const _tmp$2 = read_index;
      const _p = _tmp$2 >>> 0 < _tmp.length ? _tmp[_tmp$2] : $oob();
      const d = BigInt.asUintN(64, BigInt(_p));
      acc = BigInt.asUintN(64, acc + BigInt.asUintN(64, d << BigInt(s & 63)));
      const _tmp$3 = acc;
      if (10n === 0n) {
        $panic();
      }
      const quo = BigInt.asUintN(64, BigInt.asIntN(64, _tmp$3) / BigInt.asIntN(64, 10n));
      const rem = Number(BigInt.asIntN(32, BigInt.asUintN(64, acc - BigInt.asUintN(64, quo * 10n)))) | 0;
      write_index = write_index - 1 | 0;
      if (write_index < self.digits.length) {
        const _tmp$4 = self.digits;
        const _tmp$5 = write_index;
        if (_tmp$5 >>> 0 < _tmp$4.length) {
          _tmp$4[_tmp$5] = rem & 255;
        } else {
          $oob();
        }
      } else {
        if (rem !== 0) {
          self.truncated = true;
        }
      }
      acc = quo;
      read_index = read_index - 1 | 0;
      continue;
    } else {
      break;
    }
  }
  while (true) {
    if (BigInt.asIntN(64, acc) > BigInt.asIntN(64, 0n)) {
      const _tmp = acc;
      if (10n === 0n) {
        $panic();
      }
      const quo = BigInt.asUintN(64, BigInt.asIntN(64, _tmp) / BigInt.asIntN(64, 10n));
      const rem = Number(BigInt.asIntN(32, BigInt.asUintN(64, acc - BigInt.asUintN(64, 10n * quo)))) | 0;
      write_index = write_index - 1 | 0;
      if (write_index < self.digits.length) {
        const _tmp$2 = self.digits;
        const _tmp$3 = write_index;
        if (_tmp$3 >>> 0 < _tmp$2.length) {
          _tmp$2[_tmp$3] = rem & 255;
        } else {
          $oob();
        }
      } else {
        if (rem !== 0) {
          self.truncated = true;
        }
      }
      acc = quo;
      continue;
    } else {
      break;
    }
  }
  self.digits_num = self.digits_num + new_digits | 0;
  if (self.digits_num > self.digits.length) {
    self.digits_num = self.digits.length;
  }
  self.decimal_point = self.decimal_point + new_digits | 0;
  _M0MPC28internal7strconv7Decimal4trim(self);
}
function _M0MPC28internal7strconv7Decimal12right__shift(self, s) {
  let read_index = 0;
  let write_index = 0;
  let acc = 0n;
  while (true) {
    if (BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, acc) >> BigInt(s & 63))) === BigInt.asUintN(64, 0n)) {
      if (read_index >= self.digits_num) {
        while (true) {
          if (BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, acc) >> BigInt(s & 63))) === BigInt.asUintN(64, 0n)) {
            acc = BigInt.asUintN(64, acc * 10n);
            read_index = read_index + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        break;
      }
      const _tmp = self.digits;
      const _tmp$2 = read_index;
      const d = _tmp$2 >>> 0 < _tmp.length ? _tmp[_tmp$2] : $oob();
      acc = BigInt.asUintN(64, BigInt.asUintN(64, acc * 10n) + BigInt.asUintN(64, BigInt(d)));
      read_index = read_index + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  self.decimal_point = self.decimal_point - (read_index - 1 | 0) | 0;
  const mask = BigInt.asUintN(64, BigInt.asUintN(64, 1n << BigInt(s & 63)) - 1n);
  while (true) {
    if (read_index < self.digits_num) {
      const out = BigInt.asUintN(64, BigInt.asUintN(64, acc) >> BigInt(s & 63));
      const _tmp = self.digits;
      const _tmp$2 = write_index;
      if (_tmp$2 >>> 0 < _tmp.length) {
        _tmp[_tmp$2] = (Number(BigInt.asIntN(32, out)) | 0) & 255;
      } else {
        $oob();
      }
      write_index = write_index + 1 | 0;
      acc = BigInt.asUintN(64, acc & mask);
      const _tmp$3 = self.digits;
      const _tmp$4 = read_index;
      const d = _tmp$4 >>> 0 < _tmp$3.length ? _tmp$3[_tmp$4] : $oob();
      acc = BigInt.asUintN(64, BigInt.asUintN(64, acc * 10n) + BigInt.asUintN(64, BigInt(d)));
      read_index = read_index + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  while (true) {
    if (BigInt.asUintN(64, acc) > BigInt.asUintN(64, 0n)) {
      const out = BigInt.asUintN(64, BigInt.asUintN(64, acc) >> BigInt(s & 63));
      if (write_index < self.digits.length) {
        const _tmp = self.digits;
        const _tmp$2 = write_index;
        if (_tmp$2 >>> 0 < _tmp.length) {
          _tmp[_tmp$2] = (Number(BigInt.asIntN(32, out)) | 0) & 255;
        } else {
          $oob();
        }
        write_index = write_index + 1 | 0;
      } else {
        if (BigInt.asUintN(64, out) > BigInt.asUintN(64, 0n)) {
          self.truncated = true;
        }
      }
      acc = BigInt.asUintN(64, acc & mask);
      acc = BigInt.asUintN(64, acc * 10n);
      continue;
    } else {
      break;
    }
  }
  self.digits_num = write_index;
  _M0MPC28internal7strconv7Decimal4trim(self);
}
function _M0MPC28internal7strconv7Decimal11shift__priv(self, s) {
  if (self.digits_num === 0) {
    return undefined;
  }
  let s$2 = s;
  if (s$2 > 0) {
    while (true) {
      if (s$2 > 59) {
        _M0MPC28internal7strconv7Decimal11left__shift(self, 59);
        s$2 = s$2 - 59 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0MPC28internal7strconv7Decimal11left__shift(self, s$2);
  }
  if (s$2 < 0) {
    while (true) {
      if (s$2 < -59) {
        _M0MPC28internal7strconv7Decimal12right__shift(self, 59);
        s$2 = s$2 + 59 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0MPC28internal7strconv7Decimal12right__shift(self, -s$2 | 0);
    return;
  } else {
    return;
  }
}
function _M0MPC28internal7strconv7Decimal16to__double__priv(self) {
  let exponent = 0;
  let mantissa = 0n;
  const effective_dp = self.decimal_point + self.overflowed | 0;
  if (self.digits_num === 0 || effective_dp < -330) {
    mantissa = 0n;
    exponent = _M0FPC28internal7strconv12double__info.bias;
    const bits = _M0FPC28internal7strconv14assemble__bits(mantissa, exponent, self.negative);
    return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok($i64_reinterpret_f64(bits));
  }
  if (self.decimal_point > 310) {
    const _bind = _M0FPC28internal7strconv10range__errGuE();
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      return _bind;
    }
  }
  self.decimal_point = self.decimal_point + self.overflowed | 0;
  while (true) {
    if (self.decimal_point > 0) {
      let n;
      if (self.decimal_point >= _M0FPC28internal7strconv6powtab.length) {
        n = 60;
      } else {
        const _p = self.decimal_point;
        n = _p >>> 0 < _M0FPC28internal7strconv6powtab.length ? _M0FPC28internal7strconv6powtab[_p] : $oob();
      }
      _M0MPC28internal7strconv7Decimal11shift__priv(self, -n | 0);
      exponent = exponent + n | 0;
      continue;
    } else {
      break;
    }
  }
  while (true) {
    let _tmp;
    if (self.decimal_point < 0) {
      _tmp = true;
    } else {
      let _tmp$2;
      if (self.decimal_point === 0) {
        const _tmp$3 = self.digits;
        _tmp$2 = (0 >>> 0 < _tmp$3.length ? _tmp$3[0] : $oob()) < 5;
      } else {
        _tmp$2 = false;
      }
      _tmp = _tmp$2;
    }
    if (_tmp) {
      let n;
      if ((-self.decimal_point | 0) >= _M0FPC28internal7strconv6powtab.length) {
        n = 60;
      } else {
        const _p = -self.decimal_point | 0;
        n = _p >>> 0 < _M0FPC28internal7strconv6powtab.length ? _M0FPC28internal7strconv6powtab[_p] : $oob();
      }
      _M0MPC28internal7strconv7Decimal11shift__priv(self, n);
      exponent = exponent - n | 0;
      continue;
    } else {
      break;
    }
  }
  exponent = exponent - 1 | 0;
  if (exponent < (_M0FPC28internal7strconv12double__info.bias + 1 | 0)) {
    const n = (_M0FPC28internal7strconv12double__info.bias + 1 | 0) - exponent | 0;
    _M0MPC28internal7strconv7Decimal11shift__priv(self, -n | 0);
    exponent = exponent + n | 0;
  }
  if ((exponent - _M0FPC28internal7strconv12double__info.bias | 0) >= ((1 << _M0FPC28internal7strconv12double__info.exponent_bits) - 1 | 0)) {
    const _bind = _M0FPC28internal7strconv10range__errGuE();
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      return _bind;
    }
  }
  _M0MPC28internal7strconv7Decimal11shift__priv(self, _M0FPC28internal7strconv12double__info.mantissa_bits + 1 | 0);
  mantissa = _M0MPC28internal7strconv7Decimal16rounded__integer(self);
  if (BigInt.asUintN(64, mantissa) === BigInt.asUintN(64, BigInt.asUintN(64, 2n << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)))) {
    mantissa = BigInt.asUintN(64, BigInt.asIntN(64, mantissa) >> BigInt(1 & 63));
    exponent = exponent + 1 | 0;
    if ((exponent - _M0FPC28internal7strconv12double__info.bias | 0) >= ((1 << _M0FPC28internal7strconv12double__info.exponent_bits) - 1 | 0)) {
      const _bind = _M0FPC28internal7strconv10range__errGuE();
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _ok._0;
      } else {
        return _bind;
      }
    }
  }
  if (BigInt.asUintN(64, BigInt.asUintN(64, mantissa & BigInt.asUintN(64, 1n << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)))) === BigInt.asUintN(64, 0n)) {
    exponent = _M0FPC28internal7strconv12double__info.bias;
  }
  const bits = _M0FPC28internal7strconv14assemble__bits(mantissa, exponent, self.negative);
  return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok($i64_reinterpret_f64(bits));
}
function _M0FPC28internal7strconv17pow10__fast__path(exponent) {
  const _p = exponent & 31;
  return _p >>> 0 < _M0FPC28internal7strconv5table.length ? _M0FPC28internal7strconv5table[_p] : $oob();
}
function _M0MPC28internal7strconv6Number14is__fast__path(self) {
  return BigInt.asIntN(64, _M0FPC28internal7strconv25min__exponent__fast__path) <= BigInt.asIntN(64, self.exponent) && (BigInt.asIntN(64, self.exponent) <= BigInt.asIntN(64, _M0FPC28internal7strconv36max__exponent__disguised__fast__path) && (BigInt.asUintN(64, self.mantissa) <= BigInt.asUintN(64, _M0FPC28internal7strconv25max__mantissa__fast__path) && !self.many_digits));
}
function _M0MPC28internal7strconv6Number15try__fast__path(self) {
  if (_M0MPC28internal7strconv6Number14is__fast__path(self)) {
    let value;
    if (BigInt.asIntN(64, self.exponent) <= BigInt.asIntN(64, _M0FPC28internal7strconv25max__exponent__fast__path)) {
      const value$2 = $f64_convert_i64_u(BigInt.asUintN(64, self.mantissa));
      value = BigInt.asIntN(64, self.exponent) < BigInt.asIntN(64, 0n) ? value$2 / _M0FPC28internal7strconv17pow10__fast__path(-(Number(BigInt.asIntN(32, self.exponent)) | 0) | 0) : value$2 * _M0FPC28internal7strconv17pow10__fast__path(Number(BigInt.asIntN(32, self.exponent)) | 0);
    } else {
      const shift = BigInt.asUintN(64, self.exponent - _M0FPC28internal7strconv25max__exponent__fast__path);
      const _tmp = self.mantissa;
      const _p = Number(BigInt.asIntN(32, shift)) | 0;
      const _bind = _M0FPC28internal7strconv12checked__mul(_tmp, _p >>> 0 < _M0FPC28internal7strconv10int__pow10.length ? _M0FPC28internal7strconv10int__pow10[_p] : $oob());
      if (_bind === undefined) {
        return _M0DTPC16option6OptionGdE4None__;
      } else {
        const _Some = _bind;
        const _mantissa = _Some;
        if (BigInt.asUintN(64, _mantissa) > BigInt.asUintN(64, _M0FPC28internal7strconv25max__mantissa__fast__path)) {
          return _M0DTPC16option6OptionGdE4None__;
        }
        value = $f64_convert_i64_u(BigInt.asUintN(64, _mantissa)) * _M0FPC28internal7strconv17pow10__fast__path(Number(BigInt.asIntN(32, _M0FPC28internal7strconv25max__exponent__fast__path)) | 0);
      }
    }
    return new _M0DTPC16option6OptionGdE4Some(self.negative ? -value : value);
  } else {
    return _M0DTPC16option6OptionGdE4None__;
  }
}
function _M0FPC28internal7strconv13parse__double(str) {
  if (!((str.end - str.start | 0) === 0)) {
    if (_M0FPC28internal7strconv17check__underscore(str)) {
      const _bind = _M0FPC28internal7strconv13parse__number(str);
      let _bind$2;
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _bind$2 = _ok._0;
      } else {
        return _bind;
      }
      if (_bind$2 === undefined) {
        return _M0FPC28internal7strconv15parse__inf__nan(str);
      } else {
        const _Some = _bind$2;
        const _num = _Some;
        const _bind$3 = _M0MPC28internal7strconv6Number15try__fast__path(_num);
        if (_bind$3.$tag === 1) {
          const _Some$2 = _bind$3;
          const _value = _Some$2._0;
          return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(_value);
        } else {
          const fast = _num.many_digits ? _M0FPC16double14not__a__number : _M0FPC28internal7strconv20try__eisel__lemire64(_num.mantissa, _num.exponent, _num.negative);
          if (fast !== fast) {
            const _bind$4 = _M0FPC28internal7strconv20parse__decimal__priv(str);
            let _tmp;
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _tmp = _ok._0;
            } else {
              return _bind$4;
            }
            return _M0MPC28internal7strconv7Decimal16to__double__priv(_tmp);
          } else {
            return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(fast);
          }
        }
      }
    } else {
      return _M0FPC28internal7strconv11syntax__errGdE();
    }
  } else {
    return _M0FPC28internal7strconv11syntax__errGdE();
  }
}
function _M0MPC14json4Json4JsonGdE(value) {
  return _M0IPC16double6DoublePC14json6ToJson8to__json(value);
}
function _M0FPC14json20offset__to__position(input, offset) {
  const _bind = _M0MPC16string10StringView11code__units(input);
  const _bind$2 = _bind.end - _bind.start | 0;
  const _bind$3 = offset < 0 ? 0 : offset > _bind$2 ? _bind$2 : offset;
  const _bind_buf = _bind.buf;
  const _bind_start = _bind.start;
  const _bind_end = _bind$3 + _bind.start | 0;
  const _bind$4 = _bind_end - _bind_start | 0;
  let _tmp = 0;
  let _tmp$2 = 1;
  let _tmp$3 = 0;
  while (true) {
    const _ = _tmp;
    const line = _tmp$2;
    const column = _tmp$3;
    if (_ < _bind$4) {
      const code_unit = _bind_buf[_bind_start + _ | 0];
      if (code_unit === 10) {
        _tmp = _ + 1 | 0;
        _tmp$2 = line + 1 | 0;
        _tmp$3 = 0;
        continue;
      } else {
        _tmp = _ + 1 | 0;
        _tmp$3 = column + 1 | 0;
        continue;
      }
    } else {
      return new _M0TPC14json8Position(line, column);
    }
  }
}
function _M0MPC14json12ParseContext21invalid__char_2einnerGORPC14json4JsonE(ctx, shift) {
  const offset = ctx.offset + shift | 0;
  return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE3Err(new _M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar(_M0FPC14json20offset__to__position(ctx.input, offset), _M0MPC16option6Option10unwrap__orGcE(_M0MPC16string10StringView9get__char(ctx.input, offset), 65533)));
}
function _M0MPC14json12ParseContext21invalid__char_2einnerGcE(ctx, shift) {
  const offset = ctx.offset + shift | 0;
  return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE3Err(new _M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar(_M0FPC14json20offset__to__position(ctx.input, offset), _M0MPC16option6Option10unwrap__orGcE(_M0MPC16string10StringView9get__char(ctx.input, offset), 65533)));
}
function _M0MPC14json12ParseContext21invalid__char_2einnerGiE(ctx, shift) {
  const offset = ctx.offset + shift | 0;
  return new _M0DTPC16result6ResultGiRPC14json10ParseErrorE3Err(new _M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar(_M0FPC14json20offset__to__position(ctx.input, offset), _M0MPC16option6Option10unwrap__orGcE(_M0MPC16string10StringView9get__char(ctx.input, offset), 65533)));
}
function _M0MPC14json12ParseContext21invalid__char_2einnerGsE(ctx, shift) {
  const offset = ctx.offset + shift | 0;
  return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err(new _M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar(_M0FPC14json20offset__to__position(ctx.input, offset), _M0MPC16option6Option10unwrap__orGcE(_M0MPC16string10StringView9get__char(ctx.input, offset), 65533)));
}
function _M0MPC14json12ParseContext21invalid__char_2einnerGuE(ctx, shift) {
  const offset = ctx.offset + shift | 0;
  return new _M0DTPC16result6ResultGuRPC14json10ParseErrorE3Err(new _M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar(_M0FPC14json20offset__to__position(ctx.input, offset), _M0MPC16option6Option10unwrap__orGcE(_M0MPC16string10StringView9get__char(ctx.input, offset), 65533)));
}
function _M0MPC14json13DecodeContext4copy(self) {
  switch (self.$tag) {
    case 0: {
      return _M0DTPC14json13DecodeContext4Root__;
    }
    case 1: {
      const _Key = self;
      const _parent = _Key._0;
      const _key = _Key._1;
      return new _M0DTPC14json13DecodeContext3Key(_M0MPC14json13DecodeContext4copy(_parent), _key);
    }
    default: {
      const _Index = self;
      const _parent$2 = _Index._0;
      const _index = _Index._1;
      return new _M0DTPC14json13DecodeContext5Index(_M0MPC14json13DecodeContext4copy(_parent$2), _index);
    }
  }
}
function _M0MPC14json13DecodeContext5error(self, message) {
  return new _M0DTPC15error5Error61moonbitlang_2fcore_2fjson_2eJsonDecodeError_2eJsonDecodeError({ _0: _M0MPC14json13DecodeContext4copy(self), _1: message });
}
function _M0FPC14json13decode__errorGUisEE(path, msg) {
  return new _M0DTPC16result6ResultGUisERPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(path, msg));
}
function _M0FPC14json13decode__errorGiE(path, msg) {
  return new _M0DTPC16result6ResultGiRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(path, msg));
}
function _M0FPC14json13decode__errorGuE(path, msg) {
  return new _M0DTPC16result6ResultGuRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(path, msg));
}
function _M0IPC15tuple6Tuple2PC14json8FromJson10from__jsonGisE(json, path) {
  _L: {
    if (json.$tag === 5) {
      const _Array = json;
      const _x = _Array._0;
      if (_x.len === 2) {
        const _a = _x.buf[0];
        const _b = _x.buf[1];
        const _bind = _M0IPC13int3IntPC14json8FromJson10from__json(_a, new _M0DTPC14json13DecodeContext5Index(path, 0));
        let a;
        if (_bind.$tag === 1) {
          const _ok = _bind;
          a = _ok._0;
        } else {
          return _bind;
        }
        const _bind$2 = _M0IPC16string6StringPC14json8FromJson10from__json(_b, new _M0DTPC14json13DecodeContext5Index(path, 1));
        let b;
        if (_bind$2.$tag === 1) {
          const _ok = _bind$2;
          b = _ok._0;
        } else {
          return _bind$2;
        }
        return new _M0DTPC16result6ResultGUisERPC14json15JsonDecodeErrorE2Ok({ _0: a, _1: b });
      } else {
        break _L;
      }
    } else {
      break _L;
    }
  }
  return _M0FPC14json13decode__errorGUisEE(path, "expected tuple of size 2");
}
function _M0FPC14json8to__jsonGsE(value) {
  return new _M0DTPC14json4Json6String(value);
}
function _M0FPC14json8to__jsonGiE(value) {
  return _M0IPC13int3IntPC14json6ToJson8to__json(value);
}
function _M0FPC14json8to__jsonGRP25FZJJJ9cuesplice13CaptionFormatE(value) {
  return _M0IP25FZJJJ9cuesplice13CaptionFormatPC14json6ToJson8to__json(value);
}
function _M0FPC14json8to__jsonGRPB5ArrayGiEE(value) {
  return _M0IPC15array5ArrayPC14json6ToJson8to__jsonGiE(value);
}
function _M0FPC14json8to__jsonGRP25FZJJJ9cuesplice4PlanE(value) {
  return _M0IP25FZJJJ9cuesplice4PlanPC14json6ToJson8to__json(value);
}
function _M0FPC14json8to__jsonGRPB5ArrayGRP25FZJJJ9cuesplice3CueEE(value) {
  return _M0IPC15array5ArrayPC14json6ToJson8to__jsonGRP25FZJJJ9cuesplice3CueE(value);
}
function _M0FPC14json8to__jsonGRPB5ArrayGRP25FZJJJ9cuesplice4ClipEE(value) {
  return _M0IPC15array5ArrayPC14json6ToJson8to__jsonGRP25FZJJJ9cuesplice4ClipE(value);
}
function _M0IPC13int3IntPC14json6ToJson8to__json(self) {
  const _p = self + 0;
  const _p$2 = undefined;
  return new _M0DTPC14json4Json6Number(_p, _p$2);
}
function _M0IPC16double6DoublePC14json6ToJson8to__json(self) {
  if (self !== self) {
    const _p = "NaN";
    return new _M0DTPC14json4Json6String(_p);
  } else {
    if (self > $i64_reinterpret_f64(9218868437227405311n)) {
      const _p = "Infinity";
      return new _M0DTPC14json4Json6String(_p);
    } else {
      if (self < $i64_reinterpret_f64(18442240474082181119n)) {
        const _p = "-Infinity";
        return new _M0DTPC14json4Json6String(_p);
      } else {
        const _p = undefined;
        return new _M0DTPC14json4Json6Number(self, _p);
      }
    }
  }
}
function _M0IPC15array5ArrayPC14json6ToJson8to__jsonGiE(self) {
  const _p = _M0MPC15array5Array20unsafe__make__uninitGRPC14json4JsonE(self.len);
  const _p$2 = self.len;
  const _p$3 = self.buf;
  let _tmp = 0;
  while (true) {
    const _p$4 = _tmp;
    if (_p$4 < _p$2) {
      const _p$5 = _p$3[_p$4];
      const _p$6 = _M0IPC13int3IntPC14json6ToJson8to__json(_p$5);
      _p.buf[_p$4] = _p$6;
      _tmp = _p$4 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC14json4Json5Array(_p);
}
function _M0IPC15array5ArrayPC14json6ToJson8to__jsonGRP25FZJJJ9cuesplice3CueE(self) {
  const _p = _M0MPC15array5Array20unsafe__make__uninitGRPC14json4JsonE(self.len);
  const _p$2 = self.len;
  const _p$3 = self.buf;
  let _tmp = 0;
  while (true) {
    const _p$4 = _tmp;
    if (_p$4 < _p$2) {
      const _p$5 = _p$3[_p$4];
      const _p$6 = _M0IP25FZJJJ9cuesplice3CuePC14json6ToJson8to__json(_p$5);
      _p.buf[_p$4] = _p$6;
      _tmp = _p$4 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC14json4Json5Array(_p);
}
function _M0IPC15array5ArrayPC14json6ToJson8to__jsonGRP25FZJJJ9cuesplice4ClipE(self) {
  const _p = _M0MPC15array5Array20unsafe__make__uninitGRPC14json4JsonE(self.len);
  const _p$2 = self.len;
  const _p$3 = self.buf;
  let _tmp = 0;
  while (true) {
    const _p$4 = _tmp;
    if (_p$4 < _p$2) {
      const _p$5 = _p$3[_p$4];
      const _p$6 = _M0IP25FZJJJ9cuesplice4ClipPC14json6ToJson8to__json(_p$5);
      _p.buf[_p$4] = _p$6;
      _tmp = _p$4 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC14json4Json5Array(_p);
}
function _M0IPC15array5ArrayPC14json6ToJson8to__jsonGRP25FZJJJ9cuesplice5PieceE(self) {
  const _p = _M0MPC15array5Array20unsafe__make__uninitGRPC14json4JsonE(self.len);
  const _p$2 = self.len;
  const _p$3 = self.buf;
  let _tmp = 0;
  while (true) {
    const _p$4 = _tmp;
    if (_p$4 < _p$2) {
      const _p$5 = _p$3[_p$4];
      const _p$6 = _M0IP25FZJJJ9cuesplice5PiecePC14json6ToJson8to__json(_p$5);
      _p.buf[_p$4] = _p$6;
      _tmp = _p$4 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC14json4Json5Array(_p);
}
function _M0IPC15array5ArrayPC14json6ToJson8to__jsonGRP25FZJJJ9cuesplice10ReviewFlagE(self) {
  const _p = _M0MPC15array5Array20unsafe__make__uninitGRPC14json4JsonE(self.len);
  const _p$2 = self.len;
  const _p$3 = self.buf;
  let _tmp = 0;
  while (true) {
    const _p$4 = _tmp;
    if (_p$4 < _p$2) {
      const _p$5 = _p$3[_p$4];
      const _p$6 = _M0IP25FZJJJ9cuesplice10ReviewFlagPC14json6ToJson8to__json(_p$5);
      _p.buf[_p$4] = _p$6;
      _tmp = _p$4 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC14json4Json5Array(_p);
}
function _M0MPC14json12ParseContext21lex__skip__whitespace(ctx) {
  const end = ctx.end_offset;
  let _tmp;
  let _tmp$2 = ctx.offset;
  _L: while (true) {
    const offset = _tmp$2;
    if (offset >= end) {
      _tmp = offset;
      break;
    }
    _L$2: {
      const _bind = ctx.input;
      const _bind$2 = _bind.str.charCodeAt(_bind.start + offset | 0);
      switch (_bind$2) {
        case 32: {
          break _L$2;
        }
        case 9: {
          break _L$2;
        }
        case 13: {
          break _L$2;
        }
        case 10: {
          break _L$2;
        }
        default: {
          _tmp = offset;
          break _L;
        }
      }
    }
    _tmp$2 = offset + 1 | 0;
    continue;
  }
  ctx.offset = _tmp;
}
function _M0FPC14json12checked__mul(a, b) {
  if (BigInt.asUintN(64, a) === BigInt.asUintN(64, 0n) || BigInt.asUintN(64, b) === BigInt.asUintN(64, 0n)) {
    return _M0FPC14json12checked__mulN6constrS2525;
  }
  if (BigInt.asUintN(64, a) === BigInt.asUintN(64, 1n)) {
    return b;
  }
  if (BigInt.asUintN(64, b) === BigInt.asUintN(64, 1n)) {
    return a;
  }
  if ($i64_clz(b) === 0 || $i64_clz(a) === 0) {
    return undefined;
  }
  if (b === 0n) {
    $panic();
  }
  const quotient = BigInt.asUintN(64, BigInt.asUintN(64, 18446744073709551615n) / BigInt.asUintN(64, b));
  return BigInt.asUintN(64, a) > BigInt.asUintN(64, quotient) ? undefined : BigInt.asUintN(64, a * b);
}
function _M0FPC14json23json__pow10__fast__path(exponent) {
  const _p = exponent & 31;
  return _p >>> 0 < _M0FPC14json12pow10__table.length ? _M0FPC14json12pow10__table[_p] : $oob();
}
function _M0MPC14json14JsonNumberScan17try__fast__double(self) {
  if (BigInt.asUintN(64, self.mantissa) === BigInt.asUintN(64, 0n)) {
    return self.negative ? -0 : 0;
  }
  if (self.many_digits || (BigInt.asIntN(64, self.exponent) < BigInt.asIntN(64, 18446744073709551594n) || (BigInt.asIntN(64, self.exponent) > BigInt.asIntN(64, 37n) || BigInt.asUintN(64, self.mantissa) > BigInt.asUintN(64, 9007199254740992n)))) {
    return _M0FPC16double14not__a__number;
  }
  let value;
  if (BigInt.asIntN(64, self.exponent) <= BigInt.asIntN(64, 22n)) {
    const value$2 = $f64_convert_i64_u(BigInt.asUintN(64, self.mantissa));
    value = BigInt.asIntN(64, self.exponent) < BigInt.asIntN(64, 0n) ? value$2 / _M0FPC14json23json__pow10__fast__path(-(Number(BigInt.asIntN(32, self.exponent)) | 0) | 0) : value$2 * _M0FPC14json23json__pow10__fast__path(Number(BigInt.asIntN(32, self.exponent)) | 0);
  } else {
    const shift = BigInt.asUintN(64, self.exponent - 22n);
    const _tmp = self.mantissa;
    const _p = Number(BigInt.asIntN(32, shift)) | 0;
    const _bind = _M0FPC14json12checked__mul(_tmp, _p >>> 0 < _M0FPC14json17int__pow10__table.length ? _M0FPC14json17int__pow10__table[_p] : $oob());
    if (_bind === undefined) {
      return _M0FPC16double14not__a__number;
    } else {
      const _Some = _bind;
      const _mantissa = _Some;
      if (BigInt.asUintN(64, _mantissa) > BigInt.asUintN(64, 9007199254740992n)) {
        return _M0FPC16double14not__a__number;
      }
      value = $f64_convert_i64_u(BigInt.asUintN(64, _mantissa)) * _M0FPC14json23json__pow10__fast__path(22);
    }
  }
  return self.negative ? -value : value;
}
function _M0MPC14json12ParseContext17lex__integer__end(ctx, start, end) {
  const _bind = ctx.input;
  const negative = _bind.str.charCodeAt(_bind.start + start | 0) === 45;
  const number_start = negative ? start + 1 | 0 : start;
  let _tmp = number_start;
  let _tmp$2 = 0n;
  while (true) {
    const i = _tmp;
    const acc = _tmp$2;
    if (i >= end) {
      const value = negative ? BigInt.asUintN(64, -acc) : acc;
      const _bind$2 = $f64_convert_i64(BigInt.asIntN(64, value));
      const _bind$3 = undefined;
      return new _M0TPC14json11LexedNumber(_bind$3, _bind$2);
    }
    const _bind$2 = ctx.input;
    const digit = BigInt.asUintN(64, BigInt(_bind$2.str.charCodeAt(_bind$2.start + i | 0) - 48 | 0));
    const _tmp$3 = BigInt.asUintN(64, 9007199254740991n - digit);
    if (10n === 0n) {
      $panic();
    }
    if (BigInt.asIntN(64, acc) > BigInt.asIntN(64, BigInt.asUintN(64, BigInt.asIntN(64, _tmp$3) / BigInt.asIntN(64, 10n)))) {
      const s = _M0MPC16string10StringView12unsafe__view(ctx.input, start, end);
      let _try_err;
      _L: {
        const _bind$3 = _M0FPC28internal7strconv13parse__double(s);
        let value;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          value = _ok._0;
        } else {
          const _err = _bind$3;
          _try_err = _err._0;
          break _L;
        }
        const _bind$4 = s;
        return new _M0TPC14json11LexedNumber(_bind$4, value);
      }
      let _tmp$4;
      if (negative) {
        const _bind$3 = s;
        _tmp$4 = new _M0TPC14json11LexedNumber(_bind$3, _M0FPC16double13neg__infinity);
      } else {
        const _bind$3 = s;
        _tmp$4 = new _M0TPC14json11LexedNumber(_bind$3, _M0FPC16double8infinity);
      }
      return _tmp$4;
    }
    _tmp = i + 1 | 0;
    _tmp$2 = BigInt.asUintN(64, BigInt.asUintN(64, acc * 10n) + digit);
    continue;
  }
}
function _M0MPC14json12ParseContext18scan__json__number(ctx, start, end) {
  const _bind = ctx.input;
  const negative = _bind.str.charCodeAt(_bind.start + start | 0) === 45;
  let has_decimal = false;
  let has_exponent = false;
  let exponent_negative = false;
  let exponent_part = 0n;
  let fractional_digits = 0;
  let mantissa = 0n;
  let significant_digits = 0;
  let seen_nonzero = false;
  const _bind$2 = negative ? start + 1 | 0 : start;
  let _tmp = _bind$2;
  while (true) {
    const i = _tmp;
    if (i < end) {
      _L: {
        _L$2: {
          const _bind$3 = ctx.input;
          const _bind$4 = _bind$3.str.charCodeAt(_bind$3.start + i | 0);
          if (_bind$4 >= 48 && _bind$4 <= 57) {
            const digit = _bind$4 - 48 | 0;
            if (has_exponent) {
              if (BigInt.asIntN(64, exponent_part) < BigInt.asIntN(64, 100000n)) {
                const next_exponent = BigInt.asUintN(64, BigInt.asUintN(64, exponent_part * 10n) + BigInt.asUintN(64, BigInt(digit)));
                exponent_part = BigInt.asIntN(64, next_exponent) > BigInt.asIntN(64, 100000n) ? 100000n : next_exponent;
              }
            } else {
              if (has_decimal) {
                fractional_digits = fractional_digits + 1 | 0;
              }
              if (digit !== 0 || seen_nonzero) {
                seen_nonzero = true;
                significant_digits = significant_digits + 1 | 0;
                if (significant_digits <= 19) {
                  mantissa = BigInt.asUintN(64, BigInt.asUintN(64, mantissa * 10n) + BigInt.asUintN(64, BigInt(digit >>> 0)));
                }
              }
            }
          } else {
            if (_bind$4 === 46) {
              has_decimal = true;
            } else {
              if (_bind$4 === 101) {
                break _L$2;
              } else {
                if (_bind$4 === 69) {
                  break _L$2;
                }
              }
            }
          }
          break _L;
        }
        has_exponent = true;
        if ((i + 1 | 0) < end) {
          const _bind$3 = ctx.input;
          const next = _bind$3.str.charCodeAt(_bind$3.start + (i + 1 | 0) | 0);
          if (next === 45) {
            exponent_negative = true;
          }
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const exponent_part$2 = exponent_negative ? BigInt.asUintN(64, -exponent_part) : exponent_part;
  return new _M0TPC14json14JsonNumberScan(negative, !has_decimal && !has_exponent, mantissa, BigInt.asUintN(64, exponent_part$2 - BigInt.asUintN(64, BigInt(fractional_digits))), significant_digits > 19);
}
function _M0MPC14json12ParseContext18lex__number__value(ctx, start, end) {
  const scan = _M0MPC14json12ParseContext18scan__json__number(ctx, start, end);
  if (scan.is_integer) {
    if (!scan.many_digits && (BigInt.asUintN(64, scan.exponent) === BigInt.asUintN(64, 0n) && BigInt.asUintN(64, scan.mantissa) <= BigInt.asUintN(64, 9007199254740991n))) {
      const v = $f64_convert_i64(BigInt.asIntN(64, scan.mantissa));
      const value = scan.negative ? -v : v;
      const _bind = undefined;
      return new _M0TPC14json11LexedNumber(_bind, value);
    }
    return _M0MPC14json12ParseContext17lex__integer__end(ctx, start, end);
  }
  const fast = _M0MPC14json14JsonNumberScan17try__fast__double(scan);
  if (!(fast !== fast)) {
    const _bind = undefined;
    return new _M0TPC14json11LexedNumber(_bind, fast);
  }
  if (!scan.many_digits) {
    const fast$2 = _M0FPC28internal7strconv20try__eisel__lemire64(scan.mantissa, scan.exponent, scan.negative);
    if (!(fast$2 !== fast$2)) {
      const _bind = undefined;
      return new _M0TPC14json11LexedNumber(_bind, fast$2);
    }
  }
  const s = _M0MPC16string10StringView12unsafe__view(ctx.input, start, end);
  let _try_err;
  _L: {
    const _bind = _M0FPC28internal7strconv13parse__double(s);
    let d;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      d = _ok._0;
    } else {
      const _err = _bind;
      _try_err = _err._0;
      break _L;
    }
    const _bind$2 = undefined;
    return new _M0TPC14json11LexedNumber(_bind$2, d);
  }
  if (scan.negative) {
    const _bind = s;
    return new _M0TPC14json11LexedNumber(_bind, _M0FPC16double13neg__infinity);
  } else {
    const _bind = s;
    return new _M0TPC14json11LexedNumber(_bind, _M0FPC16double8infinity);
  }
}
function _M0MPC14json12ParseContext16lex__number__end(ctx, start, end) {
  const number = _M0MPC14json12ParseContext18lex__number__value(ctx, start, end);
  if (ctx.preserve_number_repr) {
    const _bind = number.value;
    const _bind$2 = _M0MPC16string10StringView12unsafe__view(ctx.input, start, end);
    return new _M0TPC14json11LexedNumber(_bind$2, _bind);
  } else {
    return number;
  }
}
function _M0MPC14json12ParseContext20reject__char_2einnerGcE(ctx, blame) {
  if (ctx.offset < ctx.end_offset) {
    const _tmp = ctx.offset;
    const _bind = _M0MPC16string10StringView9get__char(ctx.input, ctx.offset);
    let _tmp$2;
    if (_bind === -1) {
      _tmp$2 = 1;
    } else {
      const _Some = _bind;
      const _c = _Some;
      const _p = _c;
      _tmp$2 = _p <= 65535 ? 1 : 2;
    }
    ctx.offset = _tmp + _tmp$2 | 0;
    return _M0MPC14json12ParseContext21invalid__char_2einnerGcE(ctx, blame - ctx.offset | 0);
  } else {
    return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
  }
}
function _M0MPC14json12ParseContext20reject__char_2einnerGiE(ctx, blame) {
  if (ctx.offset < ctx.end_offset) {
    const _tmp = ctx.offset;
    const _bind = _M0MPC16string10StringView9get__char(ctx.input, ctx.offset);
    let _tmp$2;
    if (_bind === -1) {
      _tmp$2 = 1;
    } else {
      const _Some = _bind;
      const _c = _Some;
      const _p = _c;
      _tmp$2 = _p <= 65535 ? 1 : 2;
    }
    ctx.offset = _tmp + _tmp$2 | 0;
    return _M0MPC14json12ParseContext21invalid__char_2einnerGiE(ctx, blame - ctx.offset | 0);
  } else {
    return new _M0DTPC16result6ResultGiRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
  }
}
function _M0MPC14json12ParseContext20reject__char_2einnerGuE(ctx, blame) {
  if (ctx.offset < ctx.end_offset) {
    const _tmp = ctx.offset;
    const _bind = _M0MPC16string10StringView9get__char(ctx.input, ctx.offset);
    let _tmp$2;
    if (_bind === -1) {
      _tmp$2 = 1;
    } else {
      const _Some = _bind;
      const _c = _Some;
      const _p = _c;
      _tmp$2 = _p <= 65535 ? 1 : 2;
    }
    ctx.offset = _tmp + _tmp$2 | 0;
    return _M0MPC14json12ParseContext21invalid__char_2einnerGuE(ctx, blame - ctx.offset | 0);
  } else {
    return new _M0DTPC16result6ResultGuRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
  }
}
function _M0MPC14json12ParseContext12reject__charGcE(ctx, blame$46$opt) {
  let blame;
  if (blame$46$opt === undefined) {
    blame = ctx.offset;
  } else {
    const _Some = blame$46$opt;
    blame = _Some;
  }
  return _M0MPC14json12ParseContext20reject__char_2einnerGcE(ctx, blame);
}
function _M0MPC14json12ParseContext12reject__charGiE(ctx, blame$46$opt) {
  let blame;
  if (blame$46$opt === undefined) {
    blame = ctx.offset;
  } else {
    const _Some = blame$46$opt;
    blame = _Some;
  }
  return _M0MPC14json12ParseContext20reject__char_2einnerGiE(ctx, blame);
}
function _M0MPC14json12ParseContext16lex__hex__digits(ctx, n) {
  let _tmp;
  let _tmp$2 = 0;
  let _tmp$3 = 0;
  while (true) {
    const _ = _tmp$2;
    const r = _tmp$3;
    if (_ < n) {
      if (ctx.offset < ctx.end_offset) {
        const _bind = ctx.input;
        const unit = _bind.str.charCodeAt(_bind.start + ctx.offset | 0);
        let d;
        if (unit >= 48 && unit <= 57) {
          d = unit - 48 | 0;
        } else {
          if (unit >= 65 && unit <= 70) {
            d = (unit - 65 | 0) + 10 | 0;
          } else {
            if (unit >= 97 && unit <= 102) {
              d = (unit - 97 | 0) + 10 | 0;
            } else {
              const _bind$2 = _M0MPC14json12ParseContext12reject__charGiE(ctx, undefined);
              if (_bind$2.$tag === 1) {
                const _ok = _bind$2;
                d = _ok._0;
              } else {
                return _bind$2;
              }
            }
          }
        }
        ctx.offset = ctx.offset + 1 | 0;
        _tmp$2 = _ + 1 | 0;
        _tmp$3 = r << 4 | d;
        continue;
      } else {
        return new _M0DTPC16result6ResultGiRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
      }
    } else {
      _tmp = r;
      break;
    }
  }
  return new _M0DTPC16result6ResultGiRPC14json10ParseErrorE2Ok(_tmp);
}
function _M0MPC14json12ParseContext19unpaired__surrogateGcE(ctx, escape_start) {
  return _M0MPC14json12ParseContext21invalid__char_2einnerGcE(ctx, escape_start - ctx.offset | 0);
}
function _M0MPC14json12ParseContext20lex__unicode__escape(ctx) {
  const escape_start = ctx.offset - 2 | 0;
  const _bind = _M0MPC14json12ParseContext16lex__hex__digits(ctx, 4);
  let first;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    first = _ok._0;
  } else {
    return _bind;
  }
  if (first >= 55296 && first <= 56319) {
    _L: {
      const _bind$2 = _M0MPC16string10StringView3get(ctx.input, ctx.offset);
      if (_bind$2 === -1) {
        break _L;
      } else {
        const _Some = _bind$2;
        const _x = _Some;
        if (_x === 92) {
          const _scanner_data_447 = ctx.input;
          const _scanner_data_start_448 = _scanner_data_447.start;
          const _scan_cursor_453 = ctx.offset;
          if (_scan_cursor_453 >>> 0 > (_scanner_data_447.end - _scanner_data_447.start | 0) >>> 0) {
            $panic("lexscan: cursor is out of range");
          }
          let _cursor_444 = _scanner_data_start_448 + _scan_cursor_453 | 0;
          const _input_end_446 = _scanner_data_start_448 + (_scanner_data_447.end - _scanner_data_447.start | 0) | 0;
          const _start_445 = _cursor_444;
          let _accept_state_449 = -1;
          let _match_end_450 = -1;
          let _labelled_block_result;
          _L$2: {
            if (_cursor_444 < _input_end_446) {
              const _next_char_452 = _scanner_data_447.str.charCodeAt(_cursor_444);
              _cursor_444 = _cursor_444 + 1 | 0;
              if (_next_char_452 < 93) {
                if (_next_char_452 < 92) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  if (_cursor_444 < _input_end_446) {
                    if (_scanner_data_447.str.charCodeAt(_cursor_444) === 117) {
                      _cursor_444 = _cursor_444 + 1 | 0;
                      _accept_state_449 = 1;
                      _match_end_450 = _cursor_444;
                      _labelled_block_result = undefined;
                      break _L$2;
                    } else {
                      _labelled_block_result = undefined;
                      break _L$2;
                    }
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                }
              } else {
                if (_next_char_452 > 56319) {
                  if (_next_char_452 < 57344) {
                    _accept_state_449 = 0;
                    _match_end_450 = _cursor_444;
                    _labelled_block_result = undefined;
                    break _L$2;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            } else {
              _labelled_block_result = undefined;
              break _L$2;
            }
          }
          const _bind$3 = _accept_state_449;
          switch (_bind$3) {
            case 1: {
              const _p = _match_end_450 - _scanner_data_start_448 | 0;
              ctx.offset = _p;
              break;
            }
            case 0: {
              $panic("lexscan: cursor is inside a surrogate pair");
              break;
            }
            default: {
              const _p$2 = _start_445 - _scanner_data_start_448 | 0;
              ctx.offset = _p$2;
              ctx.offset = ctx.offset + 1 | 0;
              const _bind$4 = _M0MPC14json12ParseContext20reject__char_2einnerGuE(ctx, escape_start);
              if (_bind$4.$tag === 1) {
                const _ok = _bind$4;
                _ok._0;
              } else {
                return _bind$4;
              }
            }
          }
          const _bind$5 = _M0MPC14json12ParseContext16lex__hex__digits(ctx, 4);
          let second;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            second = _ok._0;
          } else {
            return _bind$5;
          }
          return second >= 56320 && second <= 57343 ? new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(((first << 10) + second | 0) - 56613888 | 0) : _M0MPC14json12ParseContext19unpaired__surrogateGcE(ctx, escape_start);
        } else {
          break _L;
        }
      }
    }
    return _M0MPC14json12ParseContext20reject__char_2einnerGcE(ctx, escape_start);
  } else {
    return first >= 56320 && first <= 57343 ? _M0MPC14json12ParseContext19unpaired__surrogateGcE(ctx, escape_start) : new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(first);
  }
}
function _M0MPC14json12ParseContext11lex__escape(ctx) {
  const i = ctx.offset;
  if (i < ctx.end_offset) {
    const _bind = ctx.input;
    const escape = _bind.str.charCodeAt(_bind.start + i | 0);
    ctx.offset = i + 1 | 0;
    _L: {
      switch (escape) {
        case 98: {
          return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(8);
        }
        case 102: {
          return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(12);
        }
        case 110: {
          return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(10);
        }
        case 114: {
          return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(13);
        }
        case 116: {
          return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(9);
        }
        case 34: {
          break _L;
        }
        case 92: {
          break _L;
        }
        case 47: {
          break _L;
        }
        case 117: {
          return _M0MPC14json12ParseContext20lex__unicode__escape(ctx);
        }
        default: {
          ctx.offset = i;
          return _M0MPC14json12ParseContext12reject__charGcE(ctx, undefined);
        }
      }
    }
    return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(escape);
  } else {
    return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
  }
}
function _M0MPC14json12ParseContext17lex__string__slow(ctx, run_start) {
  const end = ctx.end_offset;
  const _p = end - run_start | 0;
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(_p < 32 ? _p : 32);
  const _p$2 = ctx.input;
  const base = _p$2.start;
  const _p$3 = ctx.input;
  const input = _p$3.str;
  let _tmp = ctx.offset;
  let _tmp$2 = run_start;
  let _tmp$3 = 0;
  while (true) {
    const i = _tmp;
    const start = _tmp$2;
    if (i < end) {
      const unit = input.charCodeAt(base + i | 0);
      if (unit <= 92) {
        if (unit < 32) {
          ctx.offset = i + 1 | 0;
          const _bind = _M0MPC14json12ParseContext21invalid__char_2einnerGuE(ctx, -1);
          if (_bind.$tag === 1) {
            const _ok = _bind;
            _ok._0;
          } else {
            return _bind;
          }
        }
        if (unit === 34 || unit === 92) {
          if (start < i) {
            _M0IPB13StringBuilderPB6Logger11write__view(buf, new _M0TPC16string10StringView(input, base + start | 0, base + i | 0));
          }
          if (unit === 34) {
            ctx.offset = i + 1 | 0;
            break;
          }
          ctx.offset = i + 1 | 0;
          const _bind = _M0MPC14json12ParseContext11lex__escape(ctx);
          let _tmp$4;
          if (_bind.$tag === 1) {
            const _ok = _bind;
            _tmp$4 = _ok._0;
          } else {
            return _bind;
          }
          _M0IPB13StringBuilderPB6Logger11write__char(buf, _tmp$4);
          _tmp = ctx.offset;
          _tmp$2 = ctx.offset;
          _tmp$3 = ctx.offset + 32 | 0;
          continue;
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
    }
  }
  return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok(buf.val);
}
function _M0MPC14json12ParseContext11lex__string(ctx) {
  const string_start = ctx.offset;
  const end = ctx.end_offset;
  let _tmp = string_start;
  while (true) {
    const i = _tmp;
    if (i < end) {
      const _bind = ctx.input;
      const c = _bind.str.charCodeAt(_bind.start + i | 0);
      if (c === 34) {
        ctx.offset = i + 1 | 0;
        const _p = ctx.input;
        const base = _p.start;
        const _p$2 = ctx.input;
        return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok(_p$2.str.substring(base + string_start | 0, base + i | 0));
      } else {
        if (c === 92) {
          ctx.offset = i;
          const _bind$2 = _M0MPC14json12ParseContext17lex__string__slow(ctx, string_start);
          let _tmp$2;
          if (_bind$2.$tag === 1) {
            const _ok = _bind$2;
            _tmp$2 = _ok._0;
          } else {
            return _bind$2;
          }
          return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok(_tmp$2);
        } else {
          if (c < 32) {
            ctx.offset = i + 1 | 0;
            const _bind$2 = _M0MPC14json12ParseContext21invalid__char_2einnerGuE(ctx, -1);
            if (_bind$2.$tag === 1) {
              const _ok = _bind$2;
              _ok._0;
            } else {
              return _bind$2;
            }
          }
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
}
function _M0MPC14json12ParseContext16unexpected__charGORPC14json4JsonE(ctx) {
  if (ctx.offset < ctx.end_offset) {
    return _M0MPC14json12ParseContext21invalid__char_2einnerGORPC14json4JsonE(ctx, 0);
  } else {
    return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
  }
}
function _M0MPC14json12ParseContext16unexpected__charGsE(ctx) {
  if (ctx.offset < ctx.end_offset) {
    return _M0MPC14json12ParseContext21invalid__char_2einnerGsE(ctx, 0);
  } else {
    return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
  }
}
function _M0MPC14json12ParseContext16unexpected__charGuE(ctx) {
  if (ctx.offset < ctx.end_offset) {
    return _M0MPC14json12ParseContext21invalid__char_2einnerGuE(ctx, 0);
  } else {
    return new _M0DTPC16result6ResultGuRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
  }
}
function _M0MPC14json12ParseContext17unexpected__tokenGORPC14json4JsonE(ctx) {
  _M0MPC14json12ParseContext21lex__skip__whitespace(ctx);
  return _M0MPC14json12ParseContext16unexpected__charGORPC14json4JsonE(ctx);
}
function _M0MPC14json12ParseContext17unexpected__tokenGsE(ctx) {
  _M0MPC14json12ParseContext21lex__skip__whitespace(ctx);
  return _M0MPC14json12ParseContext16unexpected__charGsE(ctx);
}
function _M0MPC14json12ParseContext17unexpected__tokenGuE(ctx) {
  _M0MPC14json12ParseContext21lex__skip__whitespace(ctx);
  return _M0MPC14json12ParseContext16unexpected__charGuE(ctx);
}
function _M0MPC14json12ParseContext10lex__value(ctx) {
  const _scanner_data_266 = ctx.input;
  const _scanner_data_start_267 = _scanner_data_266.start;
  const _scan_cursor_301 = ctx.offset;
  if (_scan_cursor_301 >>> 0 > (_scanner_data_266.end - _scanner_data_266.start | 0) >>> 0) {
    $panic("lexscan: cursor is out of range");
  }
  let _cursor_263 = _scanner_data_start_267 + _scan_cursor_301 | 0;
  const _input_end_265 = _scanner_data_start_267 + (_scanner_data_266.end - _scanner_data_266.start | 0) | 0;
  const _start_264 = _cursor_263;
  let _accept_state_268 = -1;
  let _match_end_269 = -1;
  let _match_tag_saver_0_270 = -1;
  let _tag_0_283 = -1;
  let _labelled_block_result;
  _L: {
    let _labelled_block_result$2;
    _L$2: {
      let _labelled_block_result$3;
      _L$3: {
        let _labelled_block_result$4;
        _L$4: {
          let _labelled_block_result$5;
          _L$5: {
            let _labelled_block_result$6;
            _L$6: {
              let _labelled_block_result$7;
              _L$7: {
                let _labelled_block_result$8;
                _L$8: {
                  let _labelled_block_result$9;
                  _L$9: {
                    let _labelled_block_result$10;
                    _L$10: {
                      let _labelled_block_result$11;
                      _L$11: {
                        let _labelled_block_result$12;
                        _L$12: {
                          _tag_0_283 = _cursor_263;
                          if (_cursor_263 < _input_end_265) {
                            let _labelled_block_result$13;
                            _L$13: {
                              const _next_char_287 = _scanner_data_266.str.charCodeAt(_cursor_263);
                              _cursor_263 = _cursor_263 + 1 | 0;
                              if (_next_char_287 < 58) {
                                if (_next_char_287 < 33) {
                                  if (_next_char_287 < 13) {
                                    if (_next_char_287 >= 9 && _next_char_287 <= 10) {
                                      _labelled_block_result$13 = undefined;
                                      break _L$13;
                                    } else {
                                      _labelled_block_result = undefined;
                                      break _L;
                                    }
                                  } else {
                                    if (_next_char_287 > 13) {
                                      if (_next_char_287 < 32) {
                                        _labelled_block_result = undefined;
                                        break _L;
                                      } else {
                                        _labelled_block_result$13 = undefined;
                                        break _L$13;
                                      }
                                    } else {
                                      _labelled_block_result$13 = undefined;
                                      break _L$13;
                                    }
                                  }
                                } else {
                                  if (_next_char_287 > 33) {
                                    if (_next_char_287 < 46) {
                                      if (_next_char_287 < 35) {
                                        _labelled_block_result$10 = undefined;
                                        break _L$10;
                                      } else {
                                        if (_next_char_287 > 44) {
                                          _labelled_block_result$12 = undefined;
                                          break _L$12;
                                        } else {
                                          _labelled_block_result = undefined;
                                          break _L;
                                        }
                                      }
                                    } else {
                                      if (_next_char_287 > 47) {
                                        if (_next_char_287 < 49) {
                                          _labelled_block_result$9 = undefined;
                                          break _L$9;
                                        } else {
                                          _labelled_block_result$11 = undefined;
                                          break _L$11;
                                        }
                                      } else {
                                        _labelled_block_result = undefined;
                                        break _L;
                                      }
                                    }
                                  } else {
                                    _labelled_block_result = undefined;
                                    break _L;
                                  }
                                }
                              } else {
                                if (_next_char_287 > 90) {
                                  if (_next_char_287 < 116) {
                                    if (_next_char_287 < 103) {
                                      if (_next_char_287 < 92) {
                                        _labelled_block_result$3 = undefined;
                                        break _L$3;
                                      } else {
                                        if (_next_char_287 > 101) {
                                          _labelled_block_result$2 = undefined;
                                          break _L$2;
                                        } else {
                                          _labelled_block_result = undefined;
                                          break _L;
                                        }
                                      }
                                    } else {
                                      if (_next_char_287 > 109) {
                                        if (_next_char_287 < 111) {
                                          _labelled_block_result$4 = undefined;
                                          break _L$4;
                                        } else {
                                          _labelled_block_result = undefined;
                                          break _L;
                                        }
                                      } else {
                                        _labelled_block_result = undefined;
                                        break _L;
                                      }
                                    }
                                  } else {
                                    if (_next_char_287 > 116) {
                                      if (_next_char_287 < 124) {
                                        if (_next_char_287 < 123) {
                                          _labelled_block_result = undefined;
                                          break _L;
                                        } else {
                                          _labelled_block_result$3 = undefined;
                                          break _L$3;
                                        }
                                      } else {
                                        if (_next_char_287 > 56319) {
                                          if (_next_char_287 < 57344) {
                                            _accept_state_268 = 0;
                                            _match_end_269 = _cursor_263;
                                            _labelled_block_result = undefined;
                                            break _L;
                                          } else {
                                            _labelled_block_result = undefined;
                                            break _L;
                                          }
                                        } else {
                                          _labelled_block_result = undefined;
                                          break _L;
                                        }
                                      }
                                    } else {
                                      _labelled_block_result$7 = undefined;
                                      break _L$7;
                                    }
                                  }
                                } else {
                                  _labelled_block_result = undefined;
                                  break _L;
                                }
                              }
                            }
                            while (true) {
                              _tag_0_283 = _cursor_263;
                              if (_cursor_263 < _input_end_265) {
                                let _labelled_block_result$14;
                                _L$14: {
                                  const _next_char_285 = _scanner_data_266.str.charCodeAt(_cursor_263);
                                  _cursor_263 = _cursor_263 + 1 | 0;
                                  if (_next_char_285 < 49) {
                                    if (_next_char_285 < 33) {
                                      if (_next_char_285 < 13) {
                                        if (_next_char_285 >= 9 && _next_char_285 <= 10) {
                                          _labelled_block_result$14 = undefined;
                                          break _L$14;
                                        } else {
                                          _labelled_block_result = undefined;
                                          break _L;
                                        }
                                      } else {
                                        if (_next_char_285 > 13) {
                                          if (_next_char_285 < 32) {
                                            _labelled_block_result = undefined;
                                            break _L;
                                          } else {
                                            _labelled_block_result$14 = undefined;
                                            break _L$14;
                                          }
                                        } else {
                                          _labelled_block_result$14 = undefined;
                                          break _L$14;
                                        }
                                      }
                                    } else {
                                      if (_next_char_285 > 33) {
                                        if (_next_char_285 < 45) {
                                          if (_next_char_285 < 35) {
                                            _labelled_block_result$10 = undefined;
                                            break _L$10;
                                          } else {
                                            _labelled_block_result = undefined;
                                            break _L;
                                          }
                                        } else {
                                          if (_next_char_285 > 45) {
                                            if (_next_char_285 < 48) {
                                              _labelled_block_result = undefined;
                                              break _L;
                                            } else {
                                              _labelled_block_result$9 = undefined;
                                              break _L$9;
                                            }
                                          } else {
                                            _labelled_block_result$12 = undefined;
                                            break _L$12;
                                          }
                                        }
                                      } else {
                                        _labelled_block_result = undefined;
                                        break _L;
                                      }
                                    }
                                  } else {
                                    if (_next_char_285 > 57) {
                                      if (_next_char_285 < 110) {
                                        if (_next_char_285 < 92) {
                                          if (_next_char_285 < 91) {
                                            _labelled_block_result = undefined;
                                            break _L;
                                          } else {
                                            _labelled_block_result$3 = undefined;
                                            break _L$3;
                                          }
                                        } else {
                                          if (_next_char_285 > 101) {
                                            if (_next_char_285 < 103) {
                                              _labelled_block_result$2 = undefined;
                                              break _L$2;
                                            } else {
                                              _labelled_block_result = undefined;
                                              break _L;
                                            }
                                          } else {
                                            _labelled_block_result = undefined;
                                            break _L;
                                          }
                                        }
                                      } else {
                                        if (_next_char_285 > 110) {
                                          if (_next_char_285 < 117) {
                                            if (_next_char_285 < 116) {
                                              _labelled_block_result = undefined;
                                              break _L;
                                            } else {
                                              _labelled_block_result$7 = undefined;
                                              break _L$7;
                                            }
                                          } else {
                                            if (_next_char_285 > 122) {
                                              if (_next_char_285 < 124) {
                                                _labelled_block_result$3 = undefined;
                                                break _L$3;
                                              } else {
                                                _labelled_block_result = undefined;
                                                break _L;
                                              }
                                            } else {
                                              _labelled_block_result = undefined;
                                              break _L;
                                            }
                                          }
                                        } else {
                                          _labelled_block_result$4 = undefined;
                                          break _L$4;
                                        }
                                      }
                                    } else {
                                      _labelled_block_result$11 = undefined;
                                      break _L$11;
                                    }
                                  }
                                }
                                continue;
                              } else {
                                _labelled_block_result = undefined;
                                break _L;
                              }
                            }
                          } else {
                            _labelled_block_result = undefined;
                            break _L;
                          }
                        }
                        _accept_state_268 = 1;
                        _match_end_269 = _cursor_263;
                        if (_cursor_263 < _input_end_265) {
                          const _next_char_289 = _scanner_data_266.str.charCodeAt(_cursor_263);
                          _cursor_263 = _cursor_263 + 1 | 0;
                          if (_next_char_289 < 49) {
                            if (_next_char_289 < 48) {
                              _labelled_block_result = undefined;
                              break _L;
                            } else {
                              _labelled_block_result$9 = undefined;
                              break _L$9;
                            }
                          } else {
                            if (_next_char_289 > 57) {
                              _labelled_block_result = undefined;
                              break _L;
                            } else {
                              _labelled_block_result$11 = undefined;
                              break _L$11;
                            }
                          }
                        } else {
                          _labelled_block_result = undefined;
                          break _L;
                        }
                      }
                      while (true) {
                        _match_tag_saver_0_270 = _tag_0_283;
                        _accept_state_268 = 2;
                        _match_end_269 = _cursor_263;
                        if (_cursor_263 < _input_end_265) {
                          const _next_char_291 = _scanner_data_266.str.charCodeAt(_cursor_263);
                          _cursor_263 = _cursor_263 + 1 | 0;
                          if (_next_char_291 < 58) {
                            if (_next_char_291 < 47) {
                              if (_next_char_291 < 46) {
                                _labelled_block_result = undefined;
                                break _L;
                              } else {
                                _labelled_block_result$8 = undefined;
                                break _L$8;
                              }
                            } else {
                              if (_next_char_291 > 47) {
                                continue;
                              } else {
                                _labelled_block_result = undefined;
                                break _L;
                              }
                            }
                          } else {
                            if (_next_char_291 > 68) {
                              if (_next_char_291 < 101) {
                                if (_next_char_291 < 70) {
                                  _labelled_block_result$6 = undefined;
                                  break _L$6;
                                } else {
                                  _labelled_block_result = undefined;
                                  break _L;
                                }
                              } else {
                                if (_next_char_291 > 101) {
                                  _labelled_block_result = undefined;
                                  break _L;
                                } else {
                                  _labelled_block_result$6 = undefined;
                                  break _L$6;
                                }
                              }
                            } else {
                              _labelled_block_result = undefined;
                              break _L;
                            }
                          }
                        } else {
                          _labelled_block_result = undefined;
                          break _L;
                        }
                      }
                    }
                    _accept_state_268 = 3;
                    _match_end_269 = _cursor_263;
                    _labelled_block_result = undefined;
                    break _L;
                  }
                  _match_tag_saver_0_270 = _tag_0_283;
                  _accept_state_268 = 2;
                  _match_end_269 = _cursor_263;
                  if (_cursor_263 < _input_end_265) {
                    const _next_char_292 = _scanner_data_266.str.charCodeAt(_cursor_263);
                    _cursor_263 = _cursor_263 + 1 | 0;
                    if (_next_char_292 < 69) {
                      if (_next_char_292 === 46) {
                        _labelled_block_result$8 = undefined;
                        break _L$8;
                      } else {
                        _labelled_block_result = undefined;
                        break _L;
                      }
                    } else {
                      if (_next_char_292 > 69) {
                        if (_next_char_292 === 101) {
                          _labelled_block_result$6 = undefined;
                          break _L$6;
                        } else {
                          _labelled_block_result = undefined;
                          break _L;
                        }
                      } else {
                        _labelled_block_result$6 = undefined;
                        break _L$6;
                      }
                    }
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                }
                _accept_state_268 = 4;
                _match_end_269 = _cursor_263;
                if (_cursor_263 < _input_end_265) {
                  const _next_char_295 = _scanner_data_266.str.charCodeAt(_cursor_263);
                  _cursor_263 = _cursor_263 + 1 | 0;
                  if (_next_char_295 >= 48 && _next_char_295 <= 57) {
                    while (true) {
                      _match_tag_saver_0_270 = _tag_0_283;
                      _accept_state_268 = 2;
                      _match_end_269 = _cursor_263;
                      if (_cursor_263 < _input_end_265) {
                        const _next_char_294 = _scanner_data_266.str.charCodeAt(_cursor_263);
                        _cursor_263 = _cursor_263 + 1 | 0;
                        if (_next_char_294 < 69) {
                          if (_next_char_294 >= 48 && _next_char_294 <= 57) {
                            continue;
                          } else {
                            _labelled_block_result = undefined;
                            break _L;
                          }
                        } else {
                          if (_next_char_294 > 69) {
                            if (_next_char_294 === 101) {
                              _labelled_block_result$6 = undefined;
                              break _L$6;
                            } else {
                              _labelled_block_result = undefined;
                              break _L;
                            }
                          } else {
                            _labelled_block_result$6 = undefined;
                            break _L$6;
                          }
                        }
                      } else {
                        _labelled_block_result = undefined;
                        break _L;
                      }
                    }
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              }
              _accept_state_268 = 5;
              _match_end_269 = _cursor_263;
              if (_cursor_263 < _input_end_265) {
                if (_scanner_data_266.str.charCodeAt(_cursor_263) === 114) {
                  _cursor_263 = _cursor_263 + 1 | 0;
                  _accept_state_268 = 5;
                  _match_end_269 = _cursor_263;
                  if (_cursor_263 < _input_end_265) {
                    if (_scanner_data_266.str.charCodeAt(_cursor_263) === 117) {
                      _cursor_263 = _cursor_263 + 1 | 0;
                      _accept_state_268 = 5;
                      _match_end_269 = _cursor_263;
                      if (_cursor_263 < _input_end_265) {
                        if (_scanner_data_266.str.charCodeAt(_cursor_263) === 101) {
                          _cursor_263 = _cursor_263 + 1 | 0;
                          _accept_state_268 = 6;
                          _match_end_269 = _cursor_263;
                          _labelled_block_result = undefined;
                          break _L;
                        } else {
                          _labelled_block_result = undefined;
                          break _L;
                        }
                      } else {
                        _labelled_block_result = undefined;
                        break _L;
                      }
                    } else {
                      _labelled_block_result = undefined;
                      break _L;
                    }
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              } else {
                _labelled_block_result = undefined;
                break _L;
              }
            }
            _accept_state_268 = 7;
            _match_end_269 = _cursor_263;
            if (_cursor_263 < _input_end_265) {
              let _labelled_block_result$7;
              _L$7: {
                const _next_char_297 = _scanner_data_266.str.charCodeAt(_cursor_263);
                _cursor_263 = _cursor_263 + 1 | 0;
                if (_next_char_297 < 45) {
                  if (_next_char_297 === 43) {
                    _labelled_block_result$7 = undefined;
                    break _L$7;
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                } else {
                  if (_next_char_297 > 45) {
                    if (_next_char_297 >= 48 && _next_char_297 <= 57) {
                      _labelled_block_result$5 = undefined;
                      break _L$5;
                    } else {
                      _labelled_block_result = undefined;
                      break _L;
                    }
                  } else {
                    _labelled_block_result$7 = undefined;
                    break _L$7;
                  }
                }
              }
              _accept_state_268 = 7;
              _match_end_269 = _cursor_263;
              if (_cursor_263 < _input_end_265) {
                const _next_char_296 = _scanner_data_266.str.charCodeAt(_cursor_263);
                _cursor_263 = _cursor_263 + 1 | 0;
                if (_next_char_296 >= 48 && _next_char_296 <= 57) {
                  _labelled_block_result$5 = undefined;
                  break _L$5;
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              } else {
                _labelled_block_result = undefined;
                break _L;
              }
            } else {
              _labelled_block_result = undefined;
              break _L;
            }
          }
          while (true) {
            _match_tag_saver_0_270 = _tag_0_283;
            _accept_state_268 = 2;
            _match_end_269 = _cursor_263;
            if (_cursor_263 < _input_end_265) {
              const _next_char_300 = _scanner_data_266.str.charCodeAt(_cursor_263);
              _cursor_263 = _cursor_263 + 1 | 0;
              if (_next_char_300 >= 48 && _next_char_300 <= 57) {
                continue;
              } else {
                _labelled_block_result = undefined;
                break _L;
              }
            } else {
              _labelled_block_result = undefined;
              break _L;
            }
          }
        }
        _accept_state_268 = 5;
        _match_end_269 = _cursor_263;
        if (_cursor_263 < _input_end_265) {
          if (_scanner_data_266.str.charCodeAt(_cursor_263) === 117) {
            _cursor_263 = _cursor_263 + 1 | 0;
            _accept_state_268 = 5;
            _match_end_269 = _cursor_263;
            if (_cursor_263 < _input_end_265) {
              if (_scanner_data_266.str.charCodeAt(_cursor_263) === 108) {
                _cursor_263 = _cursor_263 + 1 | 0;
                _accept_state_268 = 5;
                _match_end_269 = _cursor_263;
                if (_cursor_263 < _input_end_265) {
                  if (_scanner_data_266.str.charCodeAt(_cursor_263) === 108) {
                    _cursor_263 = _cursor_263 + 1 | 0;
                    _accept_state_268 = 8;
                    _match_end_269 = _cursor_263;
                    _labelled_block_result = undefined;
                    break _L;
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              } else {
                _labelled_block_result = undefined;
                break _L;
              }
            } else {
              _labelled_block_result = undefined;
              break _L;
            }
          } else {
            _labelled_block_result = undefined;
            break _L;
          }
        } else {
          _labelled_block_result = undefined;
          break _L;
        }
      }
      _accept_state_268 = 9;
      _match_end_269 = _cursor_263;
      _labelled_block_result = undefined;
      break _L;
    }
    _accept_state_268 = 5;
    _match_end_269 = _cursor_263;
    if (_cursor_263 < _input_end_265) {
      if (_scanner_data_266.str.charCodeAt(_cursor_263) === 97) {
        _cursor_263 = _cursor_263 + 1 | 0;
        _accept_state_268 = 5;
        _match_end_269 = _cursor_263;
        if (_cursor_263 < _input_end_265) {
          if (_scanner_data_266.str.charCodeAt(_cursor_263) === 108) {
            _cursor_263 = _cursor_263 + 1 | 0;
            _accept_state_268 = 5;
            _match_end_269 = _cursor_263;
            if (_cursor_263 < _input_end_265) {
              if (_scanner_data_266.str.charCodeAt(_cursor_263) === 115) {
                _cursor_263 = _cursor_263 + 1 | 0;
                _accept_state_268 = 5;
                _match_end_269 = _cursor_263;
                if (_cursor_263 < _input_end_265) {
                  if (_scanner_data_266.str.charCodeAt(_cursor_263) === 101) {
                    _cursor_263 = _cursor_263 + 1 | 0;
                    _accept_state_268 = 10;
                    _match_end_269 = _cursor_263;
                    _labelled_block_result = undefined;
                    break _L;
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              } else {
                _labelled_block_result = undefined;
                break _L;
              }
            } else {
              _labelled_block_result = undefined;
              break _L;
            }
          } else {
            _labelled_block_result = undefined;
            break _L;
          }
        } else {
          _labelled_block_result = undefined;
          break _L;
        }
      } else {
        _labelled_block_result = undefined;
        break _L;
      }
    } else {
      _labelled_block_result = undefined;
      break _L;
    }
  }
  const _bind = _accept_state_268;
  switch (_bind) {
    case 9: {
      const _p = _match_end_269 - _scanner_data_start_267 | 0;
      ctx.offset = _p;
      return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok(undefined);
    }
    case 3: {
      const _p$2 = _match_end_269 - _scanner_data_start_267 | 0;
      ctx.offset = _p$2;
      const _bind$2 = _M0MPC14json12ParseContext11lex__string(ctx);
      let _p$3;
      if (_bind$2.$tag === 1) {
        const _ok = _bind$2;
        _p$3 = _ok._0;
      } else {
        return _bind$2;
      }
      return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok(new _M0DTPC14json4Json6String(_p$3));
    }
    case 2: {
      const num_start = _match_tag_saver_0_270;
      const num_end = _match_end_269;
      const _p$4 = _match_end_269 - _scanner_data_start_267 | 0;
      ctx.offset = _p$4;
      const num_end$2 = ctx.offset;
      const _bind$3 = _M0MPC14json12ParseContext16lex__number__end(ctx, num_end$2 - (num_end - num_start | 0) | 0, num_end$2);
      const _n = _bind$3.value;
      const _repr = _bind$3.repr;
      const repr = _M0MPC16option6Option3mapGRPC16string10StringViewsE(_repr, (repr$2) => _M0MPC16string10StringView9to__owned(repr$2));
      return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok(new _M0DTPC14json4Json6Number(_n, repr));
    }
    case 8: {
      const _p$5 = _match_end_269 - _scanner_data_start_267 | 0;
      ctx.offset = _p$5;
      return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok(_M0FPC14json4null);
    }
    case 6: {
      const _p$6 = _match_end_269 - _scanner_data_start_267 | 0;
      ctx.offset = _p$6;
      return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok(_M0DTPC14json4Json4True__);
    }
    case 10: {
      const _p$7 = _match_end_269 - _scanner_data_start_267 | 0;
      ctx.offset = _p$7;
      return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok(_M0DTPC14json4Json5False__);
    }
    case 1: {
      const _p$8 = _match_end_269 - _scanner_data_start_267 | 0;
      ctx.offset = _p$8;
      return _M0MPC14json12ParseContext16unexpected__charGORPC14json4JsonE(ctx);
    }
    case 4: {
      const _p$9 = _match_end_269 - _scanner_data_start_267 | 0;
      ctx.offset = _p$9;
      return _M0MPC14json12ParseContext16unexpected__charGORPC14json4JsonE(ctx);
    }
    case 7: {
      const _p$10 = _match_end_269 - _scanner_data_start_267 | 0;
      ctx.offset = _p$10;
      return _M0MPC14json12ParseContext16unexpected__charGORPC14json4JsonE(ctx);
    }
    case 5: {
      const _p$11 = _match_end_269 - _scanner_data_start_267 | 0;
      ctx.offset = _p$11;
      return _M0MPC14json12ParseContext16unexpected__charGORPC14json4JsonE(ctx);
    }
    case 0: {
      return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok($panic("lexscan: cursor is inside a surrogate pair"));
    }
    default: {
      const _p$12 = _start_264 - _scanner_data_start_267 | 0;
      ctx.offset = _p$12;
      return _M0MPC14json12ParseContext17unexpected__tokenGORPC14json4JsonE(ctx);
    }
  }
}
function _M0MPC14json12ParseContext12make_2einner(input, reject_duplicate_keys, preserve_number_repr) {
  return new _M0TPC14json12ParseContext(0, input, input.end - input.start | 0, reject_duplicate_keys, preserve_number_repr);
}
function _M0MPC14json12ParseContext26lex__empty__container__end(ctx, close) {
  _M0MPC14json12ParseContext21lex__skip__whitespace(ctx);
  let _tmp;
  if (ctx.offset < ctx.end_offset) {
    const _bind = ctx.input;
    _tmp = _bind.str.charCodeAt(_bind.start + ctx.offset | 0) === close;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    ctx.offset = ctx.offset + 1 | 0;
    return true;
  } else {
    return false;
  }
}
function _M0MPC14json12ParseContext19lex__property__name(ctx, map) {
  const _scanner_data_626 = ctx.input;
  const _scanner_data_start_627 = _scanner_data_626.start;
  const _scan_cursor_637 = ctx.offset;
  if (_scan_cursor_637 >>> 0 > (_scanner_data_626.end - _scanner_data_626.start | 0) >>> 0) {
    $panic("lexscan: cursor is out of range");
  }
  let _cursor_623 = _scanner_data_start_627 + _scan_cursor_637 | 0;
  const _input_end_625 = _scanner_data_start_627 + (_scanner_data_626.end - _scanner_data_626.start | 0) | 0;
  const _start_624 = _cursor_623;
  let _accept_state_628 = -1;
  let _match_end_629 = -1;
  let _labelled_block_result;
  _L: {
    let _labelled_block_result$2;
    _L$2: {
      if (_cursor_623 < _input_end_625) {
        let _labelled_block_result$3;
        _L$3: {
          const _next_char_635 = _scanner_data_626.str.charCodeAt(_cursor_623);
          _cursor_623 = _cursor_623 + 1 | 0;
          if (_next_char_635 < 32) {
            if (_next_char_635 < 11) {
              if (_next_char_635 < 9) {
                _labelled_block_result = undefined;
                break _L;
              } else {
                _labelled_block_result$3 = undefined;
                break _L$3;
              }
            } else {
              if (_next_char_635 > 12) {
                if (_next_char_635 < 14) {
                  _labelled_block_result$3 = undefined;
                  break _L$3;
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              } else {
                _labelled_block_result = undefined;
                break _L;
              }
            }
          } else {
            if (_next_char_635 > 32) {
              if (_next_char_635 < 35) {
                if (_next_char_635 < 34) {
                  _labelled_block_result = undefined;
                  break _L;
                } else {
                  _labelled_block_result$2 = undefined;
                  break _L$2;
                }
              } else {
                if (_next_char_635 > 56319) {
                  if (_next_char_635 < 57344) {
                    _accept_state_628 = 0;
                    _match_end_629 = _cursor_623;
                    _labelled_block_result = undefined;
                    break _L;
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              }
            } else {
              _labelled_block_result$3 = undefined;
              break _L$3;
            }
          }
        }
        while (true) {
          if (_cursor_623 < _input_end_625) {
            let _labelled_block_result$4;
            _L$4: {
              const _next_char_633 = _scanner_data_626.str.charCodeAt(_cursor_623);
              _cursor_623 = _cursor_623 + 1 | 0;
              if (_next_char_633 < 14) {
                if (_next_char_633 < 11) {
                  if (_next_char_633 < 9) {
                    _labelled_block_result = undefined;
                    break _L;
                  } else {
                    _labelled_block_result$4 = undefined;
                    break _L$4;
                  }
                } else {
                  if (_next_char_633 > 12) {
                    _labelled_block_result$4 = undefined;
                    break _L$4;
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                }
              } else {
                if (_next_char_633 > 31) {
                  if (_next_char_633 < 34) {
                    if (_next_char_633 < 33) {
                      _labelled_block_result$4 = undefined;
                      break _L$4;
                    } else {
                      _labelled_block_result = undefined;
                      break _L;
                    }
                  } else {
                    if (_next_char_633 > 34) {
                      _labelled_block_result = undefined;
                      break _L;
                    } else {
                      _labelled_block_result$2 = undefined;
                      break _L$2;
                    }
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              }
            }
            continue;
          } else {
            _labelled_block_result = undefined;
            break _L;
          }
        }
      } else {
        _labelled_block_result = undefined;
        break _L;
      }
    }
    _accept_state_628 = 1;
    _match_end_629 = _cursor_623;
    _labelled_block_result = undefined;
    break _L;
  }
  const _bind = _accept_state_628;
  switch (_bind) {
    case 1: {
      const _p = _match_end_629 - _scanner_data_start_627 | 0;
      ctx.offset = _p;
      break;
    }
    case 0: {
      $panic("lexscan: cursor is inside a surrogate pair");
      break;
    }
    default: {
      const _p$2 = _start_624 - _scanner_data_start_627 | 0;
      ctx.offset = _p$2;
      const _bind$2 = _M0MPC14json12ParseContext17unexpected__tokenGuE(ctx);
      if (_bind$2.$tag === 1) {
        const _ok = _bind$2;
        _ok._0;
      } else {
        return _bind$2;
      }
    }
  }
  const offset = ctx.offset - 1 | 0;
  const _bind$3 = _M0MPC14json12ParseContext11lex__string(ctx);
  let name;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    name = _ok._0;
  } else {
    return _bind$3;
  }
  if (ctx.reject_duplicate_keys && _M0MPB3Map8containsGsRPC14json4JsonE(map, name)) {
    return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err(new _M0DTPC15error5Error53moonbitlang_2fcore_2fjson_2eParseError_2eDuplicateKey(_M0FPC14json20offset__to__position(ctx.input, offset), name));
  }
  const _scanner_data_660 = ctx.input;
  const _scanner_data_start_661 = _scanner_data_660.start;
  const _scan_cursor_671 = ctx.offset;
  if (_scan_cursor_671 >>> 0 > (_scanner_data_660.end - _scanner_data_660.start | 0) >>> 0) {
    $panic("lexscan: cursor is out of range");
  }
  let _cursor_657 = _scanner_data_start_661 + _scan_cursor_671 | 0;
  const _input_end_659 = _scanner_data_start_661 + (_scanner_data_660.end - _scanner_data_660.start | 0) | 0;
  const _start_658 = _cursor_657;
  let _accept_state_662 = -1;
  let _match_end_663 = -1;
  let _labelled_block_result$2;
  _L$2: {
    let _labelled_block_result$3;
    _L$3: {
      if (_cursor_657 < _input_end_659) {
        let _labelled_block_result$4;
        _L$4: {
          const _next_char_669 = _scanner_data_660.str.charCodeAt(_cursor_657);
          _cursor_657 = _cursor_657 + 1 | 0;
          if (_next_char_669 < 32) {
            if (_next_char_669 < 11) {
              if (_next_char_669 < 9) {
                _labelled_block_result$2 = undefined;
                break _L$2;
              } else {
                _labelled_block_result$4 = undefined;
                break _L$4;
              }
            } else {
              if (_next_char_669 > 12) {
                if (_next_char_669 < 14) {
                  _labelled_block_result$4 = undefined;
                  break _L$4;
                } else {
                  _labelled_block_result$2 = undefined;
                  break _L$2;
                }
              } else {
                _labelled_block_result$2 = undefined;
                break _L$2;
              }
            }
          } else {
            if (_next_char_669 > 32) {
              if (_next_char_669 < 59) {
                if (_next_char_669 < 58) {
                  _labelled_block_result$2 = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$3 = undefined;
                  break _L$3;
                }
              } else {
                if (_next_char_669 > 56319) {
                  if (_next_char_669 < 57344) {
                    _accept_state_662 = 0;
                    _match_end_663 = _cursor_657;
                    _labelled_block_result$2 = undefined;
                    break _L$2;
                  } else {
                    _labelled_block_result$2 = undefined;
                    break _L$2;
                  }
                } else {
                  _labelled_block_result$2 = undefined;
                  break _L$2;
                }
              }
            } else {
              _labelled_block_result$4 = undefined;
              break _L$4;
            }
          }
        }
        while (true) {
          if (_cursor_657 < _input_end_659) {
            let _labelled_block_result$5;
            _L$5: {
              const _next_char_667 = _scanner_data_660.str.charCodeAt(_cursor_657);
              _cursor_657 = _cursor_657 + 1 | 0;
              if (_next_char_667 < 14) {
                if (_next_char_667 < 11) {
                  if (_next_char_667 < 9) {
                    _labelled_block_result$2 = undefined;
                    break _L$2;
                  } else {
                    _labelled_block_result$5 = undefined;
                    break _L$5;
                  }
                } else {
                  if (_next_char_667 > 12) {
                    _labelled_block_result$5 = undefined;
                    break _L$5;
                  } else {
                    _labelled_block_result$2 = undefined;
                    break _L$2;
                  }
                }
              } else {
                if (_next_char_667 > 31) {
                  if (_next_char_667 < 58) {
                    if (_next_char_667 < 33) {
                      _labelled_block_result$5 = undefined;
                      break _L$5;
                    } else {
                      _labelled_block_result$2 = undefined;
                      break _L$2;
                    }
                  } else {
                    if (_next_char_667 > 58) {
                      _labelled_block_result$2 = undefined;
                      break _L$2;
                    } else {
                      _labelled_block_result$3 = undefined;
                      break _L$3;
                    }
                  }
                } else {
                  _labelled_block_result$2 = undefined;
                  break _L$2;
                }
              }
            }
            continue;
          } else {
            _labelled_block_result$2 = undefined;
            break _L$2;
          }
        }
      } else {
        _labelled_block_result$2 = undefined;
        break _L$2;
      }
    }
    _accept_state_662 = 1;
    _match_end_663 = _cursor_657;
    _labelled_block_result$2 = undefined;
    break _L$2;
  }
  const _bind$4 = _accept_state_662;
  switch (_bind$4) {
    case 1: {
      const _p$3 = _match_end_663 - _scanner_data_start_661 | 0;
      ctx.offset = _p$3;
      return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok(name);
    }
    case 0: {
      return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok($panic("lexscan: cursor is inside a surrogate pair"));
    }
    default: {
      const _p$4 = _start_658 - _scanner_data_start_661 | 0;
      ctx.offset = _p$4;
      return _M0MPC14json12ParseContext17unexpected__tokenGsE(ctx);
    }
  }
}
function _M0MPC14json12ParseContext18stack__safe__parse(ctx, stack) {
  let _tmp;
  let _tmp$2 = stack;
  _L: while (true) {
    const stack$2 = _tmp$2;
    const _bind = _M0MPC14json12ParseContext10lex__value(ctx);
    let _bind$2;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _bind$2 = _ok._0;
    } else {
      return _bind;
    }
    let value;
    if (_bind$2 === undefined) {
      const _bind$3 = ctx.input;
      if (_bind$3.str.charCodeAt(_bind$3.start + (ctx.offset - 1 | 0) | 0) === 123) {
        const _bind$4 = [];
        const map = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$4, 0, 0), undefined);
        if (_M0MPC14json12ParseContext26lex__empty__container__end(ctx, 125)) {
          value = new _M0DTPC14json4Json6Object(map);
        } else {
          const _bind$5 = _M0MPC14json12ParseContext19lex__property__name(ctx, map);
          let last_key;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            last_key = _ok._0;
          } else {
            return _bind$5;
          }
          _tmp$2 = new _M0DTPC14json11ParserStack12InsideObject(map, last_key, stack$2);
          continue;
        }
      } else {
        const vec = new _M0TPB5ArrayGRPC14json4JsonE([], 0);
        if (_M0MPC14json12ParseContext26lex__empty__container__end(ctx, 93)) {
          value = new _M0DTPC14json4Json5Array(vec);
        } else {
          _tmp$2 = new _M0DTPC14json11ParserStack11InsideArray(vec, stack$2);
          continue;
        }
      }
    } else {
      const _Some = _bind$2;
      value = _Some;
    }
    let _tmp$3 = value;
    let _tmp$4 = stack$2;
    _L$2: while (true) {
      const value$2 = _tmp$3;
      const stack$3 = _tmp$4;
      switch (stack$3.$tag) {
        case 0: {
          _tmp = value$2;
          break _L;
        }
        case 1: {
          const _InsideArray = stack$3;
          const _vec = _InsideArray._0;
          const _next = _InsideArray._1;
          _M0MPC15array5Array4pushGUisEE(_vec, value$2);
          const _scanner_data_510 = ctx.input;
          const _scanner_data_start_511 = _scanner_data_510.start;
          const _scan_cursor_522 = ctx.offset;
          if (_scan_cursor_522 >>> 0 > (_scanner_data_510.end - _scanner_data_510.start | 0) >>> 0) {
            $panic("lexscan: cursor is out of range");
          }
          let _cursor_507 = _scanner_data_start_511 + _scan_cursor_522 | 0;
          const _input_end_509 = _scanner_data_start_511 + (_scanner_data_510.end - _scanner_data_510.start | 0) | 0;
          const _start_508 = _cursor_507;
          let _accept_state_512 = -1;
          let _match_end_513 = -1;
          let _labelled_block_result;
          _L$3: {
            let _labelled_block_result$2;
            _L$4: {
              let _labelled_block_result$3;
              _L$5: {
                if (_cursor_507 < _input_end_509) {
                  let _labelled_block_result$4;
                  _L$6: {
                    const _next_char_520 = _scanner_data_510.str.charCodeAt(_cursor_507);
                    _cursor_507 = _cursor_507 + 1 | 0;
                    if (_next_char_520 < 33) {
                      if (_next_char_520 < 13) {
                        if (_next_char_520 >= 9 && _next_char_520 <= 10) {
                          _labelled_block_result$4 = undefined;
                          break _L$6;
                        } else {
                          _labelled_block_result = undefined;
                          break _L$3;
                        }
                      } else {
                        if (_next_char_520 > 13) {
                          if (_next_char_520 < 32) {
                            _labelled_block_result = undefined;
                            break _L$3;
                          } else {
                            _labelled_block_result$4 = undefined;
                            break _L$6;
                          }
                        } else {
                          _labelled_block_result$4 = undefined;
                          break _L$6;
                        }
                      }
                    } else {
                      if (_next_char_520 > 43) {
                        if (_next_char_520 < 94) {
                          if (_next_char_520 < 45) {
                            _labelled_block_result$2 = undefined;
                            break _L$4;
                          } else {
                            if (_next_char_520 > 92) {
                              _labelled_block_result$3 = undefined;
                              break _L$5;
                            } else {
                              _labelled_block_result = undefined;
                              break _L$3;
                            }
                          }
                        } else {
                          if (_next_char_520 > 56319) {
                            if (_next_char_520 < 57344) {
                              _accept_state_512 = 0;
                              _match_end_513 = _cursor_507;
                              _labelled_block_result = undefined;
                              break _L$3;
                            } else {
                              _labelled_block_result = undefined;
                              break _L$3;
                            }
                          } else {
                            _labelled_block_result = undefined;
                            break _L$3;
                          }
                        }
                      } else {
                        _labelled_block_result = undefined;
                        break _L$3;
                      }
                    }
                  }
                  while (true) {
                    if (_cursor_507 < _input_end_509) {
                      let _labelled_block_result$5;
                      _L$7: {
                        const _next_char_518 = _scanner_data_510.str.charCodeAt(_cursor_507);
                        _cursor_507 = _cursor_507 + 1 | 0;
                        if (_next_char_518 < 32) {
                          if (_next_char_518 < 11) {
                            if (_next_char_518 < 9) {
                              _labelled_block_result = undefined;
                              break _L$3;
                            } else {
                              _labelled_block_result$5 = undefined;
                              break _L$7;
                            }
                          } else {
                            if (_next_char_518 > 12) {
                              if (_next_char_518 < 14) {
                                _labelled_block_result$5 = undefined;
                                break _L$7;
                              } else {
                                _labelled_block_result = undefined;
                                break _L$3;
                              }
                            } else {
                              _labelled_block_result = undefined;
                              break _L$3;
                            }
                          }
                        } else {
                          if (_next_char_518 > 32) {
                            if (_next_char_518 < 45) {
                              if (_next_char_518 < 44) {
                                _labelled_block_result = undefined;
                                break _L$3;
                              } else {
                                _labelled_block_result$2 = undefined;
                                break _L$4;
                              }
                            } else {
                              if (_next_char_518 > 92) {
                                if (_next_char_518 < 94) {
                                  _labelled_block_result$3 = undefined;
                                  break _L$5;
                                } else {
                                  _labelled_block_result = undefined;
                                  break _L$3;
                                }
                              } else {
                                _labelled_block_result = undefined;
                                break _L$3;
                              }
                            }
                          } else {
                            _labelled_block_result$5 = undefined;
                            break _L$7;
                          }
                        }
                      }
                      continue;
                    } else {
                      _labelled_block_result = undefined;
                      break _L$3;
                    }
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$3;
                }
              }
              _accept_state_512 = 1;
              _match_end_513 = _cursor_507;
              _labelled_block_result = undefined;
              break _L$3;
            }
            _accept_state_512 = 2;
            _match_end_513 = _cursor_507;
            _labelled_block_result = undefined;
            break _L$3;
          }
          const _bind$3 = _accept_state_512;
          switch (_bind$3) {
            case 2: {
              const _p = _match_end_513 - _scanner_data_start_511 | 0;
              ctx.offset = _p;
              _tmp$2 = stack$3;
              continue _L;
            }
            case 1: {
              const _p$2 = _match_end_513 - _scanner_data_start_511 | 0;
              ctx.offset = _p$2;
              _tmp$3 = new _M0DTPC14json4Json5Array(_vec);
              _tmp$4 = _next;
              continue _L$2;
            }
            case 0: {
              $panic("lexscan: cursor is inside a surrogate pair");
              break;
            }
            default: {
              const _p$3 = _start_508 - _scanner_data_start_511 | 0;
              ctx.offset = _p$3;
              const _bind$4 = _M0MPC14json12ParseContext17unexpected__tokenGuE(ctx);
              if (_bind$4.$tag === 1) {
                const _ok = _bind$4;
                _ok._0;
              } else {
                return _bind$4;
              }
            }
          }
          break;
        }
        default: {
          const _InsideObject = stack$3;
          const _map = _InsideObject._0;
          const _last_key = _InsideObject._1;
          const _next$2 = _InsideObject._2;
          _M0MPB3Map3setGsRPC14json4JsonE(_map, _last_key, value$2);
          const _scanner_data_548 = ctx.input;
          const _scanner_data_start_549 = _scanner_data_548.start;
          const _scan_cursor_560 = ctx.offset;
          if (_scan_cursor_560 >>> 0 > (_scanner_data_548.end - _scanner_data_548.start | 0) >>> 0) {
            $panic("lexscan: cursor is out of range");
          }
          let _cursor_545 = _scanner_data_start_549 + _scan_cursor_560 | 0;
          const _input_end_547 = _scanner_data_start_549 + (_scanner_data_548.end - _scanner_data_548.start | 0) | 0;
          const _start_546 = _cursor_545;
          let _accept_state_550 = -1;
          let _match_end_551 = -1;
          let _labelled_block_result$2;
          _L$4: {
            let _labelled_block_result$3;
            _L$5: {
              let _labelled_block_result$4;
              _L$6: {
                if (_cursor_545 < _input_end_547) {
                  let _labelled_block_result$5;
                  _L$7: {
                    const _next_char_558 = _scanner_data_548.str.charCodeAt(_cursor_545);
                    _cursor_545 = _cursor_545 + 1 | 0;
                    if (_next_char_558 < 33) {
                      if (_next_char_558 < 13) {
                        if (_next_char_558 >= 9 && _next_char_558 <= 10) {
                          _labelled_block_result$5 = undefined;
                          break _L$7;
                        } else {
                          _labelled_block_result$2 = undefined;
                          break _L$4;
                        }
                      } else {
                        if (_next_char_558 > 13) {
                          if (_next_char_558 < 32) {
                            _labelled_block_result$2 = undefined;
                            break _L$4;
                          } else {
                            _labelled_block_result$5 = undefined;
                            break _L$7;
                          }
                        } else {
                          _labelled_block_result$5 = undefined;
                          break _L$7;
                        }
                      }
                    } else {
                      if (_next_char_558 > 43) {
                        if (_next_char_558 < 126) {
                          if (_next_char_558 < 45) {
                            _labelled_block_result$3 = undefined;
                            break _L$5;
                          } else {
                            if (_next_char_558 > 124) {
                              _labelled_block_result$4 = undefined;
                              break _L$6;
                            } else {
                              _labelled_block_result$2 = undefined;
                              break _L$4;
                            }
                          }
                        } else {
                          if (_next_char_558 > 56319) {
                            if (_next_char_558 < 57344) {
                              _accept_state_550 = 0;
                              _match_end_551 = _cursor_545;
                              _labelled_block_result$2 = undefined;
                              break _L$4;
                            } else {
                              _labelled_block_result$2 = undefined;
                              break _L$4;
                            }
                          } else {
                            _labelled_block_result$2 = undefined;
                            break _L$4;
                          }
                        }
                      } else {
                        _labelled_block_result$2 = undefined;
                        break _L$4;
                      }
                    }
                  }
                  while (true) {
                    if (_cursor_545 < _input_end_547) {
                      let _labelled_block_result$6;
                      _L$8: {
                        const _next_char_556 = _scanner_data_548.str.charCodeAt(_cursor_545);
                        _cursor_545 = _cursor_545 + 1 | 0;
                        if (_next_char_556 < 32) {
                          if (_next_char_556 < 11) {
                            if (_next_char_556 < 9) {
                              _labelled_block_result$2 = undefined;
                              break _L$4;
                            } else {
                              _labelled_block_result$6 = undefined;
                              break _L$8;
                            }
                          } else {
                            if (_next_char_556 > 12) {
                              if (_next_char_556 < 14) {
                                _labelled_block_result$6 = undefined;
                                break _L$8;
                              } else {
                                _labelled_block_result$2 = undefined;
                                break _L$4;
                              }
                            } else {
                              _labelled_block_result$2 = undefined;
                              break _L$4;
                            }
                          }
                        } else {
                          if (_next_char_556 > 32) {
                            if (_next_char_556 < 45) {
                              if (_next_char_556 < 44) {
                                _labelled_block_result$2 = undefined;
                                break _L$4;
                              } else {
                                _labelled_block_result$3 = undefined;
                                break _L$5;
                              }
                            } else {
                              if (_next_char_556 > 124) {
                                if (_next_char_556 < 126) {
                                  _labelled_block_result$4 = undefined;
                                  break _L$6;
                                } else {
                                  _labelled_block_result$2 = undefined;
                                  break _L$4;
                                }
                              } else {
                                _labelled_block_result$2 = undefined;
                                break _L$4;
                              }
                            }
                          } else {
                            _labelled_block_result$6 = undefined;
                            break _L$8;
                          }
                        }
                      }
                      continue;
                    } else {
                      _labelled_block_result$2 = undefined;
                      break _L$4;
                    }
                  }
                } else {
                  _labelled_block_result$2 = undefined;
                  break _L$4;
                }
              }
              _accept_state_550 = 1;
              _match_end_551 = _cursor_545;
              _labelled_block_result$2 = undefined;
              break _L$4;
            }
            _accept_state_550 = 2;
            _match_end_551 = _cursor_545;
            _labelled_block_result$2 = undefined;
            break _L$4;
          }
          const _bind$5 = _accept_state_550;
          switch (_bind$5) {
            case 2: {
              const _p$4 = _match_end_551 - _scanner_data_start_549 | 0;
              ctx.offset = _p$4;
              const _bind$6 = _M0MPC14json12ParseContext19lex__property__name(ctx, _map);
              let _tmp$5;
              if (_bind$6.$tag === 1) {
                const _ok = _bind$6;
                _tmp$5 = _ok._0;
              } else {
                return _bind$6;
              }
              _InsideObject._1 = _tmp$5;
              _tmp$2 = stack$3;
              continue _L;
            }
            case 1: {
              const _p$5 = _match_end_551 - _scanner_data_start_549 | 0;
              ctx.offset = _p$5;
              _tmp$3 = new _M0DTPC14json4Json6Object(_map);
              _tmp$4 = _next$2;
              continue _L$2;
            }
            case 0: {
              $panic("lexscan: cursor is inside a surrogate pair");
              break;
            }
            default: {
              const _p$6 = _start_546 - _scanner_data_start_549 | 0;
              ctx.offset = _p$6;
              const _bind$7 = _M0MPC14json12ParseContext17unexpected__tokenGuE(ctx);
              if (_bind$7.$tag === 1) {
                const _ok = _bind$7;
                _ok._0;
              } else {
                return _bind$7;
              }
            }
          }
        }
      }
      continue;
    }
    continue;
  }
  return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(_tmp);
}
function _M0MPC14json12ParseContext16parse__container(ctx, remaining_available_depth) {
  const _bind = ctx.input;
  if (_bind.str.charCodeAt(_bind.start + (ctx.offset - 1 | 0) | 0) === 123) {
    return _M0MPC14json12ParseContext13parse__object(ctx, remaining_available_depth);
  } else {
    return _M0MPC14json12ParseContext12parse__array(ctx, remaining_available_depth);
  }
}
function _M0MPC14json12ParseContext12parse__array(ctx, remaining_available_depth) {
  const vec = new _M0TPB5ArrayGRPC14json4JsonE([], 0);
  if (_M0MPC14json12ParseContext26lex__empty__container__end(ctx, 93)) {
    return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(new _M0DTPC14json4Json5Array(vec));
  }
  if (remaining_available_depth <= 0) {
    const _bind = _M0MPC14json12ParseContext18stack__safe__parse(ctx, new _M0DTPC14json11ParserStack11InsideArray(vec, _M0DTPC14json11ParserStack9Outermost__));
    let _tmp;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _tmp = _ok._0;
    } else {
      return _bind;
    }
    return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(_tmp);
  }
  const child_remaining_available_depth = remaining_available_depth - 1 | 0;
  let _tmp;
  _L: while (true) {
    const _bind = _M0MPC14json12ParseContext10lex__value(ctx);
    let _bind$2;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _bind$2 = _ok._0;
    } else {
      return _bind;
    }
    let value;
    if (_bind$2 === undefined) {
      const _bind$3 = _M0MPC14json12ParseContext16parse__container(ctx, child_remaining_available_depth);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        value = _ok._0;
      } else {
        return _bind$3;
      }
    } else {
      const _Some = _bind$2;
      value = _Some;
    }
    _M0MPC15array5Array4pushGUisEE(vec, value);
    const _scanner_data_590 = ctx.input;
    const _scanner_data_start_591 = _scanner_data_590.start;
    const _scan_cursor_602 = ctx.offset;
    if (_scan_cursor_602 >>> 0 > (_scanner_data_590.end - _scanner_data_590.start | 0) >>> 0) {
      $panic("lexscan: cursor is out of range");
    }
    let _cursor_587 = _scanner_data_start_591 + _scan_cursor_602 | 0;
    const _input_end_589 = _scanner_data_start_591 + (_scanner_data_590.end - _scanner_data_590.start | 0) | 0;
    const _start_588 = _cursor_587;
    let _accept_state_592 = -1;
    let _match_end_593 = -1;
    let _labelled_block_result;
    _L$2: {
      let _labelled_block_result$2;
      _L$3: {
        let _labelled_block_result$3;
        _L$4: {
          if (_cursor_587 < _input_end_589) {
            let _labelled_block_result$4;
            _L$5: {
              const _next_char_600 = _scanner_data_590.str.charCodeAt(_cursor_587);
              _cursor_587 = _cursor_587 + 1 | 0;
              if (_next_char_600 < 33) {
                if (_next_char_600 < 13) {
                  if (_next_char_600 >= 9 && _next_char_600 <= 10) {
                    _labelled_block_result$4 = undefined;
                    break _L$5;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  if (_next_char_600 > 13) {
                    if (_next_char_600 < 32) {
                      _labelled_block_result = undefined;
                      break _L$2;
                    } else {
                      _labelled_block_result$4 = undefined;
                      break _L$5;
                    }
                  } else {
                    _labelled_block_result$4 = undefined;
                    break _L$5;
                  }
                }
              } else {
                if (_next_char_600 > 43) {
                  if (_next_char_600 < 94) {
                    if (_next_char_600 < 45) {
                      _labelled_block_result$2 = undefined;
                      break _L$3;
                    } else {
                      if (_next_char_600 > 92) {
                        _labelled_block_result$3 = undefined;
                        break _L$4;
                      } else {
                        _labelled_block_result = undefined;
                        break _L$2;
                      }
                    }
                  } else {
                    if (_next_char_600 > 56319) {
                      if (_next_char_600 < 57344) {
                        _accept_state_592 = 0;
                        _match_end_593 = _cursor_587;
                        _labelled_block_result = undefined;
                        break _L$2;
                      } else {
                        _labelled_block_result = undefined;
                        break _L$2;
                      }
                    } else {
                      _labelled_block_result = undefined;
                      break _L$2;
                    }
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            }
            while (true) {
              if (_cursor_587 < _input_end_589) {
                let _labelled_block_result$5;
                _L$6: {
                  const _next_char_598 = _scanner_data_590.str.charCodeAt(_cursor_587);
                  _cursor_587 = _cursor_587 + 1 | 0;
                  if (_next_char_598 < 32) {
                    if (_next_char_598 < 11) {
                      if (_next_char_598 < 9) {
                        _labelled_block_result = undefined;
                        break _L$2;
                      } else {
                        _labelled_block_result$5 = undefined;
                        break _L$6;
                      }
                    } else {
                      if (_next_char_598 > 12) {
                        if (_next_char_598 < 14) {
                          _labelled_block_result$5 = undefined;
                          break _L$6;
                        } else {
                          _labelled_block_result = undefined;
                          break _L$2;
                        }
                      } else {
                        _labelled_block_result = undefined;
                        break _L$2;
                      }
                    }
                  } else {
                    if (_next_char_598 > 32) {
                      if (_next_char_598 < 45) {
                        if (_next_char_598 < 44) {
                          _labelled_block_result = undefined;
                          break _L$2;
                        } else {
                          _labelled_block_result$2 = undefined;
                          break _L$3;
                        }
                      } else {
                        if (_next_char_598 > 92) {
                          if (_next_char_598 < 94) {
                            _labelled_block_result$3 = undefined;
                            break _L$4;
                          } else {
                            _labelled_block_result = undefined;
                            break _L$2;
                          }
                        } else {
                          _labelled_block_result = undefined;
                          break _L$2;
                        }
                      }
                    } else {
                      _labelled_block_result$5 = undefined;
                      break _L$6;
                    }
                  }
                }
                continue;
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            }
          } else {
            _labelled_block_result = undefined;
            break _L$2;
          }
        }
        _accept_state_592 = 1;
        _match_end_593 = _cursor_587;
        _labelled_block_result = undefined;
        break _L$2;
      }
      _accept_state_592 = 2;
      _match_end_593 = _cursor_587;
      _labelled_block_result = undefined;
      break _L$2;
    }
    const _bind$3 = _accept_state_592;
    switch (_bind$3) {
      case 2: {
        const _p = _match_end_593 - _scanner_data_start_591 | 0;
        ctx.offset = _p;
        continue _L;
      }
      case 1: {
        const _p$2 = _match_end_593 - _scanner_data_start_591 | 0;
        ctx.offset = _p$2;
        _tmp = new _M0DTPC14json4Json5Array(vec);
        break _L;
      }
      case 0: {
        $panic("lexscan: cursor is inside a surrogate pair");
        break;
      }
      default: {
        const _p$3 = _start_588 - _scanner_data_start_591 | 0;
        ctx.offset = _p$3;
        const _bind$4 = _M0MPC14json12ParseContext17unexpected__tokenGuE(ctx);
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
      }
    }
    continue;
  }
  return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(_tmp);
}
function _M0MPC14json12ParseContext13parse__object(ctx, remaining_available_depth) {
  const _bind = [];
  const map = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 0), undefined);
  if (_M0MPC14json12ParseContext26lex__empty__container__end(ctx, 125)) {
    return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(new _M0DTPC14json4Json6Object(map));
  }
  if (remaining_available_depth <= 0) {
    const _bind$2 = _M0MPC14json12ParseContext19lex__property__name(ctx, map);
    let name;
    if (_bind$2.$tag === 1) {
      const _ok = _bind$2;
      name = _ok._0;
    } else {
      return _bind$2;
    }
    const _bind$3 = _M0MPC14json12ParseContext18stack__safe__parse(ctx, new _M0DTPC14json11ParserStack12InsideObject(map, name, _M0DTPC14json11ParserStack9Outermost__));
    let _tmp;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp = _ok._0;
    } else {
      return _bind$3;
    }
    return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(_tmp);
  }
  const child_remaining_available_depth = remaining_available_depth - 1 | 0;
  let _tmp;
  _L: while (true) {
    const _bind$2 = _M0MPC14json12ParseContext19lex__property__name(ctx, map);
    let name;
    if (_bind$2.$tag === 1) {
      const _ok = _bind$2;
      name = _ok._0;
    } else {
      return _bind$2;
    }
    const _bind$3 = _M0MPC14json12ParseContext10lex__value(ctx);
    let _bind$4;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _bind$4 = _ok._0;
    } else {
      return _bind$3;
    }
    let _tmp$2;
    if (_bind$4 === undefined) {
      const _bind$5 = _M0MPC14json12ParseContext16parse__container(ctx, child_remaining_available_depth);
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$2 = _ok._0;
      } else {
        return _bind$5;
      }
    } else {
      const _Some = _bind$4;
      _tmp$2 = _Some;
    }
    _M0MPB3Map3setGsRPC14json4JsonE(map, name, _tmp$2);
    const _scanner_data_699 = ctx.input;
    const _scanner_data_start_700 = _scanner_data_699.start;
    const _scan_cursor_711 = ctx.offset;
    if (_scan_cursor_711 >>> 0 > (_scanner_data_699.end - _scanner_data_699.start | 0) >>> 0) {
      $panic("lexscan: cursor is out of range");
    }
    let _cursor_696 = _scanner_data_start_700 + _scan_cursor_711 | 0;
    const _input_end_698 = _scanner_data_start_700 + (_scanner_data_699.end - _scanner_data_699.start | 0) | 0;
    const _start_697 = _cursor_696;
    let _accept_state_701 = -1;
    let _match_end_702 = -1;
    let _labelled_block_result;
    _L$2: {
      let _labelled_block_result$2;
      _L$3: {
        let _labelled_block_result$3;
        _L$4: {
          if (_cursor_696 < _input_end_698) {
            let _labelled_block_result$4;
            _L$5: {
              const _next_char_709 = _scanner_data_699.str.charCodeAt(_cursor_696);
              _cursor_696 = _cursor_696 + 1 | 0;
              if (_next_char_709 < 33) {
                if (_next_char_709 < 13) {
                  if (_next_char_709 >= 9 && _next_char_709 <= 10) {
                    _labelled_block_result$4 = undefined;
                    break _L$5;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  if (_next_char_709 > 13) {
                    if (_next_char_709 < 32) {
                      _labelled_block_result = undefined;
                      break _L$2;
                    } else {
                      _labelled_block_result$4 = undefined;
                      break _L$5;
                    }
                  } else {
                    _labelled_block_result$4 = undefined;
                    break _L$5;
                  }
                }
              } else {
                if (_next_char_709 > 43) {
                  if (_next_char_709 < 126) {
                    if (_next_char_709 < 45) {
                      _labelled_block_result$2 = undefined;
                      break _L$3;
                    } else {
                      if (_next_char_709 > 124) {
                        _labelled_block_result$3 = undefined;
                        break _L$4;
                      } else {
                        _labelled_block_result = undefined;
                        break _L$2;
                      }
                    }
                  } else {
                    if (_next_char_709 > 56319) {
                      if (_next_char_709 < 57344) {
                        _accept_state_701 = 0;
                        _match_end_702 = _cursor_696;
                        _labelled_block_result = undefined;
                        break _L$2;
                      } else {
                        _labelled_block_result = undefined;
                        break _L$2;
                      }
                    } else {
                      _labelled_block_result = undefined;
                      break _L$2;
                    }
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            }
            while (true) {
              if (_cursor_696 < _input_end_698) {
                let _labelled_block_result$5;
                _L$6: {
                  const _next_char_707 = _scanner_data_699.str.charCodeAt(_cursor_696);
                  _cursor_696 = _cursor_696 + 1 | 0;
                  if (_next_char_707 < 32) {
                    if (_next_char_707 < 11) {
                      if (_next_char_707 < 9) {
                        _labelled_block_result = undefined;
                        break _L$2;
                      } else {
                        _labelled_block_result$5 = undefined;
                        break _L$6;
                      }
                    } else {
                      if (_next_char_707 > 12) {
                        if (_next_char_707 < 14) {
                          _labelled_block_result$5 = undefined;
                          break _L$6;
                        } else {
                          _labelled_block_result = undefined;
                          break _L$2;
                        }
                      } else {
                        _labelled_block_result = undefined;
                        break _L$2;
                      }
                    }
                  } else {
                    if (_next_char_707 > 32) {
                      if (_next_char_707 < 45) {
                        if (_next_char_707 < 44) {
                          _labelled_block_result = undefined;
                          break _L$2;
                        } else {
                          _labelled_block_result$2 = undefined;
                          break _L$3;
                        }
                      } else {
                        if (_next_char_707 > 124) {
                          if (_next_char_707 < 126) {
                            _labelled_block_result$3 = undefined;
                            break _L$4;
                          } else {
                            _labelled_block_result = undefined;
                            break _L$2;
                          }
                        } else {
                          _labelled_block_result = undefined;
                          break _L$2;
                        }
                      }
                    } else {
                      _labelled_block_result$5 = undefined;
                      break _L$6;
                    }
                  }
                }
                continue;
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            }
          } else {
            _labelled_block_result = undefined;
            break _L$2;
          }
        }
        _accept_state_701 = 1;
        _match_end_702 = _cursor_696;
        _labelled_block_result = undefined;
        break _L$2;
      }
      _accept_state_701 = 2;
      _match_end_702 = _cursor_696;
      _labelled_block_result = undefined;
      break _L$2;
    }
    const _bind$5 = _accept_state_701;
    switch (_bind$5) {
      case 2: {
        const _p = _match_end_702 - _scanner_data_start_700 | 0;
        ctx.offset = _p;
        continue _L;
      }
      case 1: {
        const _p$2 = _match_end_702 - _scanner_data_start_700 | 0;
        ctx.offset = _p$2;
        _tmp = new _M0DTPC14json4Json6Object(map);
        break _L;
      }
      case 0: {
        $panic("lexscan: cursor is inside a surrogate pair");
        break;
      }
      default: {
        const _p$3 = _start_697 - _scanner_data_start_700 | 0;
        ctx.offset = _p$3;
        const _bind$6 = _M0MPC14json12ParseContext17unexpected__tokenGuE(ctx);
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _ok._0;
        } else {
          return _bind$6;
        }
      }
    }
    continue;
  }
  return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(_tmp);
}
function _M0FPC14json13parse_2einner(input, max_nesting_depth, reject_duplicate_keys, preserve_number_repr) {
  const ctx = _M0MPC14json12ParseContext12make_2einner(input, reject_duplicate_keys, preserve_number_repr);
  const _bind = _M0MPC14json12ParseContext10lex__value(ctx);
  let _bind$2;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    _bind$2 = _ok._0;
  } else {
    return _bind;
  }
  let val;
  if (_bind$2 === undefined) {
    const _bind$3 = _M0MPC14json12ParseContext16parse__container(ctx, max_nesting_depth);
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      val = _ok._0;
    } else {
      return _bind$3;
    }
  } else {
    const _Some = _bind$2;
    val = _Some;
  }
  _M0MPC14json12ParseContext21lex__skip__whitespace(ctx);
  return ctx.offset >= ctx.end_offset ? new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(val) : _M0MPC14json12ParseContext21invalid__char_2einnerGsE(ctx, 0);
}
function _M0FPC14json21first__escape__scalar(str, escape_slash, start, end) {
  let _tmp = start;
  while (true) {
    const i = _tmp;
    if (i < end) {
      const _p = str.charCodeAt(i);
      if (_p === 34 || (_p === 92 || (_p < 32 || escape_slash && _p === 47))) {
        return i;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return end;
}
function _M0FPC14json13first__escape(str, escape_slash) {
  return _M0FPC14json21first__escape__scalar(str, escape_slash, 0, str.length);
}
function _M0FPC14json13write__escape(buf, code) {
  switch (code) {
    case 34: {
      const _p = "\\\"";
      buf.val = `${buf.val}${_p}`;
      return;
    }
    case 92: {
      const _p$2 = "\\\\";
      buf.val = `${buf.val}${_p$2}`;
      return;
    }
    case 47: {
      const _p$3 = "\\/";
      buf.val = `${buf.val}${_p$3}`;
      return;
    }
    case 10: {
      const _p$4 = "\\n";
      buf.val = `${buf.val}${_p$4}`;
      return;
    }
    case 13: {
      const _p$5 = "\\r";
      buf.val = `${buf.val}${_p$5}`;
      return;
    }
    case 8: {
      const _p$6 = "\\b";
      buf.val = `${buf.val}${_p$6}`;
      return;
    }
    case 9: {
      const _p$7 = "\\t";
      buf.val = `${buf.val}${_p$7}`;
      return;
    }
    case 12: {
      const _p$8 = "\\f";
      buf.val = `${buf.val}${_p$8}`;
      return;
    }
    default: {
      const _p$9 = "\\u00";
      buf.val = `${buf.val}${_p$9}`;
      _M0MPB13StringBuilder13write__objectGsE(buf, _M0MPC14byte4Byte7to__hex(code & 255));
      return;
    }
  }
}
function _M0FPC14json14write__escaped(buf, str, escape_slash) {
  const first = _M0FPC14json13first__escape(str, escape_slash);
  if (first === str.length) {
    buf.val = `${buf.val}${str}`;
    return undefined;
  }
  let run_start = 0;
  const _bind = str.length;
  let _tmp = first;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      const code = str.charCodeAt(i);
      if (code === 34 || (code === 92 || (code < 32 || escape_slash && code === 47))) {
        const _bind$2 = run_start;
        const _bind$3 = str.length;
        const _bind$4 = _M0MPC16string6String28unsafe__exact__start__offset(str, 0, _bind$3, _bind$2);
        const _bind$5 = _M0MPC16string6String26unsafe__exact__end__offset(str, 0, _bind$4, _bind$3, i);
        _M0IPB13StringBuilderPB6Logger11write__view(buf, new _M0TPC16string10StringView(str, _bind$4, _bind$5));
        _M0FPC14json13write__escape(buf, code);
        run_start = i + 1 | 0;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$2 = run_start;
  const _bind$3 = str.length;
  const _bind$4 = _M0MPC16string6String28unsafe__exact__start__offset(str, 0, _bind$3, _bind$2);
  _M0IPB13StringBuilderPB6Logger11write__view(buf, new _M0TPC16string10StringView(str, _bind$4, _bind$3));
}
function _M0FPC14json13write__indent(buf, cache, level, indent) {
  while (true) {
    if (cache.len <= level) {
      if (cache.len >= 1) {
        const _bind = cache.len - 1 | 0;
        const _last = cache.buf[_bind];
        _M0MPC15array5Array4pushGUisEE(cache, `${_last}${_M0MPC16string6String6repeat(" ", indent)}`);
      } else {
        _M0MPC15array5Array4pushGUisEE(cache, "\n");
      }
      continue;
    } else {
      break;
    }
  }
  if (level < 0 || level >= cache.len) {
    $panic();
  }
  const _p = cache.buf[level];
  buf.val = `${buf.val}${_p}`;
}
function _M0MPC14json4Json17stringify_2einner(self, escape_slash, indent, replacer) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(0);
  const indent_cache = new _M0TPB5ArrayGsE([], 0);
  const stack = new _M0TPB5ArrayGRPC14json10WriteFrameE([], 0);
  let depth = 0;
  let _tmp = self;
  _L: while (true) {
    const x = _tmp;
    if (x === undefined) {
      if (stack.len === 0) {
        break;
      } else {
        const _bind = stack.len - 1 | 0;
        const _x = stack.buf[_bind];
        if (_x.$tag === 0) {
          const _Array = _x;
          const _arr = _Array._0;
          const _i = _Array._1;
          if (_i < _arr.len) {
            if (_i < 0 || _i >= _arr.len) {
              $panic();
            }
            const element = _arr.buf[_i];
            _Array._1 = _i + 1 | 0;
            if (_i > 0) {
              _M0IPB13StringBuilderPB6Logger11write__char(buf, 44);
              if (indent > 0) {
                _M0FPC14json13write__indent(buf, indent_cache, depth, indent);
              }
            }
            _tmp = element;
            continue;
          } else {
            depth = depth - 1 | 0;
            _M0MPC15array5Array3popGRPC14json10WriteFrameE(stack);
            if (indent > 0) {
              _M0FPC14json13write__indent(buf, indent_cache, depth, indent);
            }
            _M0IPB13StringBuilderPB6Logger11write__char(buf, 93);
            _tmp = undefined;
            continue;
          }
        } else {
          const _Object = _x;
          const _iterator = _Object._0;
          const _first = _Object._1;
          const _bind$2 = _M0MPB4Iter4nextGUsRPC14json4JsonEE(_iterator);
          if (_bind$2 === undefined) {
            depth = depth - 1 | 0;
            _M0MPC15array5Array3popGRPC14json10WriteFrameE(stack);
            if (indent > 0 && !_first) {
              _M0FPC14json13write__indent(buf, indent_cache, depth, indent);
            }
            _M0IPB13StringBuilderPB6Logger11write__char(buf, 125);
            _tmp = undefined;
            continue;
          } else {
            const _Some = _bind$2;
            const _x$2 = _Some;
            const _k = _x$2._0;
            const _v = _x$2._1;
            let v2 = _v;
            if (replacer === undefined) {
            } else {
              const _Some$2 = replacer;
              const _replacer = _Some$2;
              const _func = _replacer.f;
              const _bind$3 = _func(_k, _v);
              if (_bind$3 === undefined) {
                _tmp = undefined;
                continue;
              } else {
                const _Some$3 = _bind$3;
                const _v$2 = _Some$3;
                v2 = _v$2;
              }
            }
            if (!_first) {
              _M0IPB13StringBuilderPB6Logger11write__char(buf, 44);
            }
            if (indent > 0) {
              _M0FPC14json13write__indent(buf, indent_cache, depth, indent);
            }
            _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
            _M0FPC14json14write__escaped(buf, _k, escape_slash);
            const _p = "\":";
            buf.val = `${buf.val}${_p}`;
            if (indent > 0) {
              _M0IPB13StringBuilderPB6Logger11write__char(buf, 32);
            }
            _Object._1 = false;
            _tmp = v2;
            continue;
          }
        }
      }
    } else {
      const _Some = x;
      const _value = _Some;
      switch (_value.$tag) {
        case 6: {
          const _Object = _value;
          const _members = _Object._0;
          if (_members.size === 0) {
            const _p = "{}";
            buf.val = `${buf.val}${_p}`;
          } else {
            depth = depth + 1 | 0;
            _M0IPB13StringBuilderPB6Logger11write__char(buf, 123);
            _M0MPC15array5Array4pushGUisEE(stack, new _M0DTPC14json10WriteFrame6Object(_M0MPB3Map4iterGsRPC14json4JsonE(_members), true));
          }
          break;
        }
        case 5: {
          const _Array = _value;
          const _arr = _Array._0;
          if (_arr.len === 0) {
            const _p = "[]";
            buf.val = `${buf.val}${_p}`;
          } else {
            depth = depth + 1 | 0;
            _M0IPB13StringBuilderPB6Logger11write__char(buf, 91);
            if (indent > 0) {
              _M0FPC14json13write__indent(buf, indent_cache, depth, indent);
            }
            _M0MPC15array5Array4pushGUisEE(stack, new _M0DTPC14json10WriteFrame5Array(_arr, 0));
          }
          break;
        }
        case 4: {
          const _String = _value;
          const _s = _String._0;
          _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
          _M0FPC14json14write__escaped(buf, _s, escape_slash);
          _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
          break;
        }
        case 3: {
          const _Number = _value;
          const _n = _Number._0;
          const _repr = _Number._1;
          if (_repr === undefined) {
            if (!(_n >= _M0FPB18double__min__value && _n <= _M0FPB18double__max__value)) {
              _tmp = _M0MPC14json4Json4JsonGdE(_n);
              continue _L;
            } else {
              _M0MPB13StringBuilder13write__objectGdE(buf, _n);
            }
          } else {
            const _Some$2 = _repr;
            const _r = _Some$2;
            buf.val = `${buf.val}${_r}`;
          }
          break;
        }
        case 1: {
          const _p = "true";
          buf.val = `${buf.val}${_p}`;
          break;
        }
        case 2: {
          const _p$2 = "false";
          buf.val = `${buf.val}${_p$2}`;
          break;
        }
        default: {
          const _p$3 = "null";
          buf.val = `${buf.val}${_p$3}`;
        }
      }
      _tmp = undefined;
      continue;
    }
  }
  return buf.val;
}
function _M0FPC14json18from__json_2einnerGRPB5ArrayGUisEEE(json, path) {
  return _M0IPC15array5ArrayPC14json8FromJson10from__jsonGUisEE(json, path);
}
function _M0FPC14json10from__jsonGRPB5ArrayGUisEEE(json, path$46$opt) {
  let path;
  if (path$46$opt === undefined) {
    path = _M0DTPC14json13DecodeContext4Root__;
  } else {
    const _Some = path$46$opt;
    path = _Some;
  }
  return _M0FPC14json18from__json_2einnerGRPB5ArrayGUisEEE(json, path);
}
function _M0IPC13int3IntPC14json8FromJson10from__json(json, path) {
  _L: {
    if (json.$tag === 3) {
      const _Number = json;
      const _n = _Number._0;
      if (_n !== _M0FPC16double8infinity) {
        if (_n !== _M0FPC16double13neg__infinity) {
          if (_n === _M0MPC16double6Double5floor(_n)) {
            if (_n > 2147483647 || _n < -2147483648) {
              const _bind = _M0FPC14json13decode__errorGuE(path, "Int::from_json: overflow");
              if (_bind.$tag === 1) {
                const _ok = _bind;
                _ok._0;
              } else {
                return _bind;
              }
            }
            return new _M0DTPC16result6ResultGiRPC14json15JsonDecodeErrorE2Ok(_M0MPC16double6Double7to__int(_n));
          } else {
            return _M0FPC14json13decode__errorGiE(path, "Int::from_json: expected integer");
          }
        } else {
          break _L;
        }
      } else {
        break _L;
      }
    } else {
      break _L;
    }
  }
  return _M0FPC14json13decode__errorGiE(path, "Int::from_json: expected number");
}
function _M0IPC16string6StringPC14json8FromJson10from__json(json, path) {
  if (json.$tag === 4) {
    const _String = json;
    const _a = _String._0;
    return new _M0DTPC16result6ResultGsRPC14json15JsonDecodeErrorE2Ok(_a);
  } else {
    return _M0FPC14json13decode__errorGUisEE(path, "String::from_json: expected string");
  }
}
function _M0FPC14json16decode__elementsGUisEE(a, path) {
  const _bind = new _M0DTPC14json13DecodeContext5Index(path, 0);
  if (_bind.$tag === 2) {
    const _Index = _bind;
    const res = _M0MPC15array5Array13Array_2einnerGUisEE(a.len);
    const _bind$2 = a.len;
    const _bind$3 = a.buf;
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < _bind$2) {
        const x = _bind$3[i];
        _Index._1 = i;
        const _bind$4 = _M0IPC15tuple6Tuple2PC14json8FromJson10from__jsonGisE(x, _Index);
        let _tmp$2;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$2 = _ok._0;
        } else {
          return _bind$4;
        }
        _M0MPC15array5Array4pushGUisEE(res, _tmp$2);
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return new _M0DTPC16result6ResultGRPB5ArrayGUisEERPC14json15JsonDecodeErrorE2Ok(res);
  } else {
    return new _M0DTPC16result6ResultGRPB5ArrayGUisEERPC14json15JsonDecodeErrorE2Ok($panic());
  }
}
function _M0IPC15array5ArrayPC14json8FromJson10from__jsonGUisEE(json, path) {
  if (json.$tag === 5) {
    const _Array = json;
    const _a = _Array._0;
    return _M0FPC14json16decode__elementsGUisEE(_a, path);
  } else {
    return _M0FPC14json13decode__errorGUisEE(path, "Array::from_json: expected array");
  }
}
function _M0IPC16bigint6BigIntPB7Compare7compare(self, other) {
  return _M0MPC16bigint6BigInt11compare__js(self, other);
}
function _M0IPC16bigint6BigIntPB3Add3add(self, other) {
  return _M0MPC16bigint6BigInt12op__add__ffi(self, other);
}
function _M0IPC16bigint6BigIntPB3Mul3mul(self, other) {
  return _M0MPC16bigint6BigInt12op__mul__ffi(self, other);
}
function _M0IPC16bigint6BigIntPB3Div3div(self, other) {
  return _M0MPC16bigint6BigInt12op__div__ffi(self, other);
}
function _M0IPC16bigint6BigIntPB3Mod3mod(self, other) {
  return _M0MPC16bigint6BigInt12op__mod__ffi(self, other);
}
function _M0MPC16bigint6BigInt8div__rem(self, other) {
  return { _0: _M0IPC16bigint6BigIntPB3Div3div(self, other), _1: _M0IPC16bigint6BigIntPB3Mod3mod(self, other) };
}
function _M0IP25FZJJJ9cuesplice11ClockSyntaxPB2Eq5equal(_x_575, _x_576) {
  switch (_x_575) {
    case 0: {
      if (_x_576 === 0) {
        return true;
      } else {
        return false;
      }
    }
    case 1: {
      if (_x_576 === 1) {
        return true;
      } else {
        return false;
      }
    }
    default: {
      if (_x_576 === 2) {
        return true;
      } else {
        return false;
      }
    }
  }
}
function _M0IP25FZJJJ9cuesplice13CaptionFormatPB2Eq5equal(_x_547, _x_548) {
  if (_x_547 === 0) {
    if (_x_548 === 0) {
      return true;
    } else {
      return false;
    }
  } else {
    if (_x_548 === 1) {
      return true;
    } else {
      return false;
    }
  }
}
function _M0IP25FZJJJ9cuesplice5PiecePC14json6ToJson8to__json(_x_536) {
  const _bind = [];
  const $36$map = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 0), undefined);
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "cue", _M0IP25FZJJJ9cuesplice3CuePC14json6ToJson8to__json(_x_536.cue));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "source", _M0IPC13int3IntPC14json6ToJson8to__json(_x_536.source));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "clip", _M0IPC13int3IntPC14json6ToJson8to__json(_x_536.clip));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "flags", _M0IPC15array5ArrayPC14json6ToJson8to__jsonGRP25FZJJJ9cuesplice10ReviewFlagE(_x_536.flags));
  return new _M0DTPC14json4Json6Object($36$map);
}
function _M0IP25FZJJJ9cuesplice4PlanPC14json6ToJson8to__json(_x_512) {
  const _bind = [];
  const $36$map = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 0), undefined);
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "pieces", _M0IPC15array5ArrayPC14json6ToJson8to__jsonGRP25FZJJJ9cuesplice5PieceE(_x_512.pieces));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "boundaries", _M0IPC15array5ArrayPC14json6ToJson8to__jsonGiE(_x_512.boundaries));
  return new _M0DTPC14json4Json6Object($36$map);
}
function _M0IP25FZJJJ9cuesplice3CuePC14json6ToJson8to__json(_x_476) {
  const _bind = [];
  const $36$map = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 0), undefined);
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "start", _M0IPC13int3IntPC14json6ToJson8to__json(_x_476.start));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "end", _M0IPC13int3IntPC14json6ToJson8to__json(_x_476.end));
  const _p = _x_476.text;
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "text", new _M0DTPC14json4Json6String(_p));
  const _p$2 = _x_476.settings;
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "settings", new _M0DTPC14json4Json6String(_p$2));
  const _p$3 = _x_476.id;
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "id", new _M0DTPC14json4Json6String(_p$3));
  return new _M0DTPC14json4Json6Object($36$map);
}
function _M0IP25FZJJJ9cuesplice4ClipPC14json6ToJson8to__json(_x_467) {
  const _bind = [];
  const $36$map = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 0), undefined);
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "start", _M0IPC13int3IntPC14json6ToJson8to__json(_x_467.start));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "end", _M0IPC13int3IntPC14json6ToJson8to__json(_x_467.end));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "rate", _M0IPC13int3IntPC14json6ToJson8to__json(_x_467.rate));
  return new _M0DTPC14json4Json6Object($36$map);
}
function _M0FP25FZJJJ9cuesplice11synchronizeN7projectS3082(span, target, _a, _b, t) {
  const n = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, BigInt(_b)) * span) + BigInt.asUintN(64, BigInt.asUintN(64, BigInt(t - _a | 0)) * target));
  if (BigInt.asIntN(64, n) < BigInt.asIntN(64, 0n) || BigInt.asIntN(64, n) > BigInt.asIntN(64, BigInt.asUintN(64, 359999999n * span))) {
    return 18446744073709551615n;
  }
  if (2n === 0n) {
    $panic();
  }
  const _tmp = BigInt.asUintN(64, n + BigInt.asUintN(64, BigInt.asIntN(64, span) / BigInt.asIntN(64, 2n)));
  if (span === 0n) {
    $panic();
  }
  return BigInt.asUintN(64, BigInt.asIntN(64, _tmp) / BigInt.asIntN(64, span));
}
function _M0FP25FZJJJ9cuesplice11synchronize(cues, first, last) {
  const _a = first._0;
  const _b = first._1;
  const _c = last._0;
  const _d = last._1;
  if (_a < 0 || (_b < 0 || (_c > 359999999 || (_d > 359999999 || (_a >= _c || _b >= _d))))) {
    return _M0FP25FZJJJ9cuesplice11synchronizeN6constrS3083;
  }
  const span = BigInt.asUintN(64, BigInt(_c - _a | 0));
  const target = BigInt.asUintN(64, BigInt(_d - _b | 0));
  const result = new _M0TPB5ArrayGRP25FZJJJ9cuesplice3CueE([], 0);
  const _bind = cues.len;
  const _bind$2 = cues.buf;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      const cue = _bind$2[i];
      if (cue.start < 0 || (cue.end > 359999999 || cue.end <= cue.start)) {
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p = "第 ";
        _string_builder.val = `${_string_builder.val}${_p}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder, i + 1 | 0);
        const _p$2 = " 条原时间无效";
        _string_builder.val = `${_string_builder.val}${_p$2}`;
        return new _M0DTPB6ResultGRPB5ArrayGRP25FZJJJ9cuesplice3CueEsE3Err(_string_builder.val);
      }
      const start = _M0FP25FZJJJ9cuesplice11synchronizeN7projectS3082(span, target, _a, _b, cue.start);
      const end = _M0FP25FZJJJ9cuesplice11synchronizeN7projectS3082(span, target, _a, _b, cue.end);
      if (BigInt.asIntN(64, start) < BigInt.asIntN(64, 0n) || BigInt.asIntN(64, end) < BigInt.asIntN(64, 0n)) {
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p = "第 ";
        _string_builder.val = `${_string_builder.val}${_p}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder, i + 1 | 0);
        const _p$2 = " 条校准后超出 0 至 99:59:59.999，请调整校准点";
        _string_builder.val = `${_string_builder.val}${_p$2}`;
        return new _M0DTPB6ResultGRPB5ArrayGRP25FZJJJ9cuesplice3CueEsE3Err(_string_builder.val);
      }
      if (BigInt.asIntN(64, end) <= BigInt.asIntN(64, start)) {
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p = "第 ";
        _string_builder.val = `${_string_builder.val}${_p}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder, i + 1 | 0);
        const _p$2 = " 条校准后不足一毫秒，已取消导出";
        _string_builder.val = `${_string_builder.val}${_p$2}`;
        return new _M0DTPB6ResultGRPB5ArrayGRP25FZJJJ9cuesplice3CueEsE3Err(_string_builder.val);
      }
      _M0MPC15array5Array4pushGUisEE(result, new _M0TP25FZJJJ9cuesplice3Cue(Number(BigInt.asIntN(32, start)) | 0, Number(BigInt.asIntN(32, end)) | 0, cue.text, cue.settings, cue.id));
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPB6ResultGRPB5ArrayGRP25FZJJJ9cuesplice3CueEsE2Ok(result);
}
function _M0FP25FZJJJ9cuesplice15caption__number(raw, limit) {
  if (!((raw.end - raw.start | 0) === 0)) {
    let n = 0;
    const _bind = raw.str;
    const _bind$2 = raw.start;
    const _bind$3 = raw.end;
    let _tmp = _bind$2;
    while (true) {
      const _string_index = _tmp;
      if (_string_index < _bind$3) {
        let _decoded_next_string_index;
        let _decoded_char;
        _L: {
          const _bind$4 = _bind.charCodeAt(_string_index);
          if (_bind$4 >= 55296 && _bind$4 <= 56319 && (_string_index + 1 | 0) < _bind$3) {
            const _bind$5 = _bind.charCodeAt(_string_index + 1 | 0);
            if (_bind$5 >= 56320 && _bind$5 <= 57343) {
              const _tmp$2 = _string_index + 2 | 0;
              const _p = (((Math.imul(_bind$4 - 55296 | 0, 1024) | 0) + _bind$5 | 0) - 56320 | 0) + 65536 | 0;
              _decoded_next_string_index = _tmp$2;
              _decoded_char = _p;
              break _L;
            } else {
              const _tmp$2 = _string_index + 1 | 0;
              const _p = _bind$4;
              _decoded_next_string_index = _tmp$2;
              _decoded_char = _p;
              break _L;
            }
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$4;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        }
        if (_decoded_char >= 48 && _decoded_char <= 57) {
          n = (Math.imul(n, 10) | 0) + (_decoded_char - 48 | 0) | 0;
          if (n <= limit) {
          } else {
            return undefined;
          }
        } else {
          return undefined;
        }
        _tmp = _decoded_next_string_index;
        continue;
      } else {
        break;
      }
    }
    return n;
  } else {
    return undefined;
  }
}
function _M0FP25FZJJJ9cuesplice14caption__clock(raw, syntax) {
  if (!((raw.end - raw.start | 0) === 0) && (raw.end - raw.start | 0) <= 12) {
    let clock;
    let ms;
    _L: {
      const _p = raw.str;
      const _p$2 = raw.start;
      const _p$3 = raw.end;
      let _bind;
      let _tmp = _p$2;
      let _tmp$2 = 0;
      while (true) {
        const _p$4 = _tmp;
        const _p$5 = _tmp$2;
        if (_p$4 < _p$3) {
          let _p$6;
          let _p$7;
          _L$2: {
            const _p$8 = _p.charCodeAt(_p$4);
            if (_p$8 >= 55296 && _p$8 <= 56319 && (_p$4 + 1 | 0) < _p$3) {
              const _p$9 = _p.charCodeAt(_p$4 + 1 | 0);
              if (_p$9 >= 56320 && _p$9 <= 57343) {
                const _tmp$3 = _p$4 + 2 | 0;
                const _p$10 = (((Math.imul(_p$8 - 55296 | 0, 1024) | 0) + _p$9 | 0) - 56320 | 0) + 65536 | 0;
                _p$6 = _tmp$3;
                _p$7 = _p$10;
                break _L$2;
              } else {
                const _tmp$3 = _p$4 + 1 | 0;
                const _p$10 = _p$8;
                _p$6 = _tmp$3;
                _p$7 = _p$10;
                break _L$2;
              }
            } else {
              const _tmp$3 = _p$4 + 1 | 0;
              const _p$9 = _p$8;
              _p$6 = _tmp$3;
              _p$7 = _p$9;
              break _L$2;
            }
          }
          if (_p$7 === 46 || _p$7 === 44) {
            _bind = _p$5;
            break;
          }
          _tmp = _p$6;
          const _p$8 = _p$7;
          _tmp$2 = _p$5 + (_p$8 <= 65535 ? 1 : 2) | 0;
          continue;
        } else {
          _bind = undefined;
          break;
        }
      }
      if (_bind === undefined) {
        if (_M0IP25FZJJJ9cuesplice11ClockSyntaxPB2Eq5equal(syntax, 0)) {
          clock = raw;
          ms = 0;
          break _L;
        } else {
          return _M0FP25FZJJJ9cuesplice14caption__clockN3badS3123;
        }
      } else {
        const _Some = _bind;
        const _at = _Some;
        const _bind$2 = _at + 1 | 0;
        const _bind$3 = raw.str;
        const _bind$4 = raw.start;
        const _bind$5 = raw.end;
        const _bind$6 = _M0MPC16string6String28unsafe__clamp__start__offset(_bind$3, _bind$4, _bind$5, _bind$2);
        const frac = new _M0TPC16string10StringView(_bind$3, _bind$6, _bind$5);
        if (_M0IP016_24default__implPB2Eq10not__equalGRP25FZJJJ9cuesplice11ClockSyntaxE(syntax, 0) && (_bind$5 - _bind$6 | 0) !== 3) {
          return _M0FP25FZJJJ9cuesplice14caption__clockN3badS3123;
        }
        if (_M0IP25FZJJJ9cuesplice11ClockSyntaxPB2Eq5equal(syntax, 2) && _M0IP016_24default__implPB2Eq10not__equalGOcE(_M0MPC16string10StringView9get__char(raw, _at), _M0FP25FZJJJ9cuesplice14caption__clockN6constrS3125)) {
          return _M0FP25FZJJJ9cuesplice14caption__clockN3badS3123;
        }
        const _bind$7 = _M0FP25FZJJJ9cuesplice15caption__number(frac, 999);
        if (_bind$7 === undefined) {
          return _M0FP25FZJJJ9cuesplice14caption__clockN3badS3123;
        } else {
          const _Some$2 = _bind$7;
          const _part = _Some$2;
          const _bind$8 = _bind$5 - _bind$6 | 0;
          let factor;
          switch (_bind$8) {
            case 1: {
              factor = 100;
              break;
            }
            case 2: {
              factor = 10;
              break;
            }
            case 3: {
              factor = 1;
              break;
            }
            default: {
              return _M0FP25FZJJJ9cuesplice14caption__clockN3badS3123;
            }
          }
          const _bind$9 = raw.str;
          const _bind$10 = raw.start;
          const _bind$11 = raw.end;
          const _bind$12 = _M0MPC16string6String26unsafe__clamp__end__offset(_bind$9, _bind$10, _bind$10, _bind$11, _at);
          clock = new _M0TPC16string10StringView(_bind$9, _bind$10, _bind$12);
          ms = Math.imul(_part, factor) | 0;
          break _L;
        }
      }
    }
    let total_seconds;
    _L$2: {
      _L$3: {
        const _bind = _M0MPB4Iter9to__arrayGRPC16string10StringViewE(_M0MPC16string10StringView5split(clock, _M0FP25FZJJJ9cuesplice14caption__clockN6recordS3124));
        if (_bind.len === 1) {
          const _s = _bind.buf[0];
          if (_M0IP25FZJJJ9cuesplice11ClockSyntaxPB2Eq5equal(syntax, 0)) {
            const _bind$2 = _M0FP25FZJJJ9cuesplice15caption__number(_s, 359999);
            if (_bind$2 === undefined) {
              return _M0FP25FZJJJ9cuesplice14caption__clockN3badS3123;
            } else {
              const _Some = _bind$2;
              total_seconds = _Some;
            }
          } else {
            break _L$3;
          }
        } else {
          if (_bind.len === 2) {
            const _m = _bind.buf[0];
            const _s = _bind.buf[1];
            if (_M0IP016_24default__implPB2Eq10not__equalGRP25FZJJJ9cuesplice11ClockSyntaxE(syntax, 1)) {
              if ((_m.end - _m.start | 0) === 2 && (_s.end - _s.start | 0) === 2) {
                const _bind$2 = _M0FP25FZJJJ9cuesplice15caption__number(_m, 59);
                if (_bind$2 === undefined) {
                  return _M0FP25FZJJJ9cuesplice14caption__clockN3badS3123;
                } else {
                  const _Some = _bind$2;
                  const _min = _Some;
                  const _bind$3 = _M0FP25FZJJJ9cuesplice15caption__number(_s, 59);
                  if (_bind$3 === undefined) {
                    return _M0FP25FZJJJ9cuesplice14caption__clockN3badS3123;
                  } else {
                    const _Some$2 = _bind$3;
                    const _sec = _Some$2;
                    total_seconds = (Math.imul(_min, 60) | 0) + _sec | 0;
                  }
                }
              } else {
                return _M0FP25FZJJJ9cuesplice14caption__clockN3badS3123;
              }
            } else {
              break _L$3;
            }
          } else {
            if (_bind.len === 3) {
              const _h = _bind.buf[0];
              const _m = _bind.buf[1];
              const _s = _bind.buf[2];
              if ((_h.end - _h.start | 0) === 2 && ((_m.end - _m.start | 0) === 2 && (_s.end - _s.start | 0) === 2)) {
                const _bind$2 = _M0FP25FZJJJ9cuesplice15caption__number(_h, 99);
                if (_bind$2 === undefined) {
                  return _M0FP25FZJJJ9cuesplice14caption__clockN3badS3123;
                } else {
                  const _Some = _bind$2;
                  const _hr = _Some;
                  const _bind$3 = _M0FP25FZJJJ9cuesplice15caption__number(_m, 59);
                  if (_bind$3 === undefined) {
                    return _M0FP25FZJJJ9cuesplice14caption__clockN3badS3123;
                  } else {
                    const _Some$2 = _bind$3;
                    const _min = _Some$2;
                    const _bind$4 = _M0FP25FZJJJ9cuesplice15caption__number(_s, 59);
                    if (_bind$4 === undefined) {
                      return _M0FP25FZJJJ9cuesplice14caption__clockN3badS3123;
                    } else {
                      const _Some$3 = _bind$4;
                      const _sec = _Some$3;
                      total_seconds = ((Math.imul(_hr, 3600) | 0) + (Math.imul(_min, 60) | 0) | 0) + _sec | 0;
                    }
                  }
                }
              } else {
                return _M0FP25FZJJJ9cuesplice14caption__clockN3badS3123;
              }
            } else {
              break _L$3;
            }
          }
        }
        break _L$2;
      }
      return _M0FP25FZJJJ9cuesplice14caption__clockN3badS3123;
    }
    return new _M0DTPB6ResultGisE2Ok((Math.imul(total_seconds, 1000) | 0) + ms | 0);
  } else {
    return _M0FP25FZJJJ9cuesplice14caption__clockN3badS3123;
  }
}
function _M0FP25FZJJJ9cuesplice12parse__clock(value) {
  return _M0FP25FZJJJ9cuesplice14caption__clock(_M0MPC16string6String4trim(value, undefined), 0);
}
function _M0FP25FZJJJ9cuesplice11sync__sheet(cues, anchors) {
  const times = new _M0TPB5ArrayGiE([], 0);
  const _it = _M0MPC16string6String5split(anchors, _M0FP25FZJJJ9cuesplice11sync__sheetN6recordS3177);
  while (true) {
    const _bind = _M0MPB4Iter4nextGUsRPC14json4JsonEE(_it);
    if (_bind === undefined) {
      break;
    } else {
      const _Some = _bind;
      const _part = _Some;
      if (times.len >= 4) {
        return _M0FP25FZJJJ9cuesplice11sync__sheetN6constrS3178;
      }
      const _bind$2 = _M0FP25FZJJJ9cuesplice12parse__clock(_M0MPC16string10StringView9to__owned(_M0MPC16string10StringView4trim(_part, undefined)));
      if (_bind$2.$tag === 1) {
        const _Ok = _bind$2;
        const _t = _Ok._0;
        _M0MPC15array5Array4pushGiE(times, _t);
      } else {
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p = "第 ";
        _string_builder.val = `${_string_builder.val}${_p}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder, times.len + 1 | 0);
        const _p$2 = " 个校准时间无效";
        _string_builder.val = `${_string_builder.val}${_p$2}`;
        return new _M0DTPB6ResultGRPB5ArrayGRP25FZJJJ9cuesplice3CueEsE3Err(_string_builder.val);
      }
      continue;
    }
  }
  if (times.len === 4) {
    const _a = times.buf[0];
    const _b = times.buf[1];
    const _c = times.buf[2];
    const _d = times.buf[3];
    return _M0FP25FZJJJ9cuesplice11synchronize(cues, { _0: _a, _1: _b }, { _0: _c, _1: _d });
  } else {
    return _M0FP25FZJJJ9cuesplice11sync__sheetN6constrS3179;
  }
}
function _M0FP25FZJJJ9cuesplice17is__ascii__letter(ch) {
  return ch >= 97 && ch <= 122 || ch >= 65 && ch <= 90;
}
function _M0FP25FZJJJ9cuesplice26caption__markup__supported(line) {
  if (_M0MPC16string10StringView8contains(line, _M0FP25FZJJJ9cuesplice26caption__markup__supportedN6recordS3197)) {
    return false;
  }
  const parts = _M0MPC16string10StringView5split(line, _M0FP25FZJJJ9cuesplice26caption__markup__supportedN6recordS3198);
  _M0MPB4Iter4nextGUsRPC14json4JsonEE(parts);
  while (true) {
    const _bind = _M0MPB4Iter4nextGUsRPC14json4JsonEE(parts);
    if (_bind === undefined) {
      break;
    } else {
      const _Some = _bind;
      const _part = _Some;
      const _bind$2 = _M0MPC16string10StringView6before(_part, _M0FP25FZJJJ9cuesplice26caption__markup__supportedN6recordS3199);
      if (_bind$2 === undefined) {
      } else {
        const _Some$2 = _bind$2;
        const _tag = _Some$2;
        if ((_tag.end - _tag.start | 0) === 0 || (_M0MPC16string10StringView11has__prefix(_tag, _M0FP25FZJJJ9cuesplice26caption__markup__supportedN6recordS3200) || _M0MPC16string10StringView11has__prefix(_tag, _M0FP25FZJJJ9cuesplice26caption__markup__supportedN6recordS3201))) {
          continue;
        }
        _L: {
          _L$2: {
            if ((_tag.end - _tag.start | 0) === 1) {
              const _x = _tag.str.charCodeAt(_tag.start);
              switch (_x) {
                case 105: {
                  break _L$2;
                }
                case 98: {
                  break _L$2;
                }
                case 117: {
                  break _L$2;
                }
                case 73: {
                  break _L$2;
                }
                case 66: {
                  break _L$2;
                }
                case 85: {
                  break _L$2;
                }
              }
            } else {
              if ((_tag.end - _tag.start | 0) === 2) {
                const _x = _tag.str.charCodeAt(_tag.start);
                if (_x === 47) {
                  const _x$2 = _tag.str.charCodeAt(_tag.start + 1 | 0);
                  switch (_x$2) {
                    case 105: {
                      break _L$2;
                    }
                    case 98: {
                      break _L$2;
                    }
                    case 117: {
                      break _L$2;
                    }
                    case 73: {
                      break _L$2;
                    }
                    case 66: {
                      break _L$2;
                    }
                    case 85: {
                      break _L$2;
                    }
                  }
                }
              }
            }
            break _L;
          }
          continue;
        }
        const _bind$3 = _M0MPC16string10StringView9get__char(_tag, 0);
        if (_bind$3 === -1) {
        } else {
          const _Some$3 = _bind$3;
          const _ch = _Some$3;
          if (_M0FP25FZJJJ9cuesplice17is__ascii__letter(_ch) || (_ch === 33 || _ch === 63)) {
            return false;
          } else {
            if (_ch === 47) {
              const _bind$4 = _M0MPC16string10StringView9get__char(_tag, 1);
              if (_bind$4 === -1) {
              } else {
                const _Some$4 = _bind$4;
                const _next = _Some$4;
                if (_M0FP25FZJJJ9cuesplice17is__ascii__letter(_next)) {
                  return false;
                }
              }
            } else {
              if (_ch >= 48 && _ch <= 57) {
                if (_M0MPC16string10StringView8contains(_tag, _M0FP25FZJJJ9cuesplice26caption__markup__supportedN6recordS3202)) {
                  return false;
                }
              }
            }
          }
        }
      }
      continue;
    }
  }
  return true;
}
function _M0FP25FZJJJ9cuesplice17check__correction(value) {
  if (value.length > 8192) {
    return _M0FP25FZJJJ9cuesplice17check__correctionN6constrS3222;
  }
  if (_M0MPC16string6String14contains__char(value, 0) || _M0MPC16string6String14contains__char(value, 13)) {
    return _M0FP25FZJJJ9cuesplice17check__correctionN6constrS3223;
  }
  const _it = _M0MPC16string6String5split(value, _M0FP25FZJJJ9cuesplice17check__correctionN6recordS3224);
  while (true) {
    const _bind = _M0MPB4Iter4nextGUsRPC14json4JsonEE(_it);
    if (_bind === undefined) {
      break;
    } else {
      const _Some = _bind;
      const _line = _Some;
      if (_M0MPC16string10StringView9is__blank(_line)) {
        return _M0FP25FZJJJ9cuesplice17check__correctionN6constrS3225;
      }
      if (_M0MPC16string10StringView8contains(_line, _M0FP25FZJJJ9cuesplice17check__correctionN6recordS3226) || !_M0FP25FZJJJ9cuesplice26caption__markup__supported(_line)) {
        return _M0FP25FZJJJ9cuesplice17check__correctionN6constrS3227;
      }
      continue;
    }
  }
  return new _M0DTPB6ResultGusE2Ok(undefined);
}
function _M0FP25FZJJJ9cuesplice18apply__corrections(plan, changes) {
  const _p = plan.pieces;
  const _p$2 = _M0MPC15array5Array20unsafe__make__uninitGRPC14json4JsonE(_p.len);
  const _p$3 = _p.len;
  const _p$4 = _p.buf;
  let _tmp = 0;
  while (true) {
    const _p$5 = _tmp;
    if (_p$5 < _p$3) {
      const _p$6 = _p$4[_p$5];
      const _p$7 = _p$6.cue;
      _p$2.buf[_p$5] = _p$7;
      _tmp = _p$5 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const out = _p$2;
  let last = -1;
  const _bind = changes.len;
  const _bind$2 = changes.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind) {
      const change = _bind$2[_];
      const _idx = change._0;
      const _value = change._1;
      if (_idx <= last || _idx >= out.len) {
        return _M0FP25FZJJJ9cuesplice18apply__correctionsN6constrS3234;
      }
      last = _idx;
      const _bind$3 = _M0FP25FZJJJ9cuesplice17check__correction(_value);
      if (_bind$3.$tag === 0) {
        const _Err = _bind$3;
        const _e = _Err._0;
        return new _M0DTPB6ResultGRPB5ArrayGRP25FZJJJ9cuesplice3CueEsE3Err(_e);
      } else {
        if (_idx < 0 || _idx >= out.len) {
          $panic();
        }
        const _bind$4 = out.buf[_idx];
        const _bind$5 = new _M0TP25FZJJJ9cuesplice3Cue(_bind$4.start, _bind$4.end, _value, _bind$4.settings, _bind$4.id);
        if (_idx < 0 || _idx >= out.len) {
          $panic();
        }
        out.buf[_idx] = _bind$5;
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPB6ResultGRPB5ArrayGRP25FZJJJ9cuesplice3CueEsE2Ok(out);
}
function _M0FP25FZJJJ9cuesplice13retime__clock(clips) {
  let ticks = 2n;
  const _bind = clips.len;
  const _bind$2 = clips.buf;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      const clip = _bind$2[i];
      if (clip.start < 0 || (clip.end <= clip.start || clip.end > 359999999)) {
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p = "第 ";
        _string_builder.val = `${_string_builder.val}${_p}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder, i + 1 | 0);
        const _p$2 = " 段的时间范围无效，须在 0 至 359999999 毫秒内，且结束时间大于开始时间";
        _string_builder.val = `${_string_builder.val}${_p$2}`;
        return new _M0DTPB6ResultGURPB5ArrayGiERPB5ArrayGiEEsE3Err(_string_builder.val);
      }
      if (clip.rate < 250 || clip.rate > 4000) {
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p = "第 ";
        _string_builder.val = `${_string_builder.val}${_p}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder, i + 1 | 0);
        const _p$2 = " 段的速度超出 0.25 至 4 倍范围";
        _string_builder.val = `${_string_builder.val}${_p$2}`;
        return new _M0DTPB6ResultGURPB5ArrayGiERPB5ArrayGiEEsE3Err(_string_builder.val);
      }
      const rate = _M0MPC16bigint6BigInt9from__int(clip.rate);
      let gcd;
      let _tmp$2 = clip.rate;
      let _tmp$3 = _M0MPC16bigint6BigInt7to__int(_M0IPC16bigint6BigIntPB3Mod3mod(ticks, rate));
      while (true) {
        const a = _tmp$2;
        const b = _tmp$3;
        if (b === 0) {
          gcd = a;
          break;
        }
        _tmp$2 = b;
        _tmp$3 = a % b | 0;
        continue;
      }
      ticks = _M0IPC16bigint6BigIntPB3Mul3mul(ticks, _M0MPC16bigint6BigInt9from__int(clip.rate / gcd | 0));
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const boundaries = new _M0TPB5ArrayGiE([0], 1);
  const bias = new _M0TPB5ArrayGiE([], 0);
  const half = _M0IPC16bigint6BigIntPB3Div3div(ticks, 2n);
  let remainder = half;
  const _bind$3 = clips.len;
  const _bind$4 = clips.buf;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    if (i < _bind$3) {
      const clip = _bind$4[i];
      const rate = _M0MPC16bigint6BigInt9from__int(clip.rate);
      _M0MPC15array5Array4pushGiE(bias, _M0MPC16bigint6BigInt7to__int(_M0IPC16bigint6BigIntPB3Div3div(_M0IPC16bigint6BigIntPB3Mul3mul(remainder, rate), ticks)));
      const span = _M0IPC16bigint6BigIntPB3Mul3mul(_M0IPC16bigint6BigIntPB3Mul3mul(_M0IPC16bigint6BigIntPB3Div3div(ticks, rate), 1000n), _M0MPC16bigint6BigInt9from__int(clip.end - clip.start | 0));
      const _bind$5 = _M0MPC16bigint6BigInt8div__rem(_M0IPC16bigint6BigIntPB3Add3add(remainder, span), ticks);
      const _whole = _bind$5._0;
      const _fract = _bind$5._1;
      if (i < 0 || i >= boundaries.len) {
        $panic();
      }
      const finish = boundaries.buf[i] + _M0MPC16bigint6BigInt7to__int(_whole) | 0;
      if (finish > 359999999 || finish === 359999999 && _M0IP016_24default__implPB7Compare2gtGRPC16bigint6BigIntE(_fract, half)) {
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p = "第 ";
        _string_builder.val = `${_string_builder.val}${_p}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder, i + 1 | 0);
        const _p$2 = " 段使输出总时长超过 359999999 毫秒，请缩短片段或提高速度";
        _string_builder.val = `${_string_builder.val}${_p$2}`;
        return new _M0DTPB6ResultGURPB5ArrayGiERPB5ArrayGiEEsE3Err(_string_builder.val);
      }
      _M0MPC15array5Array4pushGiE(boundaries, finish);
      remainder = _fract;
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPB6ResultGURPB5ArrayGiERPB5ArrayGiEEsE2Ok({ _0: boundaries, _1: bias });
}
function _M0FP25FZJJJ9cuesplice14retime__offset(delta, rate, bias) {
  return (Math.imul(delta / rate | 0, 1000) | 0) + (((Math.imul(delta % rate | 0, 1000) | 0) + bias | 0) / rate | 0) | 0;
}
function _M0FP25FZJJJ9cuesplice13retime__piece(src, source, cut, clip, boundaries, bias, min_ms) {
  if (clip < 0 || clip >= boundaries.len) {
    $panic();
  }
  const origin = boundaries.buf[clip];
  const _p = src.start;
  const _p$2 = cut.start;
  const lo = (_p > _p$2 ? _p : _p$2) - cut.start | 0;
  const _p$3 = src.end;
  const _p$4 = cut.end;
  const hi = (_p$3 < _p$4 ? _p$3 : _p$4) - cut.start | 0;
  const _p$5 = origin + _M0FP25FZJJJ9cuesplice14retime__offset(lo, cut.rate, bias) | 0;
  const _bind = clip + 1 | 0;
  if (_bind < 0 || _bind >= boundaries.len) {
    $panic();
  }
  const _p$6 = boundaries.buf[_bind] - 1 | 0;
  const start = _p$5 < _p$6 ? _p$5 : _p$6;
  const _p$7 = origin + _M0FP25FZJJJ9cuesplice14retime__offset(hi, cut.rate, bias) | 0;
  const _p$8 = start + 1 | 0;
  const end = _p$7 > _p$8 ? _p$7 : _p$8;
  const flags = new _M0TPB5ArrayGRP25FZJJJ9cuesplice10ReviewFlagE([], 0);
  if (src.start < cut.start) {
    _M0MPC15array5Array4pushGRP25FZJJJ9cuesplice10ReviewFlagE(flags, 0);
  }
  if (src.end > cut.end) {
    _M0MPC15array5Array4pushGRP25FZJJJ9cuesplice10ReviewFlagE(flags, 1);
  }
  if ((end - start | 0) < min_ms) {
    _M0MPC15array5Array4pushGRP25FZJJJ9cuesplice10ReviewFlagE(flags, 2);
  }
  return new _M0TP25FZJJJ9cuesplice5Piece(new _M0TP25FZJJJ9cuesplice3Cue(start, end, src.text, src.settings, src.id), source, clip, flags);
}
function _M0FP25FZJJJ9cuesplice14retime_2einner(cues, clips, min_ms) {
  if (min_ms < 0 || min_ms > 359999999) {
    return _M0FP25FZJJJ9cuesplice14retime_2einnerN6constrS3299;
  }
  if (clips.len === 0) {
    return _M0FP25FZJJJ9cuesplice14retime_2einnerN6constrS3300;
  }
  const _bind = _M0FP25FZJJJ9cuesplice13retime__clock(clips);
  let _bind$2;
  if (_bind.$tag === 1) {
    const _Ok = _bind;
    _bind$2 = _Ok._0;
  } else {
    const _Err = _bind;
    const _msg = _Err._0;
    return new _M0DTPB6ResultGRP25FZJJJ9cuesplice4PlansE3Err(_msg);
  }
  const _boundaries = _bind$2._0;
  const _bias = _bind$2._1;
  const events = new _M0TPB5ArrayGRP25FZJJJ9cuesplice11RetimeEventE([], 0);
  const _bind$3 = cues.len;
  const _bind$4 = cues.buf;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind$3) {
      const cue = _bind$4[i];
      if (cue.start < 0 || (cue.end <= cue.start || cue.end > 359999999)) {
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p = "第 ";
        _string_builder.val = `${_string_builder.val}${_p}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder, i + 1 | 0);
        const _p$2 = " 条字幕时间无效，须在 0 至 359999999 毫秒内，且结束时间大于开始时间";
        _string_builder.val = `${_string_builder.val}${_p$2}`;
        return new _M0DTPB6ResultGRP25FZJJJ9cuesplice4PlansE3Err(_string_builder.val);
      }
      _M0MPC15array5Array4pushGUisEE(events, new _M0TP25FZJJJ9cuesplice11RetimeEvent((Math.imul(2, cue.start) | 0) + 1 | 0, true, i));
      _M0MPC15array5Array4pushGUisEE(events, new _M0TP25FZJJJ9cuesplice11RetimeEvent(Math.imul(2, cue.end) | 0, true, i));
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$5 = clips.len;
  const _bind$6 = clips.buf;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    if (i < _bind$5) {
      const cut = _bind$6[i];
      if (i < 0 || i >= _boundaries.len) {
        $panic();
      }
      const _tmp$3 = _boundaries.buf[i];
      const _bind$7 = i + 1 | 0;
      if (_bind$7 < 0 || _bind$7 >= _boundaries.len) {
        $panic();
      }
      if (_tmp$3 !== _boundaries.buf[_bind$7]) {
        _M0MPC15array5Array4pushGUisEE(events, new _M0TP25FZJJJ9cuesplice11RetimeEvent((Math.imul(2, cut.start) | 0) + 1 | 0, false, i));
        _M0MPC15array5Array4pushGUisEE(events, new _M0TP25FZJJJ9cuesplice11RetimeEvent(Math.imul(2, cut.end) | 0, false, i));
      }
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0MPC15array5Array8sort__byGRP25FZJJJ9cuesplice11RetimeEventE(events, (a, b) => a.key - b.key | 0);
  const _bind$7 = [];
  const active_cues = _M0MPB3Map3MapGiuE(new _M0TPB9ArrayViewGUiuEE(_bind$7, 0, 0), undefined);
  const _bind$8 = [];
  const active_cuts = _M0MPB3Map3MapGiuE(new _M0TPB9ArrayViewGUiuEE(_bind$8, 0, 0), undefined);
  const pieces = new _M0TPB5ArrayGRP25FZJJJ9cuesplice5PieceE([], 0);
  let remaining = 10000000;
  const _bind$9 = events.len;
  const _bind$10 = events.buf;
  let _tmp$3 = 0;
  while (true) {
    const _ = _tmp$3;
    if (_ < _bind$9) {
      const ev = _bind$10[_];
      _L: {
        let same;
        let opposite;
        _L$2: {
          if (ev.is_cue) {
            same = active_cues;
            opposite = active_cuts;
            break _L$2;
          } else {
            same = active_cuts;
            opposite = active_cues;
            break _L$2;
          }
        }
        if ((ev.key % 2 | 0) === 0) {
          _M0MPB3Map6removeGiuE(same, ev.index);
          break _L;
        }
        _M0MPB3Map3setGiuE(same, ev.index, undefined);
        if (opposite.size > (100000 - pieces.len | 0)) {
          return _M0FP25FZJJJ9cuesplice14retime_2einnerN6constrS3301;
        }
        const _it = _M0MPB3Map4keysGiuE(opposite);
        while (true) {
          const _bind$11 = _M0MPB4Iter4nextGiE(_it);
          if (_bind$11 === undefined) {
            break;
          } else {
            const _Some = _bind$11;
            const _other = _Some;
            let source;
            let clip;
            _L$3: {
              if (ev.is_cue) {
                source = ev.index;
                clip = _other;
                break _L$3;
              } else {
                source = _other;
                clip = ev.index;
                break _L$3;
              }
            }
            if (source < 0 || source >= cues.len) {
              $panic();
            }
            const src = cues.buf[source];
            remaining = remaining - src.text.length | 0;
            if (remaining < src.settings.length) {
              return _M0FP25FZJJJ9cuesplice14retime_2einnerN6constrS3302;
            }
            remaining = remaining - src.settings.length | 0;
            if (clip < 0 || clip >= clips.len) {
              $panic();
            }
            const _tmp$4 = clips.buf[clip];
            if (clip < 0 || clip >= _bias.len) {
              $panic();
            }
            _M0MPC15array5Array4pushGUisEE(pieces, _M0FP25FZJJJ9cuesplice13retime__piece(src, source, _tmp$4, clip, _boundaries, _bias.buf[clip], min_ms));
            continue;
          }
        }
        break _L;
      }
      _tmp$3 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0MPC15array5Array8sort__byGRP25FZJJJ9cuesplice11RetimeEventE(pieces, (a, b) => {
    const order = a.cue.start - b.cue.start | 0;
    return order === 0 ? a.source - b.source | 0 : order;
  });
  let farthest = 0;
  const _bind$11 = pieces.len;
  const _bind$12 = pieces.buf;
  let _tmp$4 = 0;
  while (true) {
    const i = _tmp$4;
    if (i < _bind$11) {
      const p = _bind$12[i];
      let _tmp$5;
      if (p.cue.start < farthest) {
        _tmp$5 = true;
      } else {
        let _tmp$6;
        if ((i + 1 | 0) < pieces.len) {
          const _bind$13 = i + 1 | 0;
          if (_bind$13 < 0 || _bind$13 >= pieces.len) {
            $panic();
          }
          _tmp$6 = pieces.buf[_bind$13].cue.start < p.cue.end;
        } else {
          _tmp$6 = false;
        }
        _tmp$5 = _tmp$6;
      }
      if (_tmp$5) {
        _M0MPC15array5Array4pushGRP25FZJJJ9cuesplice10ReviewFlagE(p.flags, 3);
      }
      const _p = farthest;
      const _p$2 = p.cue.end;
      farthest = _p > _p$2 ? _p : _p$2;
      _tmp$4 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPB6ResultGRP25FZJJJ9cuesplice4PlansE2Ok(new _M0TP25FZJJJ9cuesplice4Plan(pieces, _boundaries));
}
function _M0MP25FZJJJ9cuesplice4Plan7summary(self, source_count) {
  const count = source_count < 0 ? 0 : source_count;
  const used = _M0MPC15array5Array4makeGiE(count, 0);
  const dropped = new _M0TPB5ArrayGiE([], 0);
  let review = 0;
  let repeated = 0;
  const _bind = self.pieces;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const piece = _bind$3[_];
      if (piece.source >= 0 && piece.source < count) {
        const _index_2 = piece.source;
        if (_index_2 < 0 || _index_2 >= used.len) {
          $panic();
        }
        const _bind$4 = used.buf[_index_2] + 1 | 0;
        if (_index_2 < 0 || _index_2 >= used.len) {
          $panic();
        }
        used.buf[_index_2] = _bind$4;
      }
      const _p = piece.flags;
      if (!(_p.len === 0)) {
        review = review + 1 | 0;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$4 = used.len;
  const _bind$5 = used.buf;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    if (i < _bind$4) {
      const n = _bind$5[i];
      if (n === 0) {
        _M0MPC15array5Array4pushGiE(dropped, i);
      }
      if (n > 1) {
        repeated = repeated + 1 | 0;
      }
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0TP25FZJJJ9cuesplice11PlanSummary(dropped, repeated, review);
}
function _M0FP25FZJJJ9cuesplice20plain__caption__text(text) {
  const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  let first = true;
  const _it = _M0MPC16string6String5split(text, _M0FP25FZJJJ9cuesplice20plain__caption__textN6recordS3382);
  while (true) {
    const _bind = _M0MPB4Iter4nextGUsRPC14json4JsonEE(_it);
    if (_bind === undefined) {
      break;
    } else {
      const _Some = _bind;
      const _part = _Some;
      if (first) {
        first = false;
        _M0IPB13StringBuilderPB6Logger11write__view(out, _part);
        continue;
      }
      const _bind$2 = _M0MPC16string10StringView6before(_part, _M0FP25FZJJJ9cuesplice20plain__caption__textN6recordS3383);
      if (_bind$2 === undefined) {
        _M0IPB13StringBuilderPB6Logger11write__char(out, 60);
        _M0IPB13StringBuilderPB6Logger11write__view(out, _part);
      } else {
        const _Some$2 = _bind$2;
        const _tag = _Some$2;
        _L: {
          _L$2: {
            _L$3: {
              if ((_tag.end - _tag.start | 0) === 1) {
                const _x = _tag.str.charCodeAt(_tag.start);
                switch (_x) {
                  case 98: {
                    break _L$3;
                  }
                  case 105: {
                    break _L$3;
                  }
                  case 117: {
                    break _L$3;
                  }
                  case 66: {
                    break _L$3;
                  }
                  case 73: {
                    break _L$3;
                  }
                  case 85: {
                    break _L$3;
                  }
                  default: {
                    break _L$2;
                  }
                }
              } else {
                if ((_tag.end - _tag.start | 0) === 2) {
                  const _x = _tag.str.charCodeAt(_tag.start);
                  if (_x === 47) {
                    const _x$2 = _tag.str.charCodeAt(_tag.start + 1 | 0);
                    switch (_x$2) {
                      case 98: {
                        break _L$3;
                      }
                      case 105: {
                        break _L$3;
                      }
                      case 117: {
                        break _L$3;
                      }
                      case 66: {
                        break _L$3;
                      }
                      case 73: {
                        break _L$3;
                      }
                      case 85: {
                        break _L$3;
                      }
                      default: {
                        break _L$2;
                      }
                    }
                  } else {
                    break _L$2;
                  }
                } else {
                  break _L$2;
                }
              }
            }
            const _bind$3 = _M0MPC16string10StringView5after(_part, _M0FP25FZJJJ9cuesplice20plain__caption__textN6recordS3384);
            if (_bind$3 === undefined) {
            } else {
              const _Some$3 = _bind$3;
              const _rest = _Some$3;
              _M0IPB13StringBuilderPB6Logger11write__view(out, _rest);
            }
            break _L;
          }
          _M0IPB13StringBuilderPB6Logger11write__char(out, 60);
          _M0IPB13StringBuilderPB6Logger11write__view(out, _part);
        }
      }
      continue;
    }
  }
  return out.val;
}
function _M0FP25FZJJJ9cuesplice18reading__rate__x10(cue) {
  const dur = cue.end - cue.start | 0;
  if (dur <= 0) {
    return 0;
  }
  const plain = _M0FP25FZJJJ9cuesplice20plain__caption__text(cue.text);
  let visible = 0n;
  const _bind = plain.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = plain.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = plain.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      if (_decoded_char !== 32 && (_decoded_char !== 9 && (_decoded_char !== 10 && _decoded_char !== 13))) {
        visible = BigInt.asUintN(64, visible + 1n);
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  const dur64 = BigInt.asUintN(64, BigInt(dur));
  const _tmp$2 = BigInt.asUintN(64, visible * 10000n);
  if (2n === 0n) {
    $panic();
  }
  const _tmp$3 = BigInt.asUintN(64, _tmp$2 + BigInt.asUintN(64, BigInt.asIntN(64, dur64) / BigInt.asIntN(64, 2n)));
  if (dur64 === 0n) {
    $panic();
  }
  const scaled = BigInt.asUintN(64, BigInt.asIntN(64, _tmp$3) / BigInt.asIntN(64, dur64));
  return BigInt.asIntN(64, scaled) > BigInt.asIntN(64, 99999n) ? 99999 : Number(BigInt.asIntN(32, scaled)) | 0;
}
function _M0FP25FZJJJ9cuesplice13format__speed(rate) {
  const whole = rate / 1000 | 0;
  const frac = rate % 1000 | 0;
  if (frac === 0) {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, whole);
    const _p = "x";
    _string_builder.val = `${_string_builder.val}${_p}`;
    return _string_builder.val;
  } else {
    if ((frac % 100 | 0) === 0) {
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, whole);
      const _p = ".";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, frac / 100 | 0);
      const _p$2 = "x";
      _string_builder.val = `${_string_builder.val}${_p$2}`;
      return _string_builder.val;
    } else {
      if ((frac % 10 | 0) === 0) {
        const d = _M0MPC16string6String10pad__start(_M0MPC13int3Int18to__string_2einner(frac / 10 | 0, 10), 2, 48);
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        _M0MPB13StringBuilder13write__objectGiE(_string_builder, whole);
        const _p = ".";
        _string_builder.val = `${_string_builder.val}${_p}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, d);
        const _p$2 = "x";
        _string_builder.val = `${_string_builder.val}${_p$2}`;
        return _string_builder.val;
      } else {
        const d = _M0MPC16string6String10pad__start(_M0MPC13int3Int18to__string_2einner(frac, 10), 3, 48);
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        _M0MPB13StringBuilder13write__objectGiE(_string_builder, whole);
        const _p = ".";
        _string_builder.val = `${_string_builder.val}${_p}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, d);
        const _p$2 = "x";
        _string_builder.val = `${_string_builder.val}${_p$2}`;
        return _string_builder.val;
      }
    }
  }
}
function _M0FP25FZJJJ9cuesplice17format__rate__cps(x10) {
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, x10 / 10 | 0);
  const _p = ".";
  _string_builder.val = `${_string_builder.val}${_p}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, x10 % 10 | 0);
  return _string_builder.val;
}
function _M0FP25FZJJJ9cuesplice11flag__label(flag) {
  switch (flag) {
    case 0: {
      return "截头";
    }
    case 1: {
      return "截尾";
    }
    case 2: {
      return "过短";
    }
    default: {
      return "重叠";
    }
  }
}
function _M0FP25FZJJJ9cuesplice18join__flag__labels(flags) {
  const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _bind = flags.len;
  const _bind$2 = flags.buf;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      const f = _bind$2[i];
      if (i > 0) {
        const _p = " / ";
        out.val = `${out.val}${_p}`;
      }
      const _p = _M0FP25FZJJJ9cuesplice11flag__label(f);
      out.val = `${out.val}${_p}`;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out.val;
}
function _M0FP25FZJJJ9cuesplice18sanitize__md__cell(text) {
  return _M0MPC16string6String12replace__all(_M0MPC16string6String12replace__all(_M0FP25FZJJJ9cuesplice20plain__caption__text(text), _M0FP25FZJJJ9cuesplice18sanitize__md__cellN6recordS3437, _M0FP25FZJJJ9cuesplice18sanitize__md__cellN6recordS3438), _M0FP25FZJJJ9cuesplice18sanitize__md__cellN6recordS3439, _M0FP25FZJJJ9cuesplice18sanitize__md__cellN6recordS3440);
}
function _M0FP25FZJJJ9cuesplice5stamp(ms, sep) {
  const h = _M0MPC16string6String10pad__start(_M0MPC13int3Int18to__string_2einner(ms / 3600000 | 0, 10), 2, 48);
  const m = _M0MPC16string6String10pad__start(_M0MPC13int3Int18to__string_2einner((ms / 60000 | 0) % 60 | 0, 10), 2, 48);
  const s = _M0MPC16string6String10pad__start(_M0MPC13int3Int18to__string_2einner((ms / 1000 | 0) % 60 | 0, 10), 2, 48);
  const f = _M0MPC16string6String10pad__start(_M0MPC13int3Int18to__string_2einner(ms % 1000 | 0, 10), 3, 48);
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0MPB13StringBuilder13write__objectGsE(_string_builder, h);
  const _p = ":";
  _string_builder.val = `${_string_builder.val}${_p}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder, m);
  const _p$2 = ":";
  _string_builder.val = `${_string_builder.val}${_p$2}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder, s);
  _M0MPB13StringBuilder13write__objectGsE(_string_builder, sep);
  _M0MPB13StringBuilder13write__objectGsE(_string_builder, f);
  return _string_builder.val;
}
function _M0FP25FZJJJ9cuesplice21format__clock_2einner(ms, separator) {
  return _M0FP25FZJJJ9cuesplice5stamp(ms, separator);
}
function _M0MP25FZJJJ9cuesplice4Plan8duration(self) {
  const _p = self.boundaries;
  if (_p.len === 0) {
    return 0;
  } else {
    const _bind = self.boundaries;
    const _bind$2 = self.boundaries.len - 1 | 0;
    if (_bind$2 < 0 || _bind$2 >= _bind.len) {
      $panic();
    }
    return _bind.buf[_bind$2];
  }
}
function _M0FP25FZJJJ9cuesplice31render__audit__markdown_2einner(cues, clips, plan, include_text) {
  const summary = _M0MP25FZJJJ9cuesplice4Plan7summary(plan, cues.len);
  const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "# CueSplice 字幕重映射复核清单\n\n";
  out.val = `${out.val}${_p}`;
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$2 = "- 原片字幕：";
  _string_builder.val = `${_string_builder.val}${_p$2}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, cues.len);
  const _p$3 = " 条\n";
  _string_builder.val = `${_string_builder.val}${_p$3}`;
  const _p$4 = _string_builder.val;
  out.val = `${out.val}${_p$4}`;
  const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$5 = "- 剪辑片段：";
  _string_builder$2.val = `${_string_builder$2.val}${_p$5}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, clips.len);
  const _p$6 = " 段\n";
  _string_builder$2.val = `${_string_builder$2.val}${_p$6}`;
  const _p$7 = _string_builder$2.val;
  out.val = `${out.val}${_p$7}`;
  const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$8 = "- 成片输出：";
  _string_builder$3.val = `${_string_builder$3.val}${_p$8}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$3, plan.pieces.len);
  const _p$9 = " 条（总长 ";
  _string_builder$3.val = `${_string_builder$3.val}${_p$9}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP25FZJJJ9cuesplice21format__clock_2einner(_M0MP25FZJJJ9cuesplice4Plan8duration(plan), "."));
  const _p$10 = "）\n";
  _string_builder$3.val = `${_string_builder$3.val}${_p$10}`;
  const _p$11 = _string_builder$3.val;
  out.val = `${out.val}${_p$11}`;
  const _string_builder$4 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$12 = "- 复核统计：待复核 ";
  _string_builder$4.val = `${_string_builder$4.val}${_p$12}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$4, summary.review);
  const _p$13 = " 条 · 未收录 ";
  _string_builder$4.val = `${_string_builder$4.val}${_p$13}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$4, summary.dropped.len);
  const _p$14 = " 条 · 复用 ";
  _string_builder$4.val = `${_string_builder$4.val}${_p$14}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$4, summary.repeated);
  const _p$15 = " 条\n\n";
  _string_builder$4.val = `${_string_builder$4.val}${_p$15}`;
  const _p$16 = _string_builder$4.val;
  out.val = `${out.val}${_p$16}`;
  const _p$17 = "## 剪辑映射概览\n\n";
  out.val = `${out.val}${_p$17}`;
  const _p$18 = "| 片段 | 原片区间 | 倍速 | 成片区间 |\n";
  out.val = `${out.val}${_p$18}`;
  const _p$19 = "| --- | --- | --- | --- |\n";
  out.val = `${out.val}${_p$19}`;
  const _bind = clips.len;
  const _bind$2 = clips.buf;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      const clip = _bind$2[i];
      let out_start;
      if (i < plan.boundaries.len) {
        const _bind$3 = plan.boundaries;
        if (i < 0 || i >= _bind$3.len) {
          $panic();
        }
        out_start = _bind$3.buf[i];
      } else {
        out_start = 0;
      }
      let out_end;
      if ((i + 1 | 0) < plan.boundaries.len) {
        const _bind$3 = plan.boundaries;
        const _bind$4 = i + 1 | 0;
        if (_bind$4 < 0 || _bind$4 >= _bind$3.len) {
          $panic();
        }
        out_end = _bind$3.buf[_bind$4];
      } else {
        out_end = out_start;
      }
      const idx = _M0MPC16string6String10pad__start(_M0MPC13int3Int18to__string_2einner(i + 1 | 0, 10), 2, 48);
      const _string_builder$5 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$20 = "| #";
      _string_builder$5.val = `${_string_builder$5.val}${_p$20}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, idx);
      const _p$21 = " | ";
      _string_builder$5.val = `${_string_builder$5.val}${_p$21}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, _M0FP25FZJJJ9cuesplice21format__clock_2einner(clip.start, "."));
      const _p$22 = " → ";
      _string_builder$5.val = `${_string_builder$5.val}${_p$22}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, _M0FP25FZJJJ9cuesplice21format__clock_2einner(clip.end, "."));
      const _p$23 = " | ";
      _string_builder$5.val = `${_string_builder$5.val}${_p$23}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, _M0FP25FZJJJ9cuesplice13format__speed(clip.rate));
      const _p$24 = " | ";
      _string_builder$5.val = `${_string_builder$5.val}${_p$24}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, _M0FP25FZJJJ9cuesplice21format__clock_2einner(out_start, "."));
      const _p$25 = " → ";
      _string_builder$5.val = `${_string_builder$5.val}${_p$25}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, _M0FP25FZJJJ9cuesplice21format__clock_2einner(out_end, "."));
      const _p$26 = " |\n";
      _string_builder$5.val = `${_string_builder$5.val}${_p$26}`;
      const _p$27 = _string_builder$5.val;
      out.val = `${out.val}${_p$27}`;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$20 = "\n## 待复核字幕\n\n";
  out.val = `${out.val}${_p$20}`;
  if (summary.review === 0) {
    const _p$21 = "未发现截头、截尾、过短或重叠字幕。\n";
    out.val = `${out.val}${_p$21}`;
    return out.val;
  }
  if (include_text) {
    const _p$21 = "| 成片序号 | 片段 | 原字幕 | 原片时间 | 成片时间 | 语速(字/秒) | 标记 | 正文预览 |\n";
    out.val = `${out.val}${_p$21}`;
    const _p$22 = "| --- | --- | --- | --- | --- | --- | --- | --- |\n";
    out.val = `${out.val}${_p$22}`;
  } else {
    const _p$21 = "| 成片序号 | 片段 | 原字幕 | 原片时间 | 成片时间 | 语速(字/秒) | 标记 |\n";
    out.val = `${out.val}${_p$21}`;
    const _p$22 = "| --- | --- | --- | --- | --- | --- | --- |\n";
    out.val = `${out.val}${_p$22}`;
  }
  const _bind$3 = plan.pieces;
  const _bind$4 = _bind$3.len;
  const _bind$5 = _bind$3.buf;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    if (i < _bind$4) {
      const piece = _bind$5[i];
      _L: {
        const _p$21 = piece.flags;
        if (_p$21.len === 0) {
          break _L;
        }
        let src_time;
        if (piece.source >= 0 && piece.source < cues.len) {
          const _bind$6 = piece.source;
          if (_bind$6 < 0 || _bind$6 >= cues.len) {
            $panic();
          }
          const s = cues.buf[_bind$6];
          const _string_builder$5 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, _M0FP25FZJJJ9cuesplice21format__clock_2einner(s.start, "."));
          const _p$22 = " → ";
          _string_builder$5.val = `${_string_builder$5.val}${_p$22}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, _M0FP25FZJJJ9cuesplice21format__clock_2einner(s.end, "."));
          const base = _string_builder$5.val;
          const _p$23 = s.id;
          if (_p$23 === "") {
            src_time = base;
          } else {
            const _string_builder$6 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
            _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, base);
            const _p$24 = " (`";
            _string_builder$6.val = `${_string_builder$6.val}${_p$24}`;
            _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, s.id);
            const _p$25 = "`)";
            _string_builder$6.val = `${_string_builder$6.val}${_p$25}`;
            src_time = _string_builder$6.val;
          }
        } else {
          src_time = "-";
        }
        const _string_builder$5 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, _M0FP25FZJJJ9cuesplice21format__clock_2einner(piece.cue.start, "."));
        const _p$22 = " → ";
        _string_builder$5.val = `${_string_builder$5.val}${_p$22}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, _M0FP25FZJJJ9cuesplice21format__clock_2einner(piece.cue.end, "."));
        const out_time = _string_builder$5.val;
        const cps = _M0FP25FZJJJ9cuesplice17format__rate__cps(_M0FP25FZJJJ9cuesplice18reading__rate__x10(piece.cue));
        const flags = _M0FP25FZJJJ9cuesplice18join__flag__labels(piece.flags);
        const clip_no = _M0MPC16string6String10pad__start(_M0MPC13int3Int18to__string_2einner(piece.clip + 1 | 0, 10), 2, 48);
        if (include_text) {
          const preview = _M0FP25FZJJJ9cuesplice18sanitize__md__cell(piece.cue.text);
          const _string_builder$6 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p$23 = "| #";
          _string_builder$6.val = `${_string_builder$6.val}${_p$23}`;
          _M0MPB13StringBuilder13write__objectGiE(_string_builder$6, i + 1 | 0);
          const _p$24 = " | #";
          _string_builder$6.val = `${_string_builder$6.val}${_p$24}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, clip_no);
          const _p$25 = " | #";
          _string_builder$6.val = `${_string_builder$6.val}${_p$25}`;
          _M0MPB13StringBuilder13write__objectGiE(_string_builder$6, piece.source + 1 | 0);
          const _p$26 = " | ";
          _string_builder$6.val = `${_string_builder$6.val}${_p$26}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, src_time);
          const _p$27 = " | ";
          _string_builder$6.val = `${_string_builder$6.val}${_p$27}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, out_time);
          const _p$28 = " | ";
          _string_builder$6.val = `${_string_builder$6.val}${_p$28}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, cps);
          const _p$29 = " | ";
          _string_builder$6.val = `${_string_builder$6.val}${_p$29}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, flags);
          const _p$30 = " | ";
          _string_builder$6.val = `${_string_builder$6.val}${_p$30}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, preview);
          const _p$31 = " |\n";
          _string_builder$6.val = `${_string_builder$6.val}${_p$31}`;
          const _p$32 = _string_builder$6.val;
          out.val = `${out.val}${_p$32}`;
        } else {
          const _string_builder$6 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p$23 = "| #";
          _string_builder$6.val = `${_string_builder$6.val}${_p$23}`;
          _M0MPB13StringBuilder13write__objectGiE(_string_builder$6, i + 1 | 0);
          const _p$24 = " | #";
          _string_builder$6.val = `${_string_builder$6.val}${_p$24}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, clip_no);
          const _p$25 = " | #";
          _string_builder$6.val = `${_string_builder$6.val}${_p$25}`;
          _M0MPB13StringBuilder13write__objectGiE(_string_builder$6, piece.source + 1 | 0);
          const _p$26 = " | ";
          _string_builder$6.val = `${_string_builder$6.val}${_p$26}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, src_time);
          const _p$27 = " | ";
          _string_builder$6.val = `${_string_builder$6.val}${_p$27}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, out_time);
          const _p$28 = " | ";
          _string_builder$6.val = `${_string_builder$6.val}${_p$28}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, cps);
          const _p$29 = " | ";
          _string_builder$6.val = `${_string_builder$6.val}${_p$29}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, flags);
          const _p$30 = " |\n";
          _string_builder$6.val = `${_string_builder$6.val}${_p$30}`;
          const _p$31 = _string_builder$6.val;
          out.val = `${out.val}${_p$31}`;
        }
        break _L;
      }
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out.val;
}
function _M0IP25FZJJJ9cuesplice13CaptionFormatPC14json6ToJson8to__json(self) {
  if (self === 0) {
    const _p = "srt";
    return new _M0DTPC14json4Json6String(_p);
  } else {
    const _p = "vtt";
    return new _M0DTPC14json4Json6String(_p);
  }
}
function _M0MP25FZJJJ9cuesplice13CaptionFormat5parse(value) {
  switch (value) {
    case "srt": {
      return _M0MP25FZJJJ9cuesplice13CaptionFormat5parseN6constrS3498;
    }
    case "vtt": {
      return _M0MP25FZJJJ9cuesplice13CaptionFormat5parseN6constrS3499;
    }
    default: {
      return _M0MP25FZJJJ9cuesplice13CaptionFormat5parseN6constrS3500;
    }
  }
}
function _M0MP25FZJJJ9cuesplice10ReviewFlag7to__tag(self) {
  switch (self) {
    case 0: {
      return "left";
    }
    case 1: {
      return "right";
    }
    case 2: {
      return "short";
    }
    default: {
      return "overlap";
    }
  }
}
function _M0IP25FZJJJ9cuesplice10ReviewFlagPC14json6ToJson8to__json(self) {
  const _p = _M0MP25FZJJJ9cuesplice10ReviewFlag7to__tag(self);
  return new _M0DTPC14json4Json6String(_p);
}
function _M0MP25FZJJJ9cuesplice6CmxFps19frames__per__second(self) {
  switch (self) {
    case 0: {
      return 24;
    }
    case 1: {
      return 25;
    }
    case 2: {
      return 30;
    }
    case 3: {
      return 50;
    }
    default: {
      return 60;
    }
  }
}
function _M0FP25FZJJJ9cuesplice12speed__value(value) {
  let number = 0;
  let scale = -1;
  if ((value.end - value.start | 0) === 0 || (value.end - value.start | 0) > 8) {
    return -1;
  }
  const _bind = value.str;
  const _bind$2 = value.start;
  const _bind$3 = value.end;
  let _tmp = _bind$2;
  let _tmp$2 = 0;
  while (true) {
    const _string_index = _tmp;
    const i = _tmp$2;
    if (_string_index < _bind$3) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$4 = _bind.charCodeAt(_string_index);
        if (_bind$4 >= 55296 && _bind$4 <= 56319 && (_string_index + 1 | 0) < _bind$3) {
          const _bind$5 = _bind.charCodeAt(_string_index + 1 | 0);
          if (_bind$5 >= 56320 && _bind$5 <= 57343) {
            const _tmp$3 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$4 - 55296 | 0, 1024) | 0) + _bind$5 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$3;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$3 = _string_index + 1 | 0;
            const _p = _bind$4;
            _decoded_next_string_index = _tmp$3;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$3 = _string_index + 1 | 0;
          const _p = _bind$4;
          _decoded_next_string_index = _tmp$3;
          _decoded_char = _p;
          break _L;
        }
      }
      const _next_char_index = i + 1 | 0;
      if (_decoded_char === 46 && (scale < 0 && i > 0)) {
        scale = 0;
      } else {
        if (_decoded_char >= 48 && (_decoded_char <= 57 && scale < 3)) {
          number = ((Math.imul(number, 10) | 0) + _decoded_char | 0) - 48 | 0;
          if (scale >= 0) {
            scale = scale + 1 | 0;
          }
          if (number > 4000) {
            return -1;
          }
        } else {
          return -1;
        }
      }
      _tmp = _decoded_next_string_index;
      _tmp$2 = _next_char_index;
      continue;
    } else {
      break;
    }
  }
  const _bind$4 = scale;
  switch (_bind$4) {
    case -1: {
      return Math.imul(number, 1000) | 0;
    }
    case 1: {
      return Math.imul(number, 100) | 0;
    }
    case 2: {
      return Math.imul(number, 10) | 0;
    }
    case 3: {
      return number;
    }
    default: {
      return -1;
    }
  }
}
function _M0FP25FZJJJ9cuesplice18parse__cmx__header(line) {
  const trimmed = _M0MPC16string10StringView4trim(line, undefined);
  const _bind = _M0MPC16string10StringView13strip__prefix(trimmed, _M0FP25FZJJJ9cuesplice18parse__cmx__headerN6recordS3521);
  if (_bind === undefined) {
    return new _M0DTPB6ResultGOURP25FZJJJ9cuesplice6CmxFpssEsE2Ok(undefined);
  } else {
    const _Some = _bind;
    const _rest = _Some;
    const tokens = _M0MPB4Iter9to__arrayGRPC16string10StringViewE(_M0MPB4Iter6filterGRPC16string10StringViewE(_M0MPC16string10StringView5split(_M0MPC16string10StringView12replace__all(_rest, _M0FP25FZJJJ9cuesplice18parse__cmx__headerN6recordS3522, _M0FP25FZJJJ9cuesplice18parse__cmx__headerN6recordS3523), _M0FP25FZJJJ9cuesplice18parse__cmx__headerN6recordS3524), (f) => !((f.end - f.start | 0) === 0)));
    if (!(tokens.len === 0)) {
      let fps;
      _L: {
        _L$2: {
          if (0 >= tokens.len) {
            $panic();
          }
          const _bind$2 = tokens.buf[0];
          if ((_bind$2.end - _bind$2.start | 0) === 2) {
            const _x = _bind$2.str.charCodeAt(_bind$2.start);
            switch (_x) {
              case 50: {
                const _x$2 = _bind$2.str.charCodeAt(_bind$2.start + 1 | 0);
                switch (_x$2) {
                  case 52: {
                    fps = 0;
                    break;
                  }
                  case 53: {
                    fps = 1;
                    break;
                  }
                  default: {
                    break _L$2;
                  }
                }
                break;
              }
              case 51: {
                const _x$3 = _bind$2.str.charCodeAt(_bind$2.start + 1 | 0);
                if (_x$3 === 48) {
                  fps = 2;
                } else {
                  break _L$2;
                }
                break;
              }
              case 53: {
                const _x$4 = _bind$2.str.charCodeAt(_bind$2.start + 1 | 0);
                if (_x$4 === 48) {
                  fps = 3;
                } else {
                  break _L$2;
                }
                break;
              }
              case 54: {
                const _x$5 = _bind$2.str.charCodeAt(_bind$2.start + 1 | 0);
                if (_x$5 === 48) {
                  fps = 4;
                } else {
                  break _L$2;
                }
                break;
              }
              default: {
                break _L$2;
              }
            }
          } else {
            break _L$2;
          }
          break _L;
        }
        return _M0FP25FZJJJ9cuesplice18parse__cmx__headerN6constrS3525;
      }
      let origin;
      _L$2: {
        _L$3: {
          if (tokens.len === 1) {
            origin = "00:00:00:00";
          } else {
            if (tokens.len === 3) {
              const _keyword = tokens.buf[1];
              const _tc = tokens.buf[2];
              if (_M0IPC16string10StringViewPB2Eq5equal(_keyword, _M0FP25FZJJJ9cuesplice18parse__cmx__headerN6recordS3527)) {
                origin = _M0MPC16string10StringView9to__owned(_tc);
              } else {
                break _L$3;
              }
            } else {
              break _L$3;
            }
          }
          break _L$2;
        }
        return _M0FP25FZJJJ9cuesplice18parse__cmx__headerN6constrS3526;
      }
      return new _M0DTPB6ResultGOURP25FZJJJ9cuesplice6CmxFpssEsE2Ok({ _0: fps, _1: origin });
    } else {
      return _M0FP25FZJJJ9cuesplice18parse__cmx__headerN6constrS3528;
    }
  }
}
function _M0FP25FZJJJ9cuesplice11cmx__frames(tc, fps) {
  if ((tc.end - tc.start | 0) === 11) {
    const _bind = _M0MPB4Iter9to__arrayGRPC16string10StringViewE(_M0MPC16string10StringView5split(tc, _M0FP25FZJJJ9cuesplice11cmx__framesN6recordS3548));
    if (_bind.len === 4) {
      const _h = _bind.buf[0];
      const _m = _bind.buf[1];
      const _s = _bind.buf[2];
      const _f = _bind.buf[3];
      if ((_h.end - _h.start | 0) === 2 && ((_m.end - _m.start | 0) === 2 && ((_s.end - _s.start | 0) === 2 && (_f.end - _f.start | 0) === 2))) {
        const _bind$2 = _M0FP25FZJJJ9cuesplice15caption__number(_h, 23);
        if (_bind$2 === undefined) {
          return undefined;
        } else {
          const _Some = _bind$2;
          const _hours = _Some;
          const _bind$3 = _M0FP25FZJJJ9cuesplice15caption__number(_m, 59);
          if (_bind$3 === undefined) {
            return undefined;
          } else {
            const _Some$2 = _bind$3;
            const _minutes = _Some$2;
            const _bind$4 = _M0FP25FZJJJ9cuesplice15caption__number(_s, 59);
            if (_bind$4 === undefined) {
              return undefined;
            } else {
              const _Some$3 = _bind$4;
              const _seconds = _Some$3;
              const _bind$5 = _M0FP25FZJJJ9cuesplice15caption__number(_f, fps - 1 | 0);
              if (_bind$5 === undefined) {
                return undefined;
              } else {
                const _Some$4 = _bind$5;
                const _frame = _Some$4;
                return (Math.imul((Math.imul((Math.imul(_hours, 60) | 0) + _minutes | 0, 60) | 0) + _seconds | 0, fps) | 0) + _frame | 0;
              }
            }
          }
        }
      } else {
        return undefined;
      }
    } else {
      return undefined;
    }
  } else {
    return undefined;
  }
}
function _M0FP25FZJJJ9cuesplice14frames__to__ms(frames, fps) {
  const whole_seconds = frames / fps | 0;
  const rem_frames = frames % fps | 0;
  return (Math.imul(whole_seconds, 1000) | 0) + (((Math.imul(rem_frames, 1000) | 0) + (fps / 2 | 0) | 0) / fps | 0) | 0;
}
function _M0FP25FZJJJ9cuesplice18parse__cmx_2einner(source, fps, origin) {
  if (source.length > 262144) {
    return _M0FP25FZJJJ9cuesplice18parse__cmx_2einnerN6constrS3572;
  }
  if (_M0MPC16string6String14contains__char(source, 0)) {
    return _M0FP25FZJJJ9cuesplice18parse__cmx_2einnerN6constrS3573;
  }
  const fps_n = _M0MP25FZJJJ9cuesplice6CmxFps19frames__per__second(fps);
  const max_frame = _M0MPC16string6String10pad__start(_M0MPC13int3Int18to__string_2einner(fps_n - 1 | 0, 10), 2, 48);
  const _bind = _M0FP25FZJJJ9cuesplice11cmx__frames(_M0MPC16string6String4trim(origin, undefined), fps_n);
  if (_bind === undefined) {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "EDL 源起始时码格式无效，需为 HH:MM:SS:FF（帧号 00 至 ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, max_frame);
    const _p$2 = "）";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    return new _M0DTPB6ResultGRPB5ArrayGRP25FZJJJ9cuesplice4ClipEsE3Err(_string_builder.val);
  } else {
    const _Some = _bind;
    const _origin_f = _Some;
    const cuts = new _M0TPB5ArrayGRP25FZJJJ9cuesplice4ClipE([], 0);
    let fcm = false;
    let title = false;
    let reel = "";
    let asset = "";
    let named = 0;
    let expected = -1;
    const lines = _M0MPC16string10StringView12replace__all(_M0MPC16string10StringView12replace__all(_M0MPC16string6String19trim__start_2einner(source, _M0FP25FZJJJ9cuesplice18parse__cmx_2einnerN6recordS3574), _M0FP25FZJJJ9cuesplice18parse__cmx_2einnerN6recordS3575, _M0FP25FZJJJ9cuesplice18parse__cmx_2einnerN6recordS3576), _M0FP25FZJJJ9cuesplice18parse__cmx_2einnerN6recordS3577, _M0FP25FZJJJ9cuesplice18parse__cmx_2einnerN6recordS3578);
    const _bind$2 = _M0MPB4Iter9to__arrayGRPC16string10StringViewE(_M0MPC16string10StringView5split(lines, _M0FP25FZJJJ9cuesplice18parse__cmx_2einnerN6recordS3579));
    const _bind$3 = _bind$2.len;
    const _bind$4 = _bind$2.buf;
    let _tmp = 0;
    while (true) {
      const row = _tmp;
      if (row < _bind$3) {
        const raw = _bind$4[row];
        _L: {
          const line = _M0MPC16string10StringView4trim(raw, undefined);
          if ((line.end - line.start | 0) === 0) {
            break _L;
          }
          const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p = "EDL 正文第 ";
          _string_builder.val = `${_string_builder.val}${_p}`;
          _M0MPB13StringBuilder13write__objectGiE(_string_builder, row + 1 | 0);
          const _p$2 = " 行";
          _string_builder.val = `${_string_builder.val}${_p$2}`;
          const label = _string_builder.val;
          if (_M0MPC16string10StringView11has__prefix(line, _M0FP25FZJJJ9cuesplice18parse__cmx_2einnerN6recordS3580)) {
            if (title || fcm) {
              const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
              _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, label);
              const _p$3 = " 标题重复或位置不正确";
              _string_builder$2.val = `${_string_builder$2.val}${_p$3}`;
              return new _M0DTPB6ResultGRPB5ArrayGRP25FZJJJ9cuesplice4ClipEsE3Err(_string_builder$2.val);
            }
            title = true;
            break _L;
          }
          const _bind$5 = _M0MPC16string10StringView13strip__prefix(line, _M0FP25FZJJJ9cuesplice18parse__cmx_2einnerN6recordS3581);
          if (_bind$5 === undefined) {
          } else {
            const _Some$2 = _bind$5;
            const _mode = _Some$2;
            if (fcm || _M0IP016_24default__implPB2Eq10not__equalGRPC16string10StringViewE(_M0MPC16string10StringView4trim(_mode, undefined), _M0FP25FZJJJ9cuesplice18parse__cmx_2einnerN6recordS3582)) {
              const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
              _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, label);
              const _p$3 = " 需要唯一的 FCM: NON-DROP FRAME";
              _string_builder$2.val = `${_string_builder$2.val}${_p$3}`;
              return new _M0DTPB6ResultGRPB5ArrayGRP25FZJJJ9cuesplice4ClipEsE3Err(_string_builder$2.val);
            }
            fcm = true;
            break _L;
          }
          const _bind$6 = _M0MPC16string10StringView13strip__prefix(line, _M0FP25FZJJJ9cuesplice18parse__cmx_2einnerN6recordS3583);
          if (_bind$6 === undefined) {
          } else {
            const _Some$2 = _bind$6;
            const _name = _Some$2;
            const value = _M0MPC16string10StringView9to__owned(_M0MPC16string10StringView4trim(_name, undefined));
            if (value === "" || (named + 1 | 0) !== cuts.len) {
              const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
              _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, label);
              const _p$3 = " 素材名须跟在对应事件后，每段仅标一次";
              _string_builder$2.val = `${_string_builder$2.val}${_p$3}`;
              return new _M0DTPB6ResultGRPB5ArrayGRP25FZJJJ9cuesplice4ClipEsE3Err(_string_builder$2.val);
            }
            let _tmp$2;
            if (named > 0) {
              const _p$3 = asset;
              _tmp$2 = !(_p$3 === value);
            } else {
              _tmp$2 = false;
            }
            if (_tmp$2) {
              const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
              _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, label);
              const _p$3 = " 不支持多份素材";
              _string_builder$2.val = `${_string_builder$2.val}${_p$3}`;
              return new _M0DTPB6ResultGRPB5ArrayGRP25FZJJJ9cuesplice4ClipEsE3Err(_string_builder$2.val);
            }
            named = named + 1 | 0;
            asset = value;
            break _L;
          }
          if (_M0MPC16string10StringView11has__prefix(line, _M0FP25FZJJJ9cuesplice18parse__cmx_2einnerN6recordS3584)) {
            const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
            _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, label);
            const _p$3 = " 无法确认附加指令或帧率，仅支持素材名注释";
            _string_builder$2.val = `${_string_builder$2.val}${_p$3}`;
            return new _M0DTPB6ResultGRPB5ArrayGRP25FZJJJ9cuesplice4ClipEsE3Err(_string_builder$2.val);
          }
          if (!fcm) {
            const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
            _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, label);
            const _p$3 = " 事件前须有 FCM: NON-DROP FRAME";
            _string_builder$2.val = `${_string_builder$2.val}${_p$3}`;
            return new _M0DTPB6ResultGRPB5ArrayGRP25FZJJJ9cuesplice4ClipEsE3Err(_string_builder$2.val);
          }
          if (cuts.len >= 500) {
            const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
            _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, label);
            const _p$3 = " 超过 500 段上限";
            _string_builder$2.val = `${_string_builder$2.val}${_p$3}`;
            return new _M0DTPB6ResultGRPB5ArrayGRP25FZJJJ9cuesplice4ClipEsE3Err(_string_builder$2.val);
          }
          const fields = _M0MPB4Iter9to__arrayGRPC16string10StringViewE(_M0MPB4Iter6filterGRPC16string10StringViewE(_M0MPC16string10StringView5split(_M0MPC16string10StringView12replace__all(line, _M0FP25FZJJJ9cuesplice18parse__cmx_2einnerN6recordS3585, _M0FP25FZJJJ9cuesplice18parse__cmx_2einnerN6recordS3586), _M0FP25FZJJJ9cuesplice18parse__cmx_2einnerN6recordS3587), (f) => !((f.end - f.start | 0) === 0)));
          if (fields.len === 8) {
            const _number = fields.buf[0];
            const _tape = fields.buf[1];
            const _track = fields.buf[2];
            const _edit = fields.buf[3];
            const _a = fields.buf[4];
            const _b = fields.buf[5];
            const _c = fields.buf[6];
            const _d = fields.buf[7];
            _L$2: {
              _L$3: {
                if ((_number.end - _number.start | 0) < 3) {
                  break _L$3;
                } else {
                  if ((_number.end - _number.start | 0) > 6) {
                    break _L$3;
                  } else {
                    const _bind$7 = _M0FP25FZJJJ9cuesplice15caption__number(_number, 999999);
                    if (_bind$7 === undefined) {
                      break _L$3;
                    }
                  }
                }
                break _L$2;
              }
              const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
              _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, label);
              const _p$3 = " 事件编号须为 3 到 6 位数字";
              _string_builder$2.val = `${_string_builder$2.val}${_p$3}`;
              return new _M0DTPB6ResultGRPB5ArrayGRP25FZJJJ9cuesplice4ClipEsE3Err(_string_builder$2.val);
            }
            if (_M0IP016_24default__implPB2Eq10not__equalGRPC16string10StringViewE(_track, _M0FP25FZJJJ9cuesplice18parse__cmx_2einnerN6recordS3588) || _M0IP016_24default__implPB2Eq10not__equalGRPC16string10StringViewE(_edit, _M0FP25FZJJJ9cuesplice18parse__cmx_2einnerN6recordS3589)) {
              const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
              _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, label);
              const _p$3 = " 只支持 V 轨 C 直切，请单独导出视频轨";
              _string_builder$2.val = `${_string_builder$2.val}${_p$3}`;
              return new _M0DTPB6ResultGRPB5ArrayGRP25FZJJJ9cuesplice4ClipEsE3Err(_string_builder$2.val);
            }
            if (_M0IPC16string10StringViewPB2Eq5equal(_tape, _M0FP25FZJJJ9cuesplice18parse__cmx_2einnerN6recordS3590) || _M0IPC16string10StringViewPB2Eq5equal(_tape, _M0FP25FZJJJ9cuesplice18parse__cmx_2einnerN6recordS3591)) {
              const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
              _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, label);
              const _p$3 = " 不支持黑场";
              _string_builder$2.val = `${_string_builder$2.val}${_p$3}`;
              return new _M0DTPB6ResultGRPB5ArrayGRP25FZJJJ9cuesplice4ClipEsE3Err(_string_builder$2.val);
            }
            if (cuts.len === 0) {
              reel = _M0MPC16string10StringView9to__owned(_tape);
            } else {
              const _p$3 = reel;
              const _p$4 = _M0MPC16string10StringView9to__owned(_tape);
              if (!(_p$3 === _p$4)) {
                const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
                _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, label);
                const _p$5 = " 不支持多个卷号";
                _string_builder$2.val = `${_string_builder$2.val}${_p$5}`;
                return new _M0DTPB6ResultGRPB5ArrayGRP25FZJJJ9cuesplice4ClipEsE3Err(_string_builder$2.val);
              }
            }
            const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
            _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, label);
            const _p$3 = " 需要 HH:MM:SS:FF 格式的非丢帧时间码，帧号范围 00 至 ";
            _string_builder$2.val = `${_string_builder$2.val}${_p$3}`;
            _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, max_frame);
            const bad = new _M0DTPB6ResultGRPB5ArrayGRP25FZJJJ9cuesplice4ClipEsE3Err(_string_builder$2.val);
            const _bind$7 = _M0FP25FZJJJ9cuesplice11cmx__frames(_a, fps_n);
            if (_bind$7 === undefined) {
              return bad;
            } else {
              const _Some$2 = _bind$7;
              const _src_in_f = _Some$2;
              const _bind$8 = _M0FP25FZJJJ9cuesplice11cmx__frames(_b, fps_n);
              if (_bind$8 === undefined) {
                return bad;
              } else {
                const _Some$3 = _bind$8;
                const _src_out_f = _Some$3;
                const _bind$9 = _M0FP25FZJJJ9cuesplice11cmx__frames(_c, fps_n);
                if (_bind$9 === undefined) {
                  return bad;
                } else {
                  const _Some$4 = _bind$9;
                  const _rec_in_f = _Some$4;
                  const _bind$10 = _M0FP25FZJJJ9cuesplice11cmx__frames(_d, fps_n);
                  if (_bind$10 === undefined) {
                    return bad;
                  } else {
                    const _Some$5 = _bind$10;
                    const _rec_out_f = _Some$5;
                    if (_src_in_f >= _src_out_f || _rec_in_f >= _rec_out_f) {
                      const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
                      _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, label);
                      const _p$4 = " 出点须晚于入点，不支持跨午夜";
                      _string_builder$3.val = `${_string_builder$3.val}${_p$4}`;
                      return new _M0DTPB6ResultGRPB5ArrayGRP25FZJJJ9cuesplice4ClipEsE3Err(_string_builder$3.val);
                    }
                    if (_src_in_f < _origin_f) {
                      const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
                      _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, label);
                      const _p$4 = " 源入点早于设定的源素材起始时码";
                      _string_builder$3.val = `${_string_builder$3.val}${_p$4}`;
                      return new _M0DTPB6ResultGRPB5ArrayGRP25FZJJJ9cuesplice4ClipEsE3Err(_string_builder$3.val);
                    }
                    if ((_src_out_f - _src_in_f | 0) !== (_rec_out_f - _rec_in_f | 0)) {
                      const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
                      _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, label);
                      const _p$4 = " 源片与成片时长不同，不支持变速";
                      _string_builder$3.val = `${_string_builder$3.val}${_p$4}`;
                      return new _M0DTPB6ResultGRPB5ArrayGRP25FZJJJ9cuesplice4ClipEsE3Err(_string_builder$3.val);
                    }
                    if (expected >= 0 && expected !== _rec_in_f) {
                      const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
                      _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, label);
                      const _p$4 = " 成片时间须连续，不能有缺口、重叠或乱序";
                      _string_builder$3.val = `${_string_builder$3.val}${_p$4}`;
                      return new _M0DTPB6ResultGRPB5ArrayGRP25FZJJJ9cuesplice4ClipEsE3Err(_string_builder$3.val);
                    }
                    const start = _M0FP25FZJJJ9cuesplice14frames__to__ms(_src_in_f - _origin_f | 0, fps_n);
                    const end = _M0FP25FZJJJ9cuesplice14frames__to__ms(_src_out_f - _origin_f | 0, fps_n);
                    _M0MPC15array5Array4pushGUisEE(cuts, new _M0TP25FZJJJ9cuesplice4Clip(start, end, 1000));
                    expected = _rec_out_f;
                  }
                }
              }
            }
          } else {
            const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
            _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, label);
            const _p$3 = " 需要八列直切事件，不支持转场、变速或附加指令";
            _string_builder$2.val = `${_string_builder$2.val}${_p$3}`;
            return new _M0DTPB6ResultGRPB5ArrayGRP25FZJJJ9cuesplice4ClipEsE3Err(_string_builder$2.val);
          }
          break _L;
        }
        _tmp = row + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    if (cuts.len === 0) {
      return _M0FP25FZJJJ9cuesplice18parse__cmx_2einnerN6constrS3592;
    }
    if (named !== 0 && named !== cuts.len) {
      return _M0FP25FZJJJ9cuesplice18parse__cmx_2einnerN6constrS3593;
    }
    return new _M0DTPB6ResultGRPB5ArrayGRP25FZJJJ9cuesplice4ClipEsE2Ok(cuts);
  }
}
function _M0FP25FZJJJ9cuesplice10read__time(value) {
  return _M0FP25FZJJJ9cuesplice12parse__clock(value);
}
function _M0FP25FZJJJ9cuesplice12parse__edits(data) {
  if (data.length > 262144) {
    return _M0FP25FZJJJ9cuesplice12parse__editsN6constrS3673;
  }
  const normalized = _M0MPC16string10StringView12replace__all(_M0MPC16string10StringView12replace__all(_M0MPC16string6String19trim__start_2einner(data, _M0FP25FZJJJ9cuesplice12parse__editsN6recordS3674), _M0FP25FZJJJ9cuesplice12parse__editsN6recordS3675, _M0FP25FZJJJ9cuesplice12parse__editsN6recordS3676), _M0FP25FZJJJ9cuesplice12parse__editsN6recordS3677, _M0FP25FZJJJ9cuesplice12parse__editsN6recordS3678);
  const _bind = _M0MPC16string10StringView11split__once(normalized, _M0FP25FZJJJ9cuesplice12parse__editsN6recordS3679);
  if (_bind === undefined) {
    const _bind$2 = _M0FP25FZJJJ9cuesplice18parse__cmx__header(normalized);
    if (_bind$2.$tag === 0) {
      const _Err = _bind$2;
      const _msg = _Err._0;
      return new _M0DTPB6ResultGRPB5ArrayGRP25FZJJJ9cuesplice4ClipEsE3Err(_msg);
    } else {
      const _Ok = _bind$2;
      const _x = _Ok._0;
      if (_x === undefined) {
      } else {
        return _M0FP25FZJJJ9cuesplice12parse__editsN6constrS3680;
      }
    }
  } else {
    const _Some = _bind;
    const _x = _Some;
    const _tag = _x._0;
    const _body = _x._1;
    const _bind$2 = _M0FP25FZJJJ9cuesplice18parse__cmx__header(_tag);
    if (_bind$2.$tag === 0) {
      const _Err = _bind$2;
      const _msg = _Err._0;
      return new _M0DTPB6ResultGRPB5ArrayGRP25FZJJJ9cuesplice4ClipEsE3Err(_msg);
    } else {
      const _Ok = _bind$2;
      const _x$2 = _Ok._0;
      if (_x$2 === undefined) {
      } else {
        const _Some$2 = _x$2;
        const _x$3 = _Some$2;
        const _fps = _x$3._0;
        const _origin = _x$3._1;
        return _M0FP25FZJJJ9cuesplice18parse__cmx_2einner(_M0MPC16string10StringView9to__owned(_body), _fps, _origin);
      }
    }
  }
  const cuts = new _M0TPB5ArrayGRP25FZJJJ9cuesplice4ClipE([], 0);
  const _bind$2 = _M0MPB4Iter9to__arrayGRPC16string10StringViewE(_M0MPC16string10StringView5split(normalized, _M0FP25FZJJJ9cuesplice12parse__editsN6recordS3681));
  const _bind$3 = _bind$2.len;
  const _bind$4 = _bind$2.buf;
  let _tmp = 0;
  while (true) {
    const row = _tmp;
    if (row < _bind$3) {
      const raw = _bind$4[row];
      _L: {
        const line = _M0MPC16string10StringView4trim(raw, undefined);
        if ((line.end - line.start | 0) === 0 || _M0MPC16string10StringView11has__prefix(line, _M0FP25FZJJJ9cuesplice12parse__editsN6recordS3682)) {
          break _L;
        }
        if (cuts.len >= 500) {
          return _M0FP25FZJJJ9cuesplice12parse__editsN6constrS3683;
        }
        const fields = _M0MPB4Iter9to__arrayGRPC16string10StringViewE(_M0MPB4Iter6filterGRPC16string10StringViewE(_M0MPC16string10StringView5split(_M0MPC16string10StringView12replace__all(line, _M0FP25FZJJJ9cuesplice12parse__editsN6recordS3684, _M0FP25FZJJJ9cuesplice12parse__editsN6recordS3685), _M0FP25FZJJJ9cuesplice12parse__editsN6recordS3686), (f) => !((f.end - f.start | 0) === 0)));
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p = "剪辑清单第 ";
        _string_builder.val = `${_string_builder.val}${_p}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder, row + 1 | 0);
        const _p$2 = " 行";
        _string_builder.val = `${_string_builder.val}${_p$2}`;
        const label = _string_builder.val;
        if (fields.len < 2 || fields.len > 3) {
          const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, label);
          const _p$3 = " 需填入入点、出点和可选倍速，用空格或 Tab 分隔";
          _string_builder$2.val = `${_string_builder$2.val}${_p$3}`;
          return new _M0DTPB6ResultGRPB5ArrayGRP25FZJJJ9cuesplice4ClipEsE3Err(_string_builder$2.val);
        }
        if (0 >= fields.len) {
          $panic();
        }
        const _bind$5 = _M0FP25FZJJJ9cuesplice10read__time(_M0MPC16string10StringView9to__owned(fields.buf[0]));
        let start;
        if (_bind$5.$tag === 1) {
          const _Ok = _bind$5;
          start = _Ok._0;
        } else {
          const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, label);
          const _p$3 = " 入点格式有误，请填写秒数或时分秒";
          _string_builder$2.val = `${_string_builder$2.val}${_p$3}`;
          return new _M0DTPB6ResultGRPB5ArrayGRP25FZJJJ9cuesplice4ClipEsE3Err(_string_builder$2.val);
        }
        if (1 >= fields.len) {
          $panic();
        }
        const _bind$6 = _M0FP25FZJJJ9cuesplice10read__time(_M0MPC16string10StringView9to__owned(fields.buf[1]));
        let end;
        if (_bind$6.$tag === 1) {
          const _Ok = _bind$6;
          end = _Ok._0;
        } else {
          const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, label);
          const _p$3 = " 出点格式有误，请填写秒数或时分秒";
          _string_builder$2.val = `${_string_builder$2.val}${_p$3}`;
          return new _M0DTPB6ResultGRPB5ArrayGRP25FZJJJ9cuesplice4ClipEsE3Err(_string_builder$2.val);
        }
        if (end <= start) {
          const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, label);
          const _p$3 = " 的出点必须晚于入点";
          _string_builder$2.val = `${_string_builder$2.val}${_p$3}`;
          return new _M0DTPB6ResultGRPB5ArrayGRP25FZJJJ9cuesplice4ClipEsE3Err(_string_builder$2.val);
        }
        let rate;
        if (fields.len === 3) {
          if (2 >= fields.len) {
            $panic();
          }
          rate = _M0FP25FZJJJ9cuesplice12speed__value(fields.buf[2]);
        } else {
          rate = 1000;
        }
        if (rate < 250 || rate > 4000) {
          const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, label);
          const _p$3 = " 倍速须在 0.25 到 4 之间，最多三位小数";
          _string_builder$2.val = `${_string_builder$2.val}${_p$3}`;
          return new _M0DTPB6ResultGRPB5ArrayGRP25FZJJJ9cuesplice4ClipEsE3Err(_string_builder$2.val);
        }
        _M0MPC15array5Array4pushGUisEE(cuts, new _M0TP25FZJJJ9cuesplice4Clip(start, end, rate));
        break _L;
      }
      _tmp = row + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (cuts.len === 0) {
    return _M0FP25FZJJJ9cuesplice12parse__editsN6constrS3687;
  }
  return new _M0DTPB6ResultGRPB5ArrayGRP25FZJJJ9cuesplice4ClipEsE2Ok(cuts);
}
function _M0FP25FZJJJ9cuesplice15compact_2einner(cues, gap_ms, pad_ms) {
  if (gap_ms < 1 || (gap_ms > 60000 || (pad_ms < 0 || ((Math.imul(pad_ms, 2) | 0) >= gap_ms || pad_ms > 30000)))) {
    return _M0FP25FZJJJ9cuesplice15compact_2einnerN6constrS3734;
  }
  if (cues.len === 0) {
    return _M0FP25FZJJJ9cuesplice15compact_2einnerN6constrS3735;
  }
  const ordered = _M0MPC15array5Array4copyGRP25FZJJJ9cuesplice3CueE(cues);
  _M0MPC15array5Array8sort__byGRP25FZJJJ9cuesplice11RetimeEventE(ordered, (a, b) => a.start - b.start | 0);
  const cuts = new _M0TPB5ArrayGRP25FZJJJ9cuesplice4ClipE([], 0);
  if (0 >= ordered.len) {
    $panic();
  }
  const _p = ordered.buf[0].start - pad_ms | 0;
  let start = _p > 0 ? _p : 0;
  if (0 >= ordered.len) {
    $panic();
  }
  let end = ordered.buf[0].end;
  const _bind = ordered.len;
  const _bind$2 = ordered.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const cue = _bind$2[_];
      if ((cue.start - end | 0) >= gap_ms) {
        _M0MPC15array5Array4pushGUisEE(cuts, new _M0TP25FZJJJ9cuesplice4Clip(start, end + pad_ms | 0, 1000));
        if (cuts.len >= 500) {
          return _M0FP25FZJJJ9cuesplice15compact_2einnerN6constrS3736;
        }
        start = cue.start - pad_ms | 0;
      }
      const _p$2 = end;
      const _p$3 = cue.end;
      end = _p$2 > _p$3 ? _p$2 : _p$3;
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0MPC15array5Array4pushGUisEE(cuts, new _M0TP25FZJJJ9cuesplice4Clip(start, end, 1000));
  return new _M0DTPB6ResultGRPB5ArrayGRP25FZJJJ9cuesplice4ClipEsE2Ok(cuts);
}
function _M0FP25FZJJJ9cuesplice25lint__readability_2einner(cues, max_cps, max_lines, max_width) {
  if (max_cps < 1 || (max_cps > 999 || (max_lines < 1 || max_width < 1))) {
    return _M0FP25FZJJJ9cuesplice25lint__readability_2einnerN6constrS3751;
  }
  const issues = new _M0TPB5ArrayGRP25FZJJJ9cuesplice12ReadingIssueE([], 0);
  const _bind = cues.len;
  const _bind$2 = cues.buf;
  let _tmp = 0;
  while (true) {
    const index = _tmp;
    if (index < _bind) {
      const cue = _bind$2[index];
      const rate_x10 = _M0FP25FZJJJ9cuesplice18reading__rate__x10(cue);
      let width = 0;
      let lines = 0;
      const _it = _M0MPC16string6String5split(_M0FP25FZJJJ9cuesplice20plain__caption__text(cue.text), _M0FP25FZJJJ9cuesplice25lint__readability_2einnerN6recordS3752);
      while (true) {
        const _bind$3 = _M0MPB4Iter4nextGUsRPC14json4JsonEE(_it);
        if (_bind$3 === undefined) {
          break;
        } else {
          const _Some = _bind$3;
          const _line = _Some;
          lines = lines + 1 | 0;
          let n = 0;
          const _bind$4 = _line.str;
          const _bind$5 = _line.start;
          const _bind$6 = _line.end;
          let _tmp$2 = _bind$5;
          while (true) {
            const _string_index = _tmp$2;
            if (_string_index < _bind$6) {
              let _decoded_next_string_index;
              let _decoded_char;
              _L: {
                const _bind$7 = _bind$4.charCodeAt(_string_index);
                if (_bind$7 >= 55296 && _bind$7 <= 56319 && (_string_index + 1 | 0) < _bind$6) {
                  const _bind$8 = _bind$4.charCodeAt(_string_index + 1 | 0);
                  if (_bind$8 >= 56320 && _bind$8 <= 57343) {
                    const _tmp$3 = _string_index + 2 | 0;
                    const _p = (((Math.imul(_bind$7 - 55296 | 0, 1024) | 0) + _bind$8 | 0) - 56320 | 0) + 65536 | 0;
                    _decoded_next_string_index = _tmp$3;
                    _decoded_char = _p;
                    break _L;
                  } else {
                    const _tmp$3 = _string_index + 1 | 0;
                    const _p = _bind$7;
                    _decoded_next_string_index = _tmp$3;
                    _decoded_char = _p;
                    break _L;
                  }
                } else {
                  const _tmp$3 = _string_index + 1 | 0;
                  const _p = _bind$7;
                  _decoded_next_string_index = _tmp$3;
                  _decoded_char = _p;
                  break _L;
                }
              }
              n = n + 1 | 0;
              _tmp$2 = _decoded_next_string_index;
              continue;
            } else {
              break;
            }
          }
          const _p = width;
          const _p$2 = n;
          width = _p > _p$2 ? _p : _p$2;
          continue;
        }
      }
      const fast = rate_x10 > (Math.imul(max_cps, 10) | 0);
      const crowded = lines > max_lines;
      const wide = width > max_width;
      if (fast || (crowded || wide)) {
        _M0MPC15array5Array4pushGUisEE(issues, new _M0TP25FZJJJ9cuesplice12ReadingIssue(index, rate_x10, lines, width, fast, crowded, wide));
      }
      _tmp = index + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPB6ResultGRPB5ArrayGRP25FZJJJ9cuesplice12ReadingIssueEsE2Ok(issues);
}
function _M0FP25FZJJJ9cuesplice18render__transcript(cues) {
  const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _bind = cues.len;
  const _bind$2 = cues.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const cue = _bind$2[_];
      const body = _M0MPC16string6String12replace__all(_M0FP25FZJJJ9cuesplice20plain__caption__text(cue.text), _M0FP25FZJJJ9cuesplice18render__transcriptN6recordS3785, _M0FP25FZJJJ9cuesplice18render__transcriptN6recordS3786);
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "[";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP25FZJJJ9cuesplice21format__clock_2einner(cue.start, "."));
      const _p$2 = " – ";
      _string_builder.val = `${_string_builder.val}${_p$2}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP25FZJJJ9cuesplice21format__clock_2einner(cue.end, "."));
      const _p$3 = "] ";
      _string_builder.val = `${_string_builder.val}${_p$3}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, body);
      const _p$4 = "\n";
      _string_builder.val = `${_string_builder.val}${_p$4}`;
      const _p$5 = _string_builder.val;
      out.val = `${out.val}${_p$5}`;
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out.val;
}
function _M0FP25FZJJJ9cuesplice16render__chapters(plan) {
  const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = ";FFMETADATA1\n";
  out.val = `${out.val}${_p}`;
  let _tmp = 1;
  while (true) {
    const i = _tmp;
    if (i < plan.boundaries.len) {
      const _bind = plan.boundaries;
      const _bind$2 = i - 1 | 0;
      if (_bind$2 < 0 || _bind$2 >= _bind.len) {
        $panic();
      }
      const start = _bind.buf[_bind$2];
      const _bind$3 = plan.boundaries;
      if (i < 0 || i >= _bind$3.len) {
        $panic();
      }
      const end = _bind$3.buf[i];
      if (end > start) {
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p$2 = "[CHAPTER]\nTIMEBASE=1/1000\nSTART=";
        _string_builder.val = `${_string_builder.val}${_p$2}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder, start);
        const _p$3 = "\nEND=";
        _string_builder.val = `${_string_builder.val}${_p$3}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder, end);
        const _p$4 = "\ntitle=Clip ";
        _string_builder.val = `${_string_builder.val}${_p$4}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder, i);
        const _p$5 = "\n";
        _string_builder.val = `${_string_builder.val}${_p$5}`;
        const _p$6 = _string_builder.val;
        out.val = `${out.val}${_p$6}`;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out.val;
}
function _M0FP25FZJJJ9cuesplice31render__quality__report_2einner(cues, clips, plan, max_cps) {
  const _p = plan.pieces;
  const _p$2 = _M0MPC15array5Array20unsafe__make__uninitGRPC14json4JsonE(_p.len);
  const _p$3 = _p.len;
  const _p$4 = _p.buf;
  let _tmp = 0;
  while (true) {
    const _p$5 = _tmp;
    if (_p$5 < _p$3) {
      const _p$6 = _p$4[_p$5];
      const _p$7 = _p$6.cue;
      _p$2.buf[_p$5] = _p$7;
      _tmp = _p$5 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind = _M0FP25FZJJJ9cuesplice25lint__readability_2einner(_p$2, max_cps, 2, 42);
  let issues;
  if (_bind.$tag === 1) {
    const _Ok = _bind;
    issues = _Ok._0;
  } else {
    const _Err = _bind;
    const _e = _Err._0;
    return new _M0DTPB6ResultGssE3Err(_e);
  }
  const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$5 = _M0MPC15array5Array20unsafe__make__uninitGRPC14json4JsonE(cues.len);
  const _p$6 = cues.len;
  const _p$7 = cues.buf;
  let _tmp$2 = 0;
  while (true) {
    const _p$8 = _tmp$2;
    if (_p$8 < _p$6) {
      const _p$9 = _p$7[_p$8];
      const _p$10 = new _M0TP25FZJJJ9cuesplice3Cue(_p$9.start, _p$9.end, _p$9.text, _p$9.settings, "");
      _p$5.buf[_p$8] = _p$10;
      _tmp$2 = _p$8 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$8 = _M0FP25FZJJJ9cuesplice31render__audit__markdown_2einner(_p$5, clips, plan, false);
  out.val = `${out.val}${_p$8}`;
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$9 = "\n## 可读性检查 · ";
  _string_builder.val = `${_string_builder.val}${_p$9}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, issues.len);
  const _p$10 = " 条\n\n上限：每秒 ";
  _string_builder.val = `${_string_builder.val}${_p$10}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, max_cps);
  const _p$11 = " 字、2 行、每行 42 字。\n\n";
  _string_builder.val = `${_string_builder.val}${_p$11}`;
  const _p$12 = _string_builder.val;
  out.val = `${out.val}${_p$12}`;
  const _bind$2 = issues.len;
  const _bind$3 = issues.buf;
  let _tmp$3 = 0;
  while (true) {
    const _ = _tmp$3;
    if (_ < _bind$2) {
      const item = _bind$3[_];
      const _bind$4 = plan.pieces;
      const _bind$5 = item.index;
      if (_bind$5 < 0 || _bind$5 >= _bind$4.len) {
        $panic();
      }
      const cue = _bind$4.buf[_bind$5].cue;
      const reasons = new _M0TPB5ArrayGsE([], 0);
      if (item.fast) {
        _M0MPC15array5Array4pushGUisEE(reasons, "读速过快");
      }
      if (item.crowded) {
        _M0MPC15array5Array4pushGUisEE(reasons, "行数过多");
      }
      if (item.wide) {
        _M0MPC15array5Array4pushGUisEE(reasons, "单行过长");
      }
      const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$13 = "- #";
      _string_builder$2.val = `${_string_builder$2.val}${_p$13}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, item.index + 1 | 0);
      const _p$14 = " · ";
      _string_builder$2.val = `${_string_builder$2.val}${_p$14}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP25FZJJJ9cuesplice21format__clock_2einner(cue.start, "."));
      const _p$15 = " · ";
      _string_builder$2.val = `${_string_builder$2.val}${_p$15}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0MPC15array5Array4joinGsE(reasons, _M0FP25FZJJJ9cuesplice31render__quality__report_2einnerN6recordS3806));
      const _p$16 = " · ";
      _string_builder$2.val = `${_string_builder$2.val}${_p$16}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP25FZJJJ9cuesplice17format__rate__cps(item.rate_x10));
      const _p$17 = " 字/秒 · ";
      _string_builder$2.val = `${_string_builder$2.val}${_p$17}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, item.lines);
      const _p$18 = " 行 · 最长 ";
      _string_builder$2.val = `${_string_builder$2.val}${_p$18}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, item.width);
      const _p$19 = " 字\n";
      _string_builder$2.val = `${_string_builder$2.val}${_p$19}`;
      const _p$20 = _string_builder$2.val;
      out.val = `${out.val}${_p$20}`;
      _tmp$3 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPB6ResultGssE2Ok(out.val);
}
function _M0FP25FZJJJ9cuesplice15caption__digits(token) {
  if (!((token.end - token.start | 0) === 0)) {
    let _tmp;
    let _p;
    _L: {
      _L$2: {
        const _p$2 = token.str;
        const _p$3 = token.start;
        const _p$4 = token.end;
        let _tmp$2 = _p$3;
        while (true) {
          const _p$5 = _tmp$2;
          if (_p$5 < _p$4) {
            let _p$6;
            let _p$7;
            _L$3: {
              const _p$8 = _p$2.charCodeAt(_p$5);
              if (_p$8 >= 55296 && _p$8 <= 56319 && (_p$5 + 1 | 0) < _p$4) {
                const _p$9 = _p$2.charCodeAt(_p$5 + 1 | 0);
                if (_p$9 >= 56320 && _p$9 <= 57343) {
                  const _tmp$3 = _p$5 + 2 | 0;
                  const _p$10 = (((Math.imul(_p$8 - 55296 | 0, 1024) | 0) + _p$9 | 0) - 56320 | 0) + 65536 | 0;
                  _p$6 = _tmp$3;
                  _p$7 = _p$10;
                  break _L$3;
                } else {
                  const _tmp$3 = _p$5 + 1 | 0;
                  const _p$10 = _p$8;
                  _p$6 = _tmp$3;
                  _p$7 = _p$10;
                  break _L$3;
                }
              } else {
                const _tmp$3 = _p$5 + 1 | 0;
                const _p$9 = _p$8;
                _p$6 = _tmp$3;
                _p$7 = _p$9;
                break _L$3;
              }
            }
            if (!(_p$7 >= 48 && _p$7 <= 57)) {
              _p = false;
              break _L$2;
            }
            _tmp$2 = _p$6;
            continue;
          } else {
            break;
          }
        }
        _tmp = true;
        break _L;
      }
      _tmp = _p;
    }
    return _tmp;
  } else {
    return false;
  }
}
function _M0FP25FZJJJ9cuesplice12vtt__percent(token) {
  const _bind = _M0MPC16string10StringView13strip__suffix(token, _M0FP25FZJJJ9cuesplice12vtt__percentN6recordS3832);
  if (_bind === undefined) {
    return false;
  } else {
    const _Some = _bind;
    const _number = _Some;
    const _bind$2 = _M0MPC16string10StringView11split__once(_number, _M0FP25FZJJJ9cuesplice12vtt__percentN6recordS3833);
    if (_bind$2 === undefined) {
      const _bind$3 = _M0FP25FZJJJ9cuesplice15caption__number(_number, 100);
      return !(_bind$3 === undefined);
    } else {
      const _Some$2 = _bind$2;
      const _x = _Some$2;
      const _whole = _x._0;
      const _fraction = _x._1;
      const _bind$3 = _M0FP25FZJJJ9cuesplice15caption__number(_whole, 100);
      if (_bind$3 === undefined) {
        return false;
      } else {
        const _Some$3 = _bind$3;
        const _n = _Some$3;
        if (_M0FP25FZJJJ9cuesplice15caption__digits(_fraction)) {
          let _tmp;
          if (_n < 100) {
            _tmp = true;
          } else {
            let _tmp$2;
            let _p;
            _L: {
              _L$2: {
                const _p$2 = _fraction.str;
                const _p$3 = _fraction.start;
                const _p$4 = _fraction.end;
                let _tmp$3 = _p$3;
                while (true) {
                  const _p$5 = _tmp$3;
                  if (_p$5 < _p$4) {
                    let _p$6;
                    let _p$7;
                    _L$3: {
                      const _p$8 = _p$2.charCodeAt(_p$5);
                      if (_p$8 >= 55296 && _p$8 <= 56319 && (_p$5 + 1 | 0) < _p$4) {
                        const _p$9 = _p$2.charCodeAt(_p$5 + 1 | 0);
                        if (_p$9 >= 56320 && _p$9 <= 57343) {
                          const _tmp$4 = _p$5 + 2 | 0;
                          const _p$10 = (((Math.imul(_p$8 - 55296 | 0, 1024) | 0) + _p$9 | 0) - 56320 | 0) + 65536 | 0;
                          _p$6 = _tmp$4;
                          _p$7 = _p$10;
                          break _L$3;
                        } else {
                          const _tmp$4 = _p$5 + 1 | 0;
                          const _p$10 = _p$8;
                          _p$6 = _tmp$4;
                          _p$7 = _p$10;
                          break _L$3;
                        }
                      } else {
                        const _tmp$4 = _p$5 + 1 | 0;
                        const _p$9 = _p$8;
                        _p$6 = _tmp$4;
                        _p$7 = _p$9;
                        break _L$3;
                      }
                    }
                    if (!(_p$7 === 48)) {
                      _p = false;
                      break _L$2;
                    }
                    _tmp$3 = _p$6;
                    continue;
                  } else {
                    break;
                  }
                }
                _tmp$2 = true;
                break _L;
              }
              _tmp$2 = _p;
            }
            _tmp = _tmp$2;
          }
          return _tmp;
        } else {
          return false;
        }
      }
    }
  }
}
function _M0FP25FZJJJ9cuesplice12vtt__setting(key, value) {
  _L: {
    if ((key.end - key.start | 0) === 5) {
      const _x = key.str.charCodeAt(key.start);
      if (_x === 97) {
        const _x$2 = key.str.charCodeAt(key.start + 1 | 0);
        if (_x$2 === 108) {
          const _x$3 = key.str.charCodeAt(key.start + 2 | 0);
          if (_x$3 === 105) {
            const _x$4 = key.str.charCodeAt(key.start + 3 | 0);
            if (_x$4 === 103) {
              const _x$5 = key.str.charCodeAt(key.start + 4 | 0);
              if (_x$5 === 110) {
                if ((value.end - value.start | 0) === 5) {
                  const _x$6 = value.str.charCodeAt(value.start);
                  switch (_x$6) {
                    case 115: {
                      const _x$7 = value.str.charCodeAt(value.start + 1 | 0);
                      if (_x$7 === 116) {
                        const _x$8 = value.str.charCodeAt(value.start + 2 | 0);
                        if (_x$8 === 97) {
                          const _x$9 = value.str.charCodeAt(value.start + 3 | 0);
                          if (_x$9 === 114) {
                            const _x$10 = value.str.charCodeAt(value.start + 4 | 0);
                            if (_x$10 === 116) {
                              return true;
                            } else {
                              return false;
                            }
                          } else {
                            return false;
                          }
                        } else {
                          return false;
                        }
                      } else {
                        return false;
                      }
                    }
                    case 114: {
                      const _x$8 = value.str.charCodeAt(value.start + 1 | 0);
                      if (_x$8 === 105) {
                        const _x$9 = value.str.charCodeAt(value.start + 2 | 0);
                        if (_x$9 === 103) {
                          const _x$10 = value.str.charCodeAt(value.start + 3 | 0);
                          if (_x$10 === 104) {
                            const _x$11 = value.str.charCodeAt(value.start + 4 | 0);
                            if (_x$11 === 116) {
                              return true;
                            } else {
                              return false;
                            }
                          } else {
                            return false;
                          }
                        } else {
                          return false;
                        }
                      } else {
                        return false;
                      }
                    }
                    default: {
                      return false;
                    }
                  }
                } else {
                  if ((value.end - value.start | 0) === 6) {
                    const _x$6 = value.str.charCodeAt(value.start);
                    if (_x$6 === 99) {
                      const _x$7 = value.str.charCodeAt(value.start + 1 | 0);
                      if (_x$7 === 101) {
                        const _x$8 = value.str.charCodeAt(value.start + 2 | 0);
                        if (_x$8 === 110) {
                          const _x$9 = value.str.charCodeAt(value.start + 3 | 0);
                          if (_x$9 === 116) {
                            const _x$10 = value.str.charCodeAt(value.start + 4 | 0);
                            if (_x$10 === 101) {
                              const _x$11 = value.str.charCodeAt(value.start + 5 | 0);
                              if (_x$11 === 114) {
                                return true;
                              } else {
                                return false;
                              }
                            } else {
                              return false;
                            }
                          } else {
                            return false;
                          }
                        } else {
                          return false;
                        }
                      } else {
                        return false;
                      }
                    } else {
                      return false;
                    }
                  } else {
                    if ((value.end - value.start | 0) === 3) {
                      const _x$6 = value.str.charCodeAt(value.start);
                      if (_x$6 === 101) {
                        const _x$7 = value.str.charCodeAt(value.start + 1 | 0);
                        if (_x$7 === 110) {
                          const _x$8 = value.str.charCodeAt(value.start + 2 | 0);
                          if (_x$8 === 100) {
                            return true;
                          } else {
                            return false;
                          }
                        } else {
                          return false;
                        }
                      } else {
                        return false;
                      }
                    } else {
                      if ((value.end - value.start | 0) === 4) {
                        const _x$6 = value.str.charCodeAt(value.start);
                        if (_x$6 === 108) {
                          const _x$7 = value.str.charCodeAt(value.start + 1 | 0);
                          if (_x$7 === 101) {
                            const _x$8 = value.str.charCodeAt(value.start + 2 | 0);
                            if (_x$8 === 102) {
                              const _x$9 = value.str.charCodeAt(value.start + 3 | 0);
                              if (_x$9 === 116) {
                                return true;
                              } else {
                                return false;
                              }
                            } else {
                              return false;
                            }
                          } else {
                            return false;
                          }
                        } else {
                          return false;
                        }
                      } else {
                        return false;
                      }
                    }
                  }
                }
              } else {
                return false;
              }
            } else {
              return false;
            }
          } else {
            return false;
          }
        } else {
          return false;
        }
      } else {
        return false;
      }
    } else {
      if ((key.end - key.start | 0) === 8) {
        const _x = key.str.charCodeAt(key.start);
        switch (_x) {
          case 118: {
            const _x$2 = key.str.charCodeAt(key.start + 1 | 0);
            if (_x$2 === 101) {
              const _x$3 = key.str.charCodeAt(key.start + 2 | 0);
              if (_x$3 === 114) {
                const _x$4 = key.str.charCodeAt(key.start + 3 | 0);
                if (_x$4 === 116) {
                  const _x$5 = key.str.charCodeAt(key.start + 4 | 0);
                  if (_x$5 === 105) {
                    const _x$6 = key.str.charCodeAt(key.start + 5 | 0);
                    if (_x$6 === 99) {
                      const _x$7 = key.str.charCodeAt(key.start + 6 | 0);
                      if (_x$7 === 97) {
                        const _x$8 = key.str.charCodeAt(key.start + 7 | 0);
                        if (_x$8 === 108) {
                          if ((value.end - value.start | 0) === 2) {
                            const _x$9 = value.str.charCodeAt(value.start);
                            switch (_x$9) {
                              case 114: {
                                const _x$10 = value.str.charCodeAt(value.start + 1 | 0);
                                if (_x$10 === 108) {
                                  return true;
                                } else {
                                  return false;
                                }
                              }
                              case 108: {
                                const _x$11 = value.str.charCodeAt(value.start + 1 | 0);
                                if (_x$11 === 114) {
                                  return true;
                                } else {
                                  return false;
                                }
                              }
                              default: {
                                return false;
                              }
                            }
                          } else {
                            return false;
                          }
                        } else {
                          return false;
                        }
                      } else {
                        return false;
                      }
                    } else {
                      return false;
                    }
                  } else {
                    return false;
                  }
                } else {
                  return false;
                }
              } else {
                return false;
              }
            } else {
              return false;
            }
          }
          case 112: {
            const _x$3 = key.str.charCodeAt(key.start + 1 | 0);
            if (_x$3 === 111) {
              const _x$4 = key.str.charCodeAt(key.start + 2 | 0);
              if (_x$4 === 115) {
                const _x$5 = key.str.charCodeAt(key.start + 3 | 0);
                if (_x$5 === 105) {
                  const _x$6 = key.str.charCodeAt(key.start + 4 | 0);
                  if (_x$6 === 116) {
                    const _x$7 = key.str.charCodeAt(key.start + 5 | 0);
                    if (_x$7 === 105) {
                      const _x$8 = key.str.charCodeAt(key.start + 6 | 0);
                      if (_x$8 === 111) {
                        const _x$9 = key.str.charCodeAt(key.start + 7 | 0);
                        if (_x$9 === 110) {
                          break _L;
                        } else {
                          return false;
                        }
                      } else {
                        return false;
                      }
                    } else {
                      return false;
                    }
                  } else {
                    return false;
                  }
                } else {
                  return false;
                }
              } else {
                return false;
              }
            } else {
              return false;
            }
          }
          default: {
            return false;
          }
        }
      } else {
        if ((key.end - key.start | 0) === 4) {
          const _x = key.str.charCodeAt(key.start);
          switch (_x) {
            case 115: {
              const _x$2 = key.str.charCodeAt(key.start + 1 | 0);
              if (_x$2 === 105) {
                const _x$3 = key.str.charCodeAt(key.start + 2 | 0);
                if (_x$3 === 122) {
                  const _x$4 = key.str.charCodeAt(key.start + 3 | 0);
                  if (_x$4 === 101) {
                    return _M0FP25FZJJJ9cuesplice12vtt__percent(value);
                  } else {
                    return false;
                  }
                } else {
                  return false;
                }
              } else {
                return false;
              }
            }
            case 108: {
              const _x$3 = key.str.charCodeAt(key.start + 1 | 0);
              if (_x$3 === 105) {
                const _x$4 = key.str.charCodeAt(key.start + 2 | 0);
                if (_x$4 === 110) {
                  const _x$5 = key.str.charCodeAt(key.start + 3 | 0);
                  if (_x$5 === 101) {
                    break _L;
                  } else {
                    return false;
                  }
                } else {
                  return false;
                }
              } else {
                return false;
              }
            }
            default: {
              return false;
            }
          }
        } else {
          return false;
        }
      }
    }
  }
  const _bind = _M0MPC16string10StringView11split__once(value, _M0FP25FZJJJ9cuesplice12vtt__settingN6recordS3848);
  let coordinate;
  if (_bind === undefined) {
    coordinate = value;
  } else {
    const _Some = _bind;
    const _x = _Some;
    const _number = _x._0;
    const _side = _x._1;
    let valid;
    if (_M0IPC16string10StringViewPB2Eq5equal(key, _M0FP25FZJJJ9cuesplice12vtt__settingN6recordS3849)) {
      if ((_side.end - _side.start | 0) === 5) {
        const _x$2 = _side.str.charCodeAt(_side.start);
        if (_x$2 === 115) {
          const _x$3 = _side.str.charCodeAt(_side.start + 1 | 0);
          if (_x$3 === 116) {
            const _x$4 = _side.str.charCodeAt(_side.start + 2 | 0);
            if (_x$4 === 97) {
              const _x$5 = _side.str.charCodeAt(_side.start + 3 | 0);
              if (_x$5 === 114) {
                const _x$6 = _side.str.charCodeAt(_side.start + 4 | 0);
                if (_x$6 === 116) {
                  valid = true;
                } else {
                  valid = false;
                }
              } else {
                valid = false;
              }
            } else {
              valid = false;
            }
          } else {
            valid = false;
          }
        } else {
          valid = false;
        }
      } else {
        if ((_side.end - _side.start | 0) === 6) {
          const _x$2 = _side.str.charCodeAt(_side.start);
          if (_x$2 === 99) {
            const _x$3 = _side.str.charCodeAt(_side.start + 1 | 0);
            if (_x$3 === 101) {
              const _x$4 = _side.str.charCodeAt(_side.start + 2 | 0);
              if (_x$4 === 110) {
                const _x$5 = _side.str.charCodeAt(_side.start + 3 | 0);
                if (_x$5 === 116) {
                  const _x$6 = _side.str.charCodeAt(_side.start + 4 | 0);
                  if (_x$6 === 101) {
                    const _x$7 = _side.str.charCodeAt(_side.start + 5 | 0);
                    if (_x$7 === 114) {
                      valid = true;
                    } else {
                      valid = false;
                    }
                  } else {
                    valid = false;
                  }
                } else {
                  valid = false;
                }
              } else {
                valid = false;
              }
            } else {
              valid = false;
            }
          } else {
            valid = false;
          }
        } else {
          if ((_side.end - _side.start | 0) === 3) {
            const _x$2 = _side.str.charCodeAt(_side.start);
            if (_x$2 === 101) {
              const _x$3 = _side.str.charCodeAt(_side.start + 1 | 0);
              if (_x$3 === 110) {
                const _x$4 = _side.str.charCodeAt(_side.start + 2 | 0);
                if (_x$4 === 100) {
                  valid = true;
                } else {
                  valid = false;
                }
              } else {
                valid = false;
              }
            } else {
              valid = false;
            }
          } else {
            valid = false;
          }
        }
      }
    } else {
      if ((_side.end - _side.start | 0) === 9) {
        const _x$2 = _side.str.charCodeAt(_side.start);
        if (_x$2 === 108) {
          const _x$3 = _side.str.charCodeAt(_side.start + 1 | 0);
          if (_x$3 === 105) {
            const _x$4 = _side.str.charCodeAt(_side.start + 2 | 0);
            if (_x$4 === 110) {
              const _x$5 = _side.str.charCodeAt(_side.start + 3 | 0);
              if (_x$5 === 101) {
                const _x$6 = _side.str.charCodeAt(_side.start + 4 | 0);
                if (_x$6 === 45) {
                  const _x$7 = _side.str.charCodeAt(_side.start + 5 | 0);
                  if (_x$7 === 108) {
                    const _x$8 = _side.str.charCodeAt(_side.start + 6 | 0);
                    if (_x$8 === 101) {
                      const _x$9 = _side.str.charCodeAt(_side.start + 7 | 0);
                      if (_x$9 === 102) {
                        const _x$10 = _side.str.charCodeAt(_side.start + 8 | 0);
                        if (_x$10 === 116) {
                          valid = true;
                        } else {
                          valid = false;
                        }
                      } else {
                        valid = false;
                      }
                    } else {
                      valid = false;
                    }
                  } else {
                    valid = false;
                  }
                } else {
                  valid = false;
                }
              } else {
                valid = false;
              }
            } else {
              valid = false;
            }
          } else {
            valid = false;
          }
        } else {
          valid = false;
        }
      } else {
        if ((_side.end - _side.start | 0) === 6) {
          const _x$2 = _side.str.charCodeAt(_side.start);
          if (_x$2 === 99) {
            const _x$3 = _side.str.charCodeAt(_side.start + 1 | 0);
            if (_x$3 === 101) {
              const _x$4 = _side.str.charCodeAt(_side.start + 2 | 0);
              if (_x$4 === 110) {
                const _x$5 = _side.str.charCodeAt(_side.start + 3 | 0);
                if (_x$5 === 116) {
                  const _x$6 = _side.str.charCodeAt(_side.start + 4 | 0);
                  if (_x$6 === 101) {
                    const _x$7 = _side.str.charCodeAt(_side.start + 5 | 0);
                    if (_x$7 === 114) {
                      valid = true;
                    } else {
                      valid = false;
                    }
                  } else {
                    valid = false;
                  }
                } else {
                  valid = false;
                }
              } else {
                valid = false;
              }
            } else {
              valid = false;
            }
          } else {
            valid = false;
          }
        } else {
          if ((_side.end - _side.start | 0) === 10) {
            const _x$2 = _side.str.charCodeAt(_side.start);
            if (_x$2 === 108) {
              const _x$3 = _side.str.charCodeAt(_side.start + 1 | 0);
              if (_x$3 === 105) {
                const _x$4 = _side.str.charCodeAt(_side.start + 2 | 0);
                if (_x$4 === 110) {
                  const _x$5 = _side.str.charCodeAt(_side.start + 3 | 0);
                  if (_x$5 === 101) {
                    const _x$6 = _side.str.charCodeAt(_side.start + 4 | 0);
                    if (_x$6 === 45) {
                      const _x$7 = _side.str.charCodeAt(_side.start + 5 | 0);
                      if (_x$7 === 114) {
                        const _x$8 = _side.str.charCodeAt(_side.start + 6 | 0);
                        if (_x$8 === 105) {
                          const _x$9 = _side.str.charCodeAt(_side.start + 7 | 0);
                          if (_x$9 === 103) {
                            const _x$10 = _side.str.charCodeAt(_side.start + 8 | 0);
                            if (_x$10 === 104) {
                              const _x$11 = _side.str.charCodeAt(_side.start + 9 | 0);
                              if (_x$11 === 116) {
                                valid = true;
                              } else {
                                valid = false;
                              }
                            } else {
                              valid = false;
                            }
                          } else {
                            valid = false;
                          }
                        } else {
                          valid = false;
                        }
                      } else {
                        valid = false;
                      }
                    } else {
                      valid = false;
                    }
                  } else {
                    valid = false;
                  }
                } else {
                  valid = false;
                }
              } else {
                valid = false;
              }
            } else {
              valid = false;
            }
          } else {
            if ((_side.end - _side.start | 0) === 4) {
              const _x$2 = _side.str.charCodeAt(_side.start);
              if (_x$2 === 97) {
                const _x$3 = _side.str.charCodeAt(_side.start + 1 | 0);
                if (_x$3 === 117) {
                  const _x$4 = _side.str.charCodeAt(_side.start + 2 | 0);
                  if (_x$4 === 116) {
                    const _x$5 = _side.str.charCodeAt(_side.start + 3 | 0);
                    if (_x$5 === 111) {
                      valid = true;
                    } else {
                      valid = false;
                    }
                  } else {
                    valid = false;
                  }
                } else {
                  valid = false;
                }
              } else {
                valid = false;
              }
            } else {
              valid = false;
            }
          }
        }
      }
    }
    if (valid) {
      coordinate = _number;
    } else {
      return false;
    }
  }
  if (_M0IPC16string10StringViewPB2Eq5equal(key, _M0FP25FZJJJ9cuesplice12vtt__settingN6recordS3850)) {
    return _M0FP25FZJJJ9cuesplice12vtt__percent(coordinate);
  }
  const integer = _M0MPC16option6Option10unwrap__orGRPC16string10StringViewE(_M0MPC16string10StringView13strip__prefix(coordinate, _M0FP25FZJJJ9cuesplice12vtt__settingN6recordS3851), coordinate);
  return _M0IPC16string10StringViewPB2Eq5equal(coordinate, _M0FP25FZJJJ9cuesplice12vtt__settingN6recordS3852) || (_M0FP25FZJJJ9cuesplice15caption__digits(integer) || _M0FP25FZJJJ9cuesplice12vtt__percent(coordinate));
}
function _M0FP25FZJJJ9cuesplice13vtt__settings(raw) {
  const keys = new _M0TPB5ArrayGRPC16string10StringViewE([], 0);
  const _it = _M0MPC16string10StringView5split(_M0MPC16string10StringView12replace__all(raw, _M0FP25FZJJJ9cuesplice13vtt__settingsN6recordS3959, _M0FP25FZJJJ9cuesplice13vtt__settingsN6recordS3960), _M0FP25FZJJJ9cuesplice13vtt__settingsN6recordS3961);
  while (true) {
    const _bind = _M0MPB4Iter4nextGUsRPC14json4JsonEE(_it);
    if (_bind === undefined) {
      break;
    } else {
      const _Some = _bind;
      const _setting = _Some;
      if ((_setting.end - _setting.start | 0) === 0) {
        continue;
      }
      const _bind$2 = _M0MPC16string10StringView11split__once(_setting, _M0FP25FZJJJ9cuesplice13vtt__settingsN6recordS3962);
      if (_bind$2 === undefined) {
        return _M0FP25FZJJJ9cuesplice13vtt__settingsN6constrS3967;
      } else {
        const _Some$2 = _bind$2;
        const _x = _Some$2;
        const _key = _x._0;
        const _value = _x._1;
        if (_M0IPC16string10StringViewPB2Eq5equal(_key, _M0FP25FZJJJ9cuesplice13vtt__settingsN6recordS3963)) {
          return _M0FP25FZJJJ9cuesplice13vtt__settingsN6constrS3964;
        }
        if (_M0MPC15array5Array8containsGRPC16string10StringViewE(keys, _key)) {
          return _M0FP25FZJJJ9cuesplice13vtt__settingsN6constrS3965;
        }
        if (_M0FP25FZJJJ9cuesplice12vtt__setting(_key, _value)) {
          _M0MPC15array5Array4pushGUisEE(keys, _key);
        } else {
          return _M0FP25FZJJJ9cuesplice13vtt__settingsN6constrS3966;
        }
      }
      continue;
    }
  }
  return new _M0DTPB6ResultGssE2Ok(_M0MPC16string10StringView9to__owned(raw));
}
function _M0FP25FZJJJ9cuesplice15caption__timing(line, is_vtt) {
  const _bind = _M0MPC16string10StringView11split__once(line, _M0FP25FZJJJ9cuesplice15caption__timingN6recordS3980);
  if (_bind === undefined) {
    return _M0FP25FZJJJ9cuesplice15caption__timingN6constrS3984;
  } else {
    const _Some = _bind;
    const _x = _Some;
    const _left = _x._0;
    const _right = _x._1;
    const lo = _M0MPC16string10StringView9trim__end(_left, undefined);
    const rest = _M0MPC16string10StringView11trim__start(_right, undefined);
    if ((lo.end - lo.start | 0) === (_left.end - _left.start | 0) || (rest.end - rest.start | 0) === (_right.end - _right.start | 0)) {
      return _M0FP25FZJJJ9cuesplice15caption__timingN6constrS3981;
    }
    const _p = rest.str;
    const _p$2 = rest.start;
    const _p$3 = rest.end;
    let _tmp;
    let _tmp$2 = _p$2;
    let _tmp$3 = 0;
    while (true) {
      const _p$4 = _tmp$2;
      const _p$5 = _tmp$3;
      if (_p$4 < _p$3) {
        let _p$6;
        let _p$7;
        _L: {
          const _p$8 = _p.charCodeAt(_p$4);
          if (_p$8 >= 55296 && _p$8 <= 56319 && (_p$4 + 1 | 0) < _p$3) {
            const _p$9 = _p.charCodeAt(_p$4 + 1 | 0);
            if (_p$9 >= 56320 && _p$9 <= 57343) {
              const _tmp$4 = _p$4 + 2 | 0;
              const _p$10 = (((Math.imul(_p$8 - 55296 | 0, 1024) | 0) + _p$9 | 0) - 56320 | 0) + 65536 | 0;
              _p$6 = _tmp$4;
              _p$7 = _p$10;
              break _L;
            } else {
              const _tmp$4 = _p$4 + 1 | 0;
              const _p$10 = _p$8;
              _p$6 = _tmp$4;
              _p$7 = _p$10;
              break _L;
            }
          } else {
            const _tmp$4 = _p$4 + 1 | 0;
            const _p$9 = _p$8;
            _p$6 = _tmp$4;
            _p$7 = _p$9;
            break _L;
          }
        }
        if (_p$7 === 32 || _p$7 === 9) {
          _tmp = _p$5;
          break;
        }
        _tmp$2 = _p$6;
        const _p$8 = _p$7;
        _tmp$3 = _p$5 + (_p$8 <= 65535 ? 1 : 2) | 0;
        continue;
      } else {
        _tmp = undefined;
        break;
      }
    }
    const split = _M0MPC16option6Option10unwrap__orGiE(_tmp, rest.end - rest.start | 0);
    const syntax = is_vtt ? 2 : 1;
    const _bind$2 = _M0FP25FZJJJ9cuesplice14caption__clock(lo, syntax);
    let start;
    if (_bind$2.$tag === 1) {
      const _Ok = _bind$2;
      start = _Ok._0;
    } else {
      const _Err = _bind$2;
      const _e = _Err._0;
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$4 = "开始";
      _string_builder.val = `${_string_builder.val}${_p$4}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, _e);
      return new _M0DTPB6ResultGUiisEsE3Err(_string_builder.val);
    }
    const _bind$3 = rest.str;
    const _bind$4 = rest.start;
    const _bind$5 = rest.end;
    const _bind$6 = _M0MPC16string6String26unsafe__clamp__end__offset(_bind$3, _bind$4, _bind$4, _bind$5, split);
    const _bind$7 = _M0FP25FZJJJ9cuesplice14caption__clock(new _M0TPC16string10StringView(_bind$3, _bind$4, _bind$6), syntax);
    let end;
    if (_bind$7.$tag === 1) {
      const _Ok = _bind$7;
      end = _Ok._0;
    } else {
      const _Err = _bind$7;
      const _e = _Err._0;
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$4 = "结束";
      _string_builder.val = `${_string_builder.val}${_p$4}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, _e);
      return new _M0DTPB6ResultGUiisEsE3Err(_string_builder.val);
    }
    if (end > start) {
      const _bind$8 = rest.str;
      const _bind$9 = rest.start;
      const _bind$10 = rest.end;
      const _bind$11 = _M0MPC16string6String28unsafe__clamp__start__offset(_bind$8, _bind$9, _bind$10, split);
      const settings = _M0MPC16string10StringView4trim(new _M0TPC16string10StringView(_bind$8, _bind$11, _bind$10), undefined);
      if ((settings.end - settings.start | 0) === 0) {
        return new _M0DTPB6ResultGUiisEsE2Ok({ _0: start, _1: end, _2: "" });
      }
      if (is_vtt) {
        const _bind$12 = _M0FP25FZJJJ9cuesplice13vtt__settings(settings);
        if (_bind$12.$tag === 1) {
          const _Ok = _bind$12;
          const _value = _Ok._0;
          return new _M0DTPB6ResultGUiisEsE2Ok({ _0: start, _1: end, _2: _value });
        } else {
          const _Err = _bind$12;
          const _e = _Err._0;
          return new _M0DTPB6ResultGUiisEsE3Err(_e);
        }
      } else {
        return _M0FP25FZJJJ9cuesplice15caption__timingN6constrS3982;
      }
    } else {
      return _M0FP25FZJJJ9cuesplice15caption__timingN6constrS3983;
    }
  }
}
function _M0FP25FZJJJ9cuesplice25is__vtt__metadata__header(line) {
  if (_M0MPC16string10StringView8contains(line, _M0FP25FZJJJ9cuesplice25is__vtt__metadata__headerN6recordS4023)) {
    return false;
  }
  const _bind = _M0MPC16string10StringView11split__once(line, _M0FP25FZJJJ9cuesplice25is__vtt__metadata__headerN6recordS4024);
  if (_bind === undefined) {
    return false;
  } else {
    const _Some = _bind;
    const _x = _Some;
    const _key = _x._0;
    const name = _M0MPC16string10StringView4trim(_key, undefined);
    if ((name.end - name.start | 0) === 0) {
      return false;
    }
    const _bind$2 = name.str;
    const _bind$3 = name.start;
    const _bind$4 = name.end;
    let _tmp = _bind$3;
    while (true) {
      const _string_index = _tmp;
      if (_string_index < _bind$4) {
        let _decoded_next_string_index;
        let _decoded_char;
        _L: {
          const _bind$5 = _bind$2.charCodeAt(_string_index);
          if (_bind$5 >= 55296 && _bind$5 <= 56319 && (_string_index + 1 | 0) < _bind$4) {
            const _bind$6 = _bind$2.charCodeAt(_string_index + 1 | 0);
            if (_bind$6 >= 56320 && _bind$6 <= 57343) {
              const _tmp$2 = _string_index + 2 | 0;
              const _p = (((Math.imul(_bind$5 - 55296 | 0, 1024) | 0) + _bind$6 | 0) - 56320 | 0) + 65536 | 0;
              _decoded_next_string_index = _tmp$2;
              _decoded_char = _p;
              break _L;
            } else {
              const _tmp$2 = _string_index + 1 | 0;
              const _p = _bind$5;
              _decoded_next_string_index = _tmp$2;
              _decoded_char = _p;
              break _L;
            }
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$5;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        }
        if (_M0FP25FZJJJ9cuesplice17is__ascii__letter(_decoded_char) || (_decoded_char >= 48 && _decoded_char <= 57 || _decoded_char === 45)) {
        } else {
          return false;
        }
        _tmp = _decoded_next_string_index;
        continue;
      } else {
        break;
      }
    }
    const lower = _M0MPC16string10StringView9to__lower(name);
    return _M0IP016_24default__implPB2Eq10not__equalGRPC16string10StringViewE(lower, _M0FP25FZJJJ9cuesplice25is__vtt__metadata__headerN6recordS4025);
  }
}
function _M0FP25FZJJJ9cuesplice15parse__captions(source) {
  if (source.length > 5242880) {
    return _M0FP25FZJJJ9cuesplice15parse__captionsN6constrS4043;
  }
  if (_M0MPC16string6String14contains__char(source, 0)) {
    return _M0FP25FZJJJ9cuesplice15parse__captionsN6constrS4044;
  }
  const normalized = _M0MPC16string6String12replace__all(_M0MPC16string6String12replace__all(source, _M0FP25FZJJJ9cuesplice15parse__captionsN6recordS4045, _M0FP25FZJJJ9cuesplice15parse__captionsN6recordS4046), _M0FP25FZJJJ9cuesplice15parse__captionsN6recordS4047, _M0FP25FZJJJ9cuesplice15parse__captionsN6recordS4048);
  const body = _M0MPC16option6Option10unwrap__orGRPC16string10StringViewE(_M0MPC16string6String13strip__prefix(normalized, _M0FP25FZJJJ9cuesplice15parse__captionsN6recordS4049), new _M0TPC16string10StringView(normalized, 0, normalized.length));
  const lines = _M0MPC16string10StringView5split(body, _M0FP25FZJJJ9cuesplice15parse__captionsN6recordS4050);
  const cues = new _M0TPB5ArrayGRP25FZJJJ9cuesplice3CueE([], 0);
  let number = 0;
  let first = true;
  let is_vtt = false;
  while (true) {
    const _bind = _M0MPB4Iter4nextGUsRPC14json4JsonEE(lines);
    if (_bind === undefined) {
      break;
    } else {
      const _Some = _bind;
      const _raw = _Some;
      number = number + 1 | 0;
      const line = _M0MPC16string10StringView4trim(_raw, undefined);
      if ((line.end - line.start | 0) === 0) {
        continue;
      }
      if (first) {
        first = false;
        if (_M0IPC16string10StringViewPB2Eq5equal(line, _M0FP25FZJJJ9cuesplice15parse__captionsN6recordS4051) || (_M0MPC16string10StringView11has__prefix(line, _M0FP25FZJJJ9cuesplice15parse__captionsN6recordS4052) || _M0MPC16string10StringView11has__prefix(line, _M0FP25FZJJJ9cuesplice15parse__captionsN6recordS4053))) {
          is_vtt = true;
          if (_M0MPC16string10StringView8contains(line, _M0FP25FZJJJ9cuesplice15parse__captionsN6recordS4054)) {
            const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
            const _p = "第 ";
            _string_builder.val = `${_string_builder.val}${_p}`;
            _M0MPB13StringBuilder13write__objectGiE(_string_builder, number);
            const _p$2 = " 行的 WEBVTT 标头不能包含 -->";
            _string_builder.val = `${_string_builder.val}${_p$2}`;
            return new _M0DTPB6ResultGRPB5ArrayGRP25FZJJJ9cuesplice3CueEsE3Err(_string_builder.val);
          }
          while (true) {
            const _bind$2 = _M0MPB4Iter4nextGUsRPC14json4JsonEE(lines);
            if (_bind$2 === undefined) {
              break;
            } else {
              const _Some$2 = _bind$2;
              const _next = _Some$2;
              number = number + 1 | 0;
              const header_line = _M0MPC16string10StringView4trim(_next, undefined);
              if ((header_line.end - header_line.start | 0) === 0) {
                break;
              }
              if (!_M0FP25FZJJJ9cuesplice25is__vtt__metadata__header(header_line)) {
                const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
                const _p = "第 ";
                _string_builder.val = `${_string_builder.val}${_p}`;
                _M0MPB13StringBuilder13write__objectGiE(_string_builder, number);
                const _p$2 = " 行应留空或为标准元数据，暂不支持 X-TIMESTAMP-MAP 等扩展标头";
                _string_builder.val = `${_string_builder.val}${_p$2}`;
                return new _M0DTPB6ResultGRPB5ArrayGRP25FZJJJ9cuesplice3CueEsE3Err(_string_builder.val);
              }
              continue;
            }
          }
          continue;
        }
      }
      if (is_vtt) {
        if (_M0IPC16string10StringViewPB2Eq5equal(line, _M0FP25FZJJJ9cuesplice15parse__captionsN6recordS4055) || (_M0MPC16string10StringView11has__prefix(line, _M0FP25FZJJJ9cuesplice15parse__captionsN6recordS4056) || _M0MPC16string10StringView11has__prefix(line, _M0FP25FZJJJ9cuesplice15parse__captionsN6recordS4057))) {
          if (_M0MPC16string10StringView8contains(line, _M0FP25FZJJJ9cuesplice15parse__captionsN6recordS4058)) {
            const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
            const _p = "第 ";
            _string_builder.val = `${_string_builder.val}${_p}`;
            _M0MPB13StringBuilder13write__objectGiE(_string_builder, number);
            const _p$2 = " 行的 NOTE 不能包含 -->";
            _string_builder.val = `${_string_builder.val}${_p$2}`;
            return new _M0DTPB6ResultGRPB5ArrayGRP25FZJJJ9cuesplice3CueEsE3Err(_string_builder.val);
          }
          while (true) {
            const _bind$2 = _M0MPB4Iter4nextGUsRPC14json4JsonEE(lines);
            if (_bind$2 === undefined) {
              break;
            } else {
              const _Some$2 = _bind$2;
              const _comment = _Some$2;
              number = number + 1 | 0;
              if (_M0MPC16string10StringView9is__blank(_comment)) {
                break;
              }
              if (_M0MPC16string10StringView8contains(_comment, _M0FP25FZJJJ9cuesplice15parse__captionsN6recordS4059)) {
                const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
                const _p = "第 ";
                _string_builder.val = `${_string_builder.val}${_p}`;
                _M0MPB13StringBuilder13write__objectGiE(_string_builder, number);
                const _p$2 = " 行的 NOTE 后可能缺少空行";
                _string_builder.val = `${_string_builder.val}${_p$2}`;
                return new _M0DTPB6ResultGRPB5ArrayGRP25FZJJJ9cuesplice3CueEsE3Err(_string_builder.val);
              }
              continue;
            }
          }
          continue;
        }
        if (_M0IPC16string10StringViewPB2Eq5equal(line, _M0FP25FZJJJ9cuesplice15parse__captionsN6recordS4060) || (_M0IPC16string10StringViewPB2Eq5equal(line, _M0FP25FZJJJ9cuesplice15parse__captionsN6recordS4061) || _M0MPC16string10StringView11has__prefix(line, _M0FP25FZJJJ9cuesplice15parse__captionsN6recordS4062))) {
          const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p = "第 ";
          _string_builder.val = `${_string_builder.val}${_p}`;
          _M0MPB13StringBuilder13write__objectGiE(_string_builder, number);
          const _p$2 = " 行包含无法保留的 WebVTT 样式、区域或时间映射";
          _string_builder.val = `${_string_builder.val}${_p$2}`;
          return new _M0DTPB6ResultGRPB5ArrayGRP25FZJJJ9cuesplice3CueEsE3Err(_string_builder.val);
        }
      }
      let cue_id;
      let timing;
      _L: {
        if (_M0MPC16string10StringView8contains(line, _M0FP25FZJJJ9cuesplice15parse__captionsN6recordS4065)) {
          cue_id = "";
          timing = line;
          break _L;
        } else {
          if (!is_vtt && !_M0FP25FZJJJ9cuesplice15caption__digits(line)) {
            const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
            const _p = "第 ";
            _string_builder.val = `${_string_builder.val}${_p}`;
            _M0MPB13StringBuilder13write__objectGiE(_string_builder, number);
            const _p$2 = " 行应为 SRT 数字序号或时间码，WebVTT 文件请添加 WEBVTT 标头";
            _string_builder.val = `${_string_builder.val}${_p$2}`;
            return new _M0DTPB6ResultGRPB5ArrayGRP25FZJJJ9cuesplice3CueEsE3Err(_string_builder.val);
          }
          const _bind$2 = _M0MPB4Iter4nextGUsRPC14json4JsonEE(lines);
          if (_bind$2 === undefined) {
            const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
            const _p = "第 ";
            _string_builder.val = `${_string_builder.val}${_p}`;
            _M0MPB13StringBuilder13write__objectGiE(_string_builder, number);
            const _p$2 = " 行标识符后缺少时间码";
            _string_builder.val = `${_string_builder.val}${_p$2}`;
            return new _M0DTPB6ResultGRPB5ArrayGRP25FZJJJ9cuesplice3CueEsE3Err(_string_builder.val);
          } else {
            const _Some$2 = _bind$2;
            const _next = _Some$2;
            number = number + 1 | 0;
            const id = is_vtt ? _M0MPC16string10StringView9to__owned(line) : "";
            cue_id = id;
            timing = _M0MPC16string10StringView4trim(_next, undefined);
            break _L;
          }
        }
      }
      const _bind$2 = _M0FP25FZJJJ9cuesplice15caption__timing(timing, is_vtt);
      let _bind$3;
      if (_bind$2.$tag === 0) {
        const _Err = _bind$2;
        const _reason = _Err._0;
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p = "第 ";
        _string_builder.val = `${_string_builder.val}${_p}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder, number);
        const _p$2 = " 行";
        _string_builder.val = `${_string_builder.val}${_p$2}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, _reason);
        return new _M0DTPB6ResultGRPB5ArrayGRP25FZJJJ9cuesplice3CueEsE3Err(_string_builder.val);
      } else {
        const _Ok = _bind$2;
        _bind$3 = _Ok._0;
      }
      const _start = _bind$3._0;
      const _end = _bind$3._1;
      const _settings = _bind$3._2;
      const timing_line = number;
      const text = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      while (true) {
        const _bind$4 = _M0MPB4Iter4nextGUsRPC14json4JsonEE(lines);
        if (_bind$4 === undefined) {
          break;
        } else {
          const _Some$2 = _bind$4;
          const _payload = _Some$2;
          number = number + 1 | 0;
          if (_M0MPC16string10StringView9is__blank(_payload)) {
            break;
          }
          if (_M0MPC16string10StringView8contains(_payload, _M0FP25FZJJJ9cuesplice15parse__captionsN6recordS4063)) {
            const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
            const _p = "第 ";
            _string_builder.val = `${_string_builder.val}${_p}`;
            _M0MPB13StringBuilder13write__objectGiE(_string_builder, number);
            const _p$2 = " 行含 -->，请检查字幕之间是否缺少空行";
            _string_builder.val = `${_string_builder.val}${_p$2}`;
            return new _M0DTPB6ResultGRPB5ArrayGRP25FZJJJ9cuesplice3CueEsE3Err(_string_builder.val);
          }
          if (!_M0FP25FZJJJ9cuesplice26caption__markup__supported(_payload)) {
            const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
            const _p = "第 ";
            _string_builder.val = `${_string_builder.val}${_p}`;
            _M0MPB13StringBuilder13write__objectGiE(_string_builder, number);
            const _p$2 = " 行含内联时间码或无法保留的样式，仅支持 b、i、u 标签";
            _string_builder.val = `${_string_builder.val}${_p$2}`;
            return new _M0DTPB6ResultGRPB5ArrayGRP25FZJJJ9cuesplice3CueEsE3Err(_string_builder.val);
          }
          if (!(text.val === "")) {
            _M0IPB13StringBuilderPB6Logger11write__char(text, 10);
          }
          _M0IPB13StringBuilderPB6Logger11write__view(text, _payload);
          continue;
        }
      }
      if (text.val === "") {
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p = "第 ";
        _string_builder.val = `${_string_builder.val}${_p}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder, timing_line);
        const _p$2 = " 行时间码后缺少字幕正文";
        _string_builder.val = `${_string_builder.val}${_p$2}`;
        return new _M0DTPB6ResultGRPB5ArrayGRP25FZJJJ9cuesplice3CueEsE3Err(_string_builder.val);
      }
      if (cues.len >= 50000) {
        return _M0FP25FZJJJ9cuesplice15parse__captionsN6constrS4064;
      }
      const _bind$4 = text.val;
      _M0MPC15array5Array4pushGUisEE(cues, new _M0TP25FZJJJ9cuesplice3Cue(_start, _end, _bind$4, _settings, cue_id));
      continue;
    }
  }
  if (cues.len === 0) {
    return _M0FP25FZJJJ9cuesplice15parse__captionsN6constrS4066;
  }
  return new _M0DTPB6ResultGRPB5ArrayGRP25FZJJJ9cuesplice3CueEsE2Ok(cues);
}
function _M0FP25FZJJJ9cuesplice16render__captions(cues, format) {
  const is_vtt = _M0IP25FZJJJ9cuesplice13CaptionFormatPB2Eq5equal(format, 1);
  const sep = is_vtt ? "." : ",";
  const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  if (is_vtt) {
    const _p = "WEBVTT\n\n";
    out.val = `${out.val}${_p}`;
  }
  const _bind = cues.len;
  const _bind$2 = cues.buf;
  let _tmp = 0;
  while (true) {
    const index = _tmp;
    if (index < _bind) {
      const cue = _bind$2[index];
      if (!is_vtt) {
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        _M0MPB13StringBuilder13write__objectGiE(_string_builder, index + 1 | 0);
        const _p = "\n";
        _string_builder.val = `${_string_builder.val}${_p}`;
        const _p$2 = _string_builder.val;
        out.val = `${out.val}${_p$2}`;
      }
      const _p = _M0FP25FZJJJ9cuesplice5stamp(cue.start, sep);
      out.val = `${out.val}${_p}`;
      const _p$2 = " --> ";
      out.val = `${out.val}${_p$2}`;
      const _p$3 = _M0FP25FZJJJ9cuesplice5stamp(cue.end, sep);
      out.val = `${out.val}${_p$3}`;
      let _tmp$2;
      if (is_vtt) {
        const _p$4 = cue.settings;
        _tmp$2 = !(_p$4 === "");
      } else {
        _tmp$2 = false;
      }
      if (_tmp$2) {
        _M0IPB13StringBuilderPB6Logger11write__char(out, 32);
        const _p$4 = cue.settings;
        out.val = `${out.val}${_p$4}`;
      }
      _M0IPB13StringBuilderPB6Logger11write__char(out, 10);
      const _p$4 = cue.text;
      out.val = `${out.val}${_p$4}`;
      const _p$5 = "\n\n";
      out.val = `${out.val}${_p$5}`;
      _tmp = index + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out.val;
}
function _M0FP35FZJJJ9cuesplice3ffi7failure(message) {
  const _bind = [{ _0: "ok", _1: _M0DTPC14json4Json5False__ }, { _0: "error", _1: _M0FPC14json8to__jsonGsE(message) }];
  const _p = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 2), undefined);
  const reply = new _M0DTPC14json4Json6Object(_p);
  return _M0MPC14json4Json17stringify_2einner(reply, false, 0, undefined);
}
function _M0FP35FZJJJ9cuesplice3ffi12source__data(data) {
  if (data.length > 5242880) {
    return _M0FP35FZJJJ9cuesplice3ffi12source__dataN6constrS4136;
  }
  if (_M0MPC16string6String14contains__char(data, 0)) {
    return _M0FP35FZJJJ9cuesplice3ffi12source__dataN6constrS4137;
  }
  return _M0FP25FZJJJ9cuesplice15parse__captions(data);
}
function _M0FP35FZJJJ9cuesplice3ffi12parse__clock(value) {
  const _bind = _M0FP25FZJJJ9cuesplice12parse__clock(value);
  if (_bind.$tag === 1) {
    const _Ok = _bind;
    return _Ok._0;
  } else {
    return -1;
  }
}
function _M0FP35FZJJJ9cuesplice3ffi15inspect__source(source) {
  const _bind = _M0FP35FZJJJ9cuesplice3ffi12source__data(source);
  let cues;
  if (_bind.$tag === 1) {
    const _Ok = _bind;
    cues = _Ok._0;
  } else {
    const _Err = _bind;
    const _msg = _Err._0;
    return _M0FP35FZJJJ9cuesplice3ffi7failure(_msg);
  }
  let duration = 0;
  const _bind$2 = cues.len;
  const _bind$3 = cues.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const c = _bind$3[_];
      const _p = duration;
      const _p$2 = c.end;
      duration = _p > _p$2 ? _p : _p$2;
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$4 = [{ _0: "ok", _1: _M0DTPC14json4Json4True__ }, { _0: "cues", _1: _M0FPC14json8to__jsonGRPB5ArrayGRP25FZJJJ9cuesplice3CueEE(cues) }, { _0: "duration", _1: _M0FPC14json8to__jsonGiE(duration) }];
  const _p = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$4, 0, 3), undefined);
  const reply = new _M0DTPC14json4Json6Object(_p);
  return _M0MPC14json4Json17stringify_2einner(reply, false, 0, undefined);
}
function _M0FP35FZJJJ9cuesplice3ffi14compact__edits(source, gap, pad) {
  const _bind = _M0FP35FZJJJ9cuesplice3ffi12source__data(source);
  let cues;
  if (_bind.$tag === 1) {
    const _Ok = _bind;
    cues = _Ok._0;
  } else {
    const _Err = _bind;
    const _msg = _Err._0;
    return _M0FP35FZJJJ9cuesplice3ffi7failure(_msg);
  }
  const _bind$2 = _M0FP25FZJJJ9cuesplice15compact_2einner(cues, gap, pad);
  let cuts;
  if (_bind$2.$tag === 1) {
    const _Ok = _bind$2;
    cuts = _Ok._0;
  } else {
    const _Err = _bind$2;
    const _msg = _Err._0;
    return _M0FP35FZJJJ9cuesplice3ffi7failure(_msg);
  }
  const _bind$3 = [{ _0: "ok", _1: _M0DTPC14json4Json4True__ }, { _0: "clips", _1: _M0FPC14json8to__jsonGRPB5ArrayGRP25FZJJJ9cuesplice4ClipEE(cuts) }];
  const _p = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$3, 0, 2), undefined);
  const reply = new _M0DTPC14json4Json6Object(_p);
  return _M0MPC14json4Json17stringify_2einner(reply, false, 0, undefined);
}
function _M0FP35FZJJJ9cuesplice3ffi7conform(source, edits, threshold, format) {
  const _bind = _M0MP25FZJJJ9cuesplice13CaptionFormat5parse(format);
  let fmt;
  if (_bind.$tag === 1) {
    const _Ok = _bind;
    fmt = _Ok._0;
  } else {
    const _Err = _bind;
    const _msg = _Err._0;
    return _M0FP35FZJJJ9cuesplice3ffi7failure(_msg);
  }
  const _bind$2 = _M0FP25FZJJJ9cuesplice12parse__edits(edits);
  let clips;
  if (_bind$2.$tag === 1) {
    const _Ok = _bind$2;
    clips = _Ok._0;
  } else {
    const _Err = _bind$2;
    const _msg = _Err._0;
    return _M0FP35FZJJJ9cuesplice3ffi7failure(_msg);
  }
  const _bind$3 = _M0FP35FZJJJ9cuesplice3ffi12source__data(source);
  let cues;
  if (_bind$3.$tag === 1) {
    const _Ok = _bind$3;
    cues = _Ok._0;
  } else {
    const _Err = _bind$3;
    const _msg = _Err._0;
    return _M0FP35FZJJJ9cuesplice3ffi7failure(_msg);
  }
  const _bind$4 = _M0FP25FZJJJ9cuesplice14retime_2einner(cues, clips, threshold);
  let plan;
  if (_bind$4.$tag === 1) {
    const _Ok = _bind$4;
    plan = _Ok._0;
  } else {
    const _Err = _bind$4;
    const _msg = _Err._0;
    return _M0FP35FZJJJ9cuesplice3ffi7failure(_msg);
  }
  const summary = _M0MP25FZJJJ9cuesplice4Plan7summary(plan, cues.len);
  const _p = plan.pieces;
  const _p$2 = _M0MPC15array5Array20unsafe__make__uninitGRPC14json4JsonE(_p.len);
  const _p$3 = _p.len;
  const _p$4 = _p.buf;
  let _tmp = 0;
  while (true) {
    const _p$5 = _tmp;
    if (_p$5 < _p$3) {
      const _p$6 = _p$4[_p$5];
      const _p$7 = _p$6.cue;
      _p$2.buf[_p$5] = _p$7;
      _tmp = _p$5 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const subtitle = _M0FP25FZJJJ9cuesplice16render__captions(_p$2, fmt);
  const _tmp$2 = { _0: "ok", _1: _M0DTPC14json4Json4True__ };
  const _p$5 = undefined;
  const _bind$5 = [_tmp$2, { _0: "version", _1: new _M0DTPC14json4Json6Number(1, _p$5) }, { _0: "format", _1: _M0FPC14json8to__jsonGRP25FZJJJ9cuesplice13CaptionFormatE(fmt) }, { _0: "threshold", _1: _M0FPC14json8to__jsonGiE(threshold) }, { _0: "clips", _1: _M0FPC14json8to__jsonGRPB5ArrayGRP25FZJJJ9cuesplice4ClipEE(clips) }, { _0: "plan", _1: _M0FPC14json8to__jsonGRP25FZJJJ9cuesplice4PlanE(plan) }, { _0: "dropped", _1: _M0FPC14json8to__jsonGRPB5ArrayGiEE(summary.dropped) }, { _0: "repeated", _1: _M0FPC14json8to__jsonGiE(summary.repeated) }, { _0: "review", _1: _M0FPC14json8to__jsonGiE(summary.review) }, { _0: "subtitle", _1: _M0FPC14json8to__jsonGsE(subtitle) }];
  const _p$6 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$5, 0, 10), undefined);
  const reply = new _M0DTPC14json4Json6Object(_p$6);
  return _M0MPC14json4Json17stringify_2einner(reply, false, 0, undefined);
}
function _M0FP35FZJJJ9cuesplice3ffi15render__revised(source, edits, format, patches, anchors) {
  const _bind = _M0MP25FZJJJ9cuesplice13CaptionFormat5parse(format);
  let fmt;
  if (_bind.$tag === 1) {
    const _Ok = _bind;
    fmt = _Ok._0;
  } else {
    return _M0FP35FZJJJ9cuesplice3ffi7failure("未知字幕格式");
  }
  if (patches.length > 10485760) {
    return _M0FP35FZJJJ9cuesplice3ffi7failure("修订内容过多，请拆分项目");
  }
  let changes;
  let _try_err;
  _L: {
    _L$2: {
      const _bind$2 = _M0FPC14json13parse_2einner(new _M0TPC16string10StringView(patches, 0, patches.length), 128, false, false);
      let _tmp;
      if (_bind$2.$tag === 1) {
        const _ok = _bind$2;
        _tmp = _ok._0;
      } else {
        const _err = _bind$2;
        _try_err = _err._0;
        break _L$2;
      }
      const _bind$3 = _M0FPC14json10from__jsonGRPB5ArrayGUisEEE(_tmp, undefined);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        changes = _ok._0;
      } else {
        const _err = _bind$3;
        _try_err = _err._0;
        break _L$2;
      }
      break _L;
    }
    return _M0FP35FZJJJ9cuesplice3ffi7failure("修订数据格式不正确");
  }
  const _bind$2 = _M0FP35FZJJJ9cuesplice3ffi12source__data(source);
  let cues;
  if (_bind$2.$tag === 1) {
    const _Ok = _bind$2;
    cues = _Ok._0;
  } else {
    const _Err = _bind$2;
    const _e = _Err._0;
    return _M0FP35FZJJJ9cuesplice3ffi7failure(_e);
  }
  const _bind$3 = _M0FP25FZJJJ9cuesplice12parse__edits(edits);
  let clips;
  if (_bind$3.$tag === 1) {
    const _Ok = _bind$3;
    clips = _Ok._0;
  } else {
    const _Err = _bind$3;
    const _e = _Err._0;
    return _M0FP35FZJJJ9cuesplice3ffi7failure(_e);
  }
  const _bind$4 = _M0FP25FZJJJ9cuesplice14retime_2einner(cues, clips, 0);
  let plan;
  if (_bind$4.$tag === 1) {
    const _Ok = _bind$4;
    plan = _Ok._0;
  } else {
    const _Err = _bind$4;
    const _e = _Err._0;
    return _M0FP35FZJJJ9cuesplice3ffi7failure(_e);
  }
  const _bind$5 = _M0FP25FZJJJ9cuesplice18apply__corrections(plan, changes);
  let revised;
  if (_bind$5.$tag === 1) {
    const _Ok = _bind$5;
    revised = _Ok._0;
  } else {
    const _Err = _bind$5;
    const _e = _Err._0;
    return _M0FP35FZJJJ9cuesplice3ffi7failure(_e);
  }
  let out;
  if (anchors === undefined) {
    out = revised;
  } else {
    const _Some = anchors;
    const _raw = _Some;
    const _bind$6 = _M0FP25FZJJJ9cuesplice11sync__sheet(revised, _raw);
    if (_bind$6.$tag === 1) {
      const _Ok = _bind$6;
      out = _Ok._0;
    } else {
      const _Err = _bind$6;
      const _e = _Err._0;
      return _M0FP35FZJJJ9cuesplice3ffi7failure(_e);
    }
  }
  const _bind$6 = [{ _0: "ok", _1: _M0DTPC14json4Json4True__ }, { _0: "subtitle", _1: _M0FPC14json8to__jsonGsE(_M0FP25FZJJJ9cuesplice16render__captions(out, fmt)) }];
  const _p = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$6, 0, 2), undefined);
  const reply = new _M0DTPC14json4Json6Object(_p);
  return _M0MPC14json4Json17stringify_2einner(reply, false, 0, undefined);
}
function _M0FP35FZJJJ9cuesplice3ffi7correct(source, edits, format, patches) {
  return _M0FP35FZJJJ9cuesplice3ffi15render__revised(source, edits, format, patches, undefined);
}
function _M0FP35FZJJJ9cuesplice3ffi10sync__plan(source, edits, format, patches, anchors) {
  return _M0FP35FZJJJ9cuesplice3ffi15render__revised(source, edits, format, patches, anchors);
}
function _M0FP35FZJJJ9cuesplice3ffi7deliver(source, edits, threshold, patches, kind, cps) {
  if (patches.length > 10485760) {
    return _M0FP35FZJJJ9cuesplice3ffi7failure("修订内容过多，请拆分项目");
  }
  let changes;
  let _try_err;
  _L: {
    _L$2: {
      const _bind = _M0FPC14json13parse_2einner(new _M0TPC16string10StringView(patches, 0, patches.length), 128, false, false);
      let _tmp;
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _tmp = _ok._0;
      } else {
        const _err = _bind;
        _try_err = _err._0;
        break _L$2;
      }
      const _bind$2 = _M0FPC14json10from__jsonGRPB5ArrayGUisEEE(_tmp, undefined);
      if (_bind$2.$tag === 1) {
        const _ok = _bind$2;
        changes = _ok._0;
      } else {
        const _err = _bind$2;
        _try_err = _err._0;
        break _L$2;
      }
      break _L;
    }
    return _M0FP35FZJJJ9cuesplice3ffi7failure("修订数据格式不正确");
  }
  const _bind = _M0FP35FZJJJ9cuesplice3ffi12source__data(source);
  let cues;
  if (_bind.$tag === 1) {
    const _Ok = _bind;
    cues = _Ok._0;
  } else {
    const _Err = _bind;
    const _e = _Err._0;
    return _M0FP35FZJJJ9cuesplice3ffi7failure(_e);
  }
  const _bind$2 = _M0FP25FZJJJ9cuesplice12parse__edits(edits);
  let clips;
  if (_bind$2.$tag === 1) {
    const _Ok = _bind$2;
    clips = _Ok._0;
  } else {
    const _Err = _bind$2;
    const _e = _Err._0;
    return _M0FP35FZJJJ9cuesplice3ffi7failure(_e);
  }
  const _bind$3 = _M0FP25FZJJJ9cuesplice14retime_2einner(cues, clips, threshold);
  let plan;
  if (_bind$3.$tag === 1) {
    const _Ok = _bind$3;
    plan = _Ok._0;
  } else {
    const _Err = _bind$3;
    const _e = _Err._0;
    return _M0FP35FZJJJ9cuesplice3ffi7failure(_e);
  }
  const _bind$4 = _M0FP25FZJJJ9cuesplice18apply__corrections(plan, changes);
  let revised;
  if (_bind$4.$tag === 1) {
    const _Ok = _bind$4;
    revised = _Ok._0;
  } else {
    const _Err = _bind$4;
    const _e = _Err._0;
    return _M0FP35FZJJJ9cuesplice3ffi7failure(_e);
  }
  const _bind$5 = revised.len;
  const _bind$6 = revised.buf;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind$5) {
      const cue = _bind$6[i];
      const _bind$7 = plan.pieces;
      const _bind$8 = plan.pieces;
      if (i < 0 || i >= _bind$8.len) {
        $panic();
      }
      const _bind$9 = _bind$8.buf[i];
      const _bind$10 = new _M0TP25FZJJJ9cuesplice5Piece(cue, _bind$9.source, _bind$9.clip, _bind$9.flags);
      if (i < 0 || i >= _bind$7.len) {
        $panic();
      }
      _bind$7.buf[i] = _bind$10;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let body;
  switch (kind) {
    case "txt": {
      body = _M0FP25FZJJJ9cuesplice18render__transcript(revised);
      break;
    }
    case "ffmeta": {
      body = _M0FP25FZJJJ9cuesplice16render__chapters(plan);
      break;
    }
    case "md": {
      const _bind$7 = _M0FP25FZJJJ9cuesplice31render__quality__report_2einner(cues, clips, plan, cps);
      if (_bind$7.$tag === 1) {
        const _Ok = _bind$7;
        body = _Ok._0;
      } else {
        const _Err = _bind$7;
        const _e = _Err._0;
        return _M0FP35FZJJJ9cuesplice3ffi7failure(_e);
      }
      break;
    }
    default: {
      return _M0FP35FZJJJ9cuesplice3ffi7failure("未知交付格式");
    }
  }
  const _bind$8 = [{ _0: "ok", _1: _M0DTPC14json4Json4True__ }, { _0: "body", _1: _M0FPC14json8to__jsonGsE(body) }];
  const _p = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$8, 0, 2), undefined);
  const reply = new _M0DTPC14json4Json6Object(_p);
  return _M0MPC14json4Json17stringify_2einner(reply, false, 0, undefined);
}
function _M0FP35FZJJJ9cuesplice3ffi10sync__copy(source, anchors, format) {
  const _bind = _M0MP25FZJJJ9cuesplice13CaptionFormat5parse(format);
  let fmt;
  if (_bind.$tag === 1) {
    const _Ok = _bind;
    fmt = _Ok._0;
  } else {
    const _Err = _bind;
    const _e = _Err._0;
    return _M0FP35FZJJJ9cuesplice3ffi7failure(_e);
  }
  const _bind$2 = _M0FP35FZJJJ9cuesplice3ffi12source__data(source);
  let cues;
  if (_bind$2.$tag === 1) {
    const _Ok = _bind$2;
    cues = _Ok._0;
  } else {
    const _Err = _bind$2;
    const _e = _Err._0;
    return _M0FP35FZJJJ9cuesplice3ffi7failure(_e);
  }
  const _bind$3 = _M0FP25FZJJJ9cuesplice11sync__sheet(cues, anchors);
  let output;
  if (_bind$3.$tag === 1) {
    const _Ok = _bind$3;
    output = _Ok._0;
  } else {
    const _Err = _bind$3;
    const _e = _Err._0;
    return _M0FP35FZJJJ9cuesplice3ffi7failure(_e);
  }
  const _bind$4 = [{ _0: "ok", _1: _M0DTPC14json4Json4True__ }, { _0: "subtitle", _1: _M0FPC14json8to__jsonGsE(_M0FP25FZJJJ9cuesplice16render__captions(output, fmt)) }];
  const _p = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$4, 0, 2), undefined);
  const reply = new _M0DTPC14json4Json6Object(_p);
  return _M0MPC14json4Json17stringify_2einner(reply, false, 0, undefined);
}
exports.parseClock = _M0FP35FZJJJ9cuesplice3ffi12parse__clock;
exports.inspectSource = _M0FP35FZJJJ9cuesplice3ffi15inspect__source;
exports.compactEdits = _M0FP35FZJJJ9cuesplice3ffi14compact__edits;
exports.conform = _M0FP35FZJJJ9cuesplice3ffi7conform;
exports.correct = _M0FP35FZJJJ9cuesplice3ffi7correct;
exports.syncPlan = _M0FP35FZJJJ9cuesplice3ffi10sync__plan;
exports.deliver = _M0FP35FZJJJ9cuesplice3ffi7deliver;
exports.syncCopy = _M0FP35FZJJJ9cuesplice3ffi10sync__copy;

})(typeof module === "object" ? module.exports : (globalThis.CueSplice = {}));
