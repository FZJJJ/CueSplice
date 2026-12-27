// Generated from MoonBit sources by scripts/build.cjs. See docs/third-party for MoonBit core notices.
(function(exports){
var $reinterpret_view = new DataView(new ArrayBuffer(8));
function $i64_reinterpret_f64(a) {
  $reinterpret_view.setBigUint64(0, BigInt.asUintN(64, a), false);
  return $reinterpret_view.getFloat64(0, false);
}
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
function _M0DTPB6ResultGRPB5ArrayGRP29cuesplice4core3CueEsE3Err(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRPB5ArrayGRP29cuesplice4core3CueEsE3Err.prototype.$tag = 0;
function _M0DTPB6ResultGRPB5ArrayGRP29cuesplice4core3CueEsE2Ok(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRPB5ArrayGRP29cuesplice4core3CueEsE2Ok.prototype.$tag = 1;
function _M0DTPB6ResultGRPB5ArrayGRP29cuesplice4core4ClipEsE3Err(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRPB5ArrayGRP29cuesplice4core4ClipEsE3Err.prototype.$tag = 0;
function _M0DTPB6ResultGRPB5ArrayGRP29cuesplice4core4ClipEsE2Ok(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRPB5ArrayGRP29cuesplice4core4ClipEsE2Ok.prototype.$tag = 1;
function _M0DTPB6ResultGRP29cuesplice4core4PlansE3Err(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRP29cuesplice4core4PlansE3Err.prototype.$tag = 0;
function _M0DTPB6ResultGRP29cuesplice4core4PlansE2Ok(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRP29cuesplice4core4PlansE2Ok.prototype.$tag = 1;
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
function _M0TPB8MutLocalGiE(param0) {
  this.val = param0;
}
function $unsafe_make_string(a, b) {
  return String.fromCodePoint(b).repeat(a);
}
function $make_array_len_and_init(a, b) {
  const arr = new Array(a);
  arr.fill(b);
  return arr;
}
var _M0FPB13js__index__of = (s, start, end, p) => {
  if (end - start < p.length) return -1;
  if (end === s.length) return s.indexOf(p, start);
  const i = s.substring(start, end).indexOf(p);
  return i < 0 ? i : start + i;
};
var _M0FPB13js__substring = (s, start, end) => start === 0 && end === s.length ? s : s.substring(start, end);
var _M0FPB22js__code__unit__string = (c) => String.fromCharCode(c);
function _M0TPB5ArrayGRPC16string10StringViewE(param0, param1) {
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
function _M0TPB12MutArrayViewGRP29cuesplice4core11RetimeEventE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB5ArrayGRP29cuesplice4core3CueE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTPC14json4Json4Null() {}
_M0DTPC14json4Json4Null.prototype.$tag = 0;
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
var _M0MPC16bigint6BigInt9from__int = (x) => BigInt(x);
var _M0MPC16bigint6BigInt11compare__js = (x, y) => x < y ? -1 : x > y ? 1 : 0;
var _M0MPC16bigint6BigInt12op__add__ffi = (x, y) => x + y;
var _M0MPC16bigint6BigInt12op__mul__ffi = (x, y) => x * y;
var _M0MPC16bigint6BigInt12op__div__ffi = (x, y) => x / y;
var _M0MPC16bigint6BigInt12op__mod__ffi = (x, y) => x % y;
var _M0MPC16bigint6BigInt7to__int = (x) => Number(BigInt.asIntN(32, x));
function _M0TPB9ArrayViewGUsRPC14json4JsonEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0DTPB6ResultGURPB5ArrayGiERPB5ArrayGiEEsE3Err(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGURPB5ArrayGiERPB5ArrayGiEEsE3Err.prototype.$tag = 0;
function _M0DTPB6ResultGURPB5ArrayGiERPB5ArrayGiEEsE2Ok(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGURPB5ArrayGiERPB5ArrayGiEEsE2Ok.prototype.$tag = 1;
function _M0TP29cuesplice4core5Piece(param0, param1, param2, param3) {
  this.cue = param0;
  this.source = param1;
  this.clip = param2;
  this.flags = param3;
}
function _M0TP29cuesplice4core3Cue(param0, param1, param2, param3) {
  this.start = param0;
  this.end = param1;
  this.text = param2;
  this.settings = param3;
}
function _M0TPB5ArrayGRP29cuesplice4core11RetimeEventE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP29cuesplice4core11RetimeEvent(param0, param1, param2) {
  this.key = param0;
  this.is_cue = param1;
  this.index = param2;
}
function _M0TPB9ArrayViewGUiuEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB5ArrayGRP29cuesplice4core5PieceE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP29cuesplice4core4Plan(param0, param1) {
  this.pieces = param0;
  this.boundaries = param1;
}
function _M0TPB5ArrayGRP29cuesplice4core4ClipE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP29cuesplice4core4Clip(param0, param1, param2) {
  this.start = param0;
  this.end = param1;
  this.rate = param2;
}
var _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger = { method_0: _M0IPB13StringBuilderPB6Logger13write__string, method_1: _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE, method_2: _M0IPB13StringBuilderPB6Logger11write__view, method_3: _M0IPB13StringBuilderPB6Logger11write__char, method_4: _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE, method_5: _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE };
var _M0FPB18double__max__value = $i64_reinterpret_f64(9218868437227405311n);
var _M0FPB18double__min__value = $i64_reinterpret_f64(18442240474082181119n);
var _M0MPB4Iter4nextN6constrS326GUsRPC14json4JsonEE = 0;
var _M0MPB4Iter4nextN6constrS327GUsRPC14json4JsonEE = 0;
var _M0MPB4Iter4nextN6constrS342GcE = 0;
var _M0MPB4Iter4nextN6constrS343GcE = 0;
var _M0MPB4Iter4nextN6constrS350GiE = 0;
var _M0MPB4Iter4nextN6constrS351GiE = 0;
var _M0MPB4Iter4IterN6constrS360GUsRPC14json4JsonEE = 0;
var _M0MPB4Iter4IterN6constrS372GcE = 0;
var _M0MPB4Iter4IterN6constrS378GiE = 0;
var _M0MPC16string6String4trimN6recordS883 = new _M0TPC16string10StringView("\t\n\r ", 0, 4);
var _M0MPC16string10StringView4findN6constrS570 = 0;
var _M0FP29cuesplice4core14caption__clockN3badS1946 = new _M0DTPB6ResultGisE3Err("时间码格式错误或超出 00:00:00.000 至 99:59:59.999 范围");
var _M0FP29cuesplice4core14caption__clockN6recordS1947 = new _M0TPC16string10StringView(":", 0, 1);
var _M0FP29cuesplice4core14caption__clockN6constrS1948 = 46;
var _M0MPC16string10StringView4trimN6recordS842 = new _M0TPC16string10StringView("\t\n\r ", 0, 4);
var _M0FP29cuesplice4core26caption__markup__supportedN6recordS2252 = new _M0TPC16string10StringView("{\\", 0, 2);
var _M0FP29cuesplice4core26caption__markup__supportedN6recordS2253 = new _M0TPC16string10StringView("<", 0, 1);
var _M0FP29cuesplice4core26caption__markup__supportedN6recordS2254 = new _M0TPC16string10StringView(">", 0, 1);
var _M0FP29cuesplice4core26caption__markup__supportedN6recordS2255 = new _M0TPC16string10StringView(" ", 0, 1);
var _M0FP29cuesplice4core26caption__markup__supportedN6recordS2256 = new _M0TPC16string10StringView("\t", 0, 1);
var _M0MPC16string10StringView11trim__startN6recordS859 = new _M0TPC16string10StringView("\t\n\r ", 0, 4);
var _M0MPC16string10StringView9trim__endN6recordS876 = new _M0TPC16string10StringView("\t\n\r ", 0, 4);
var _M0FP29cuesplice4core12vtt__percentN6recordS2061 = new _M0TPC16string10StringView("%", 0, 1);
var _M0FP29cuesplice4core12vtt__percentN6recordS2062 = new _M0TPC16string10StringView(".", 0, 1);
var _M0FP29cuesplice4core12vtt__settingN6recordS2077 = new _M0TPC16string10StringView(",", 0, 1);
var _M0FP29cuesplice4core12vtt__settingN6recordS2078 = new _M0TPC16string10StringView("line", 0, 4);
var _M0FP29cuesplice4core12vtt__settingN6recordS2079 = new _M0TPC16string10StringView("position", 0, 8);
var _M0FP29cuesplice4core12vtt__settingN6recordS2080 = new _M0TPC16string10StringView("-", 0, 1);
var _M0FP29cuesplice4core12vtt__settingN6recordS2081 = new _M0TPC16string10StringView("auto", 0, 4);
var _M0FP29cuesplice4core13vtt__settingsN6recordS2188 = new _M0TPC16string10StringView("\t", 0, 1);
var _M0FP29cuesplice4core13vtt__settingsN6recordS2189 = new _M0TPC16string10StringView(" ", 0, 1);
var _M0FP29cuesplice4core13vtt__settingsN6recordS2190 = new _M0TPC16string10StringView(" ", 0, 1);
var _M0FP29cuesplice4core13vtt__settingsN6recordS2191 = new _M0TPC16string10StringView(":", 0, 1);
var _M0FP29cuesplice4core13vtt__settingsN6recordS2192 = new _M0TPC16string10StringView("region", 0, 6);
var _M0FP29cuesplice4core13vtt__settingsN6constrS2193 = new _M0DTPB6ResultGssE3Err("暂不支持 WebVTT 区域定位 REGION");
var _M0FP29cuesplice4core13vtt__settingsN6constrS2194 = new _M0DTPB6ResultGssE3Err("WebVTT 定位参数重复");
var _M0FP29cuesplice4core13vtt__settingsN6constrS2195 = new _M0DTPB6ResultGssE3Err("WebVTT 定位参数无效，仅支持 align、vertical、line、position、size");
var _M0FP29cuesplice4core13vtt__settingsN6constrS2196 = new _M0DTPB6ResultGssE3Err("WebVTT 定位参数缺少冒号");
var _M0FP29cuesplice4core15caption__timingN6recordS2209 = new _M0TPC16string10StringView("-->", 0, 3);
var _M0FP29cuesplice4core15caption__timingN6constrS2210 = new _M0DTPB6ResultGUiisEsE3Err("--> 两侧需要空格或制表符");
var _M0FP29cuesplice4core15caption__timingN6constrS2211 = new _M0DTPB6ResultGUiisEsE3Err("无法保留 SRT 时间码后的附加参数");
var _M0FP29cuesplice4core15caption__timingN6constrS2212 = new _M0DTPB6ResultGUiisEsE3Err("结束时间必须晚于开始时间");
var _M0FP29cuesplice4core15caption__timingN6constrS2213 = new _M0DTPB6ResultGUiisEsE3Err("缺少时间分隔符 -->");
var _M0FP29cuesplice4core15parse__captionsN6constrS2271 = new _M0DTPB6ResultGRPB5ArrayGRP29cuesplice4core3CueEsE3Err("字幕含空字符，请检查文件编码");
var _M0FP29cuesplice4core15parse__captionsN6recordS2272 = new _M0TPC16string10StringView("\r\n", 0, 2);
var _M0FP29cuesplice4core15parse__captionsN6recordS2273 = new _M0TPC16string10StringView("\n", 0, 1);
var _M0FP29cuesplice4core15parse__captionsN6recordS2274 = new _M0TPC16string10StringView("\r", 0, 1);
var _M0FP29cuesplice4core15parse__captionsN6recordS2275 = new _M0TPC16string10StringView("\n", 0, 1);
var _M0FP29cuesplice4core15parse__captionsN6recordS2276 = new _M0TPC16string10StringView("﻿", 0, 1);
var _M0FP29cuesplice4core15parse__captionsN6recordS2277 = new _M0TPC16string10StringView("\n", 0, 1);
var _M0FP29cuesplice4core15parse__captionsN6recordS2278 = new _M0TPC16string10StringView("WEBVTT", 0, 6);
var _M0FP29cuesplice4core15parse__captionsN6recordS2279 = new _M0TPC16string10StringView("WEBVTT ", 0, 7);
var _M0FP29cuesplice4core15parse__captionsN6recordS2280 = new _M0TPC16string10StringView("WEBVTT\t", 0, 7);
var _M0FP29cuesplice4core15parse__captionsN6recordS2281 = new _M0TPC16string10StringView("-->", 0, 3);
var _M0FP29cuesplice4core15parse__captionsN6recordS2282 = new _M0TPC16string10StringView("NOTE", 0, 4);
var _M0FP29cuesplice4core15parse__captionsN6recordS2283 = new _M0TPC16string10StringView("NOTE ", 0, 5);
var _M0FP29cuesplice4core15parse__captionsN6recordS2284 = new _M0TPC16string10StringView("NOTE\t", 0, 5);
var _M0FP29cuesplice4core15parse__captionsN6recordS2285 = new _M0TPC16string10StringView("-->", 0, 3);
var _M0FP29cuesplice4core15parse__captionsN6recordS2286 = new _M0TPC16string10StringView("-->", 0, 3);
var _M0FP29cuesplice4core15parse__captionsN6recordS2287 = new _M0TPC16string10StringView("STYLE", 0, 5);
var _M0FP29cuesplice4core15parse__captionsN6recordS2288 = new _M0TPC16string10StringView("REGION", 0, 6);
var _M0FP29cuesplice4core15parse__captionsN6recordS2289 = new _M0TPC16string10StringView("X-TIMESTAMP-MAP", 0, 15);
var _M0FP29cuesplice4core15parse__captionsN6recordS2290 = new _M0TPC16string10StringView("-->", 0, 3);
var _M0FP29cuesplice4core15parse__captionsN6recordS2291 = new _M0TPC16string10StringView("-->", 0, 3);
var _M0FP29cuesplice4core15parse__captionsN6constrS2292 = new _M0DTPB6ResultGRPB5ArrayGRP29cuesplice4core3CueEsE3Err("字幕数量超出 50000 条限制");
var _M0FP29cuesplice4core15parse__captionsN6constrS2293 = new _M0DTPB6ResultGRPB5ArrayGRP29cuesplice4core3CueEsE3Err("未找到字幕，请导入 SRT 或 WebVTT 文件");
var _M0FP29cuesplice4core12source__dataN6constrS2358 = new _M0DTPB6ResultGRPB5ArrayGRP29cuesplice4core3CueEsE3Err("原字幕过大，请拆分为 5 MB 内的文件");
var _M0FP29cuesplice4core12source__dataN6constrS2359 = new _M0DTPB6ResultGRPB5ArrayGRP29cuesplice4core3CueEsE3Err("请转存为 UTF-8 字幕后再试");
var _M0FPB4seed = _M0FPB12random__seed();
var _M0FP29cuesplice4core7compactN6constrS2035 = new _M0DTPB6ResultGRPB5ArrayGRP29cuesplice4core4ClipEsE3Err("空白阈值需在 1 至 60000 毫秒内，且大于两侧留白之和");
var _M0FP29cuesplice4core7compactN6constrS2036 = new _M0DTPB6ResultGRPB5ArrayGRP29cuesplice4core4ClipEsE3Err("原字幕为空");
var _M0FP29cuesplice4core7compactN6constrS2037 = new _M0DTPB6ResultGRPB5ArrayGRP29cuesplice4core4ClipEsE3Err("将生成超过 500 个片段，请增大空白阈值");
var _M0FP29cuesplice4core6retimeN6constrS1854 = new _M0DTPB6ResultGRP29cuesplice4core4PlansE3Err("最短字幕时长须在 0 至 359999999 毫秒内");
var _M0FP29cuesplice4core6retimeN6constrS1855 = new _M0DTPB6ResultGRP29cuesplice4core4PlansE3Err("请至少提供一个剪辑片段");
var _M0FP29cuesplice4core6retimeN6constrS1856 = new _M0DTPB6ResultGRP29cuesplice4core4PlansE3Err("输出字幕超过 100000 条，请减少重复片段或拆分项目");
var _M0FP29cuesplice4core6retimeN6constrS1857 = new _M0DTPB6ResultGRP29cuesplice4core4PlansE3Err("输出字幕文字与设置合计超过 10000000 个 UTF-16 单元，请减少重复片段或拆分项目");
var _M0FP29cuesplice4core12parse__editsN6constrS2000 = new _M0DTPB6ResultGRPB5ArrayGRP29cuesplice4core4ClipEsE3Err("剪辑清单超过 256 Ki 个字符");
var _M0FP29cuesplice4core12parse__editsN6recordS2001 = new _M0TPC16string10StringView("﻿", 0, 1);
var _M0FP29cuesplice4core12parse__editsN6recordS2002 = new _M0TPC16string10StringView("\n", 0, 1);
var _M0FP29cuesplice4core12parse__editsN6recordS2003 = new _M0TPC16string10StringView("#", 0, 1);
var _M0FP29cuesplice4core12parse__editsN6constrS2004 = new _M0DTPB6ResultGRPB5ArrayGRP29cuesplice4core4ClipEsE3Err("请把剪辑清单拆分到每份 500 段以内");
var _M0FP29cuesplice4core12parse__editsN6recordS2005 = new _M0TPC16string10StringView("\t", 0, 1);
var _M0FP29cuesplice4core12parse__editsN6recordS2006 = new _M0TPC16string10StringView(" ", 0, 1);
var _M0FP29cuesplice4core12parse__editsN6recordS2007 = new _M0TPC16string10StringView(" ", 0, 1);
var _M0FP29cuesplice4core12parse__editsN6constrS2008 = new _M0DTPB6ResultGRPB5ArrayGRP29cuesplice4core4ClipEsE3Err("请至少保留一段剪辑");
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
function _M0MPB18UninitializedArray12unsafe__blitGRPC16string10StringViewE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRPC16string10StringViewEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray12unsafe__blitGiE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGiEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGRPC16string10StringViewE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGRPC16string10StringViewE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGiE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGiE(dst, dst_offset, src, src_offset, blit_len);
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
function _M0MPB18UninitializedArray23make__and__blit_2einnerGRPC16string10StringViewE(src, allocate_len, len, src_offset, dst_offset) {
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
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGRPC16string10StringViewE(src, allocate_len, src_offset, dst_offset, len);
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
function _M0MPC14byte4Byte7to__hexN14to__hex__digitS276(i) {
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
  _M0IPB13StringBuilderPB6Logger11write__char(_self, _M0MPC14byte4Byte7to__hexN14to__hex__digitS276((b / 16 | 0) & 255));
  _M0IPB13StringBuilderPB6Logger11write__char(_self, _M0MPC14byte4Byte7to__hexN14to__hex__digitS276((b % 16 | 0) & 255));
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
function _M0IP016_24default__implPB2Eq10not__equalGRP29cuesplice4core11ClockSyntaxE(x, y) {
  return !_M0IP29cuesplice4core11ClockSyntaxPB2Eq5equal(x, y);
}
function _M0IP016_24default__implPB2Eq10not__equalGOcE(x, y) {
  return !_M0IPC16option6OptionPB2Eq5equalGcE(x, y);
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
    self.size_hint = _M0MPB4Iter4nextN6constrS327GUsRPC14json4JsonEE;
  } else {
    if (_bind === undefined) {
    } else {
      const _Some = _bind;
      const _n = _Some;
      self.size_hint = _n > 0 ? _n - 1 | 0 : _M0MPB4Iter4nextN6constrS326GUsRPC14json4JsonEE;
    }
  }
  return result;
}
function _M0MPB4Iter4nextGcE(self) {
  const _func = self.f;
  const result = _func();
  const _bind = self.size_hint;
  if (result === -1) {
    self.size_hint = _M0MPB4Iter4nextN6constrS343GcE;
  } else {
    if (_bind === undefined) {
    } else {
      const _Some = _bind;
      const _n = _Some;
      self.size_hint = _n > 0 ? _n - 1 | 0 : _M0MPB4Iter4nextN6constrS342GcE;
    }
  }
  return result;
}
function _M0MPB4Iter4nextGiE(self) {
  const _func = self.f;
  const result = _func();
  const _bind = self.size_hint;
  if (result === undefined) {
    self.size_hint = _M0MPB4Iter4nextN6constrS351GiE;
  } else {
    if (_bind === undefined) {
    } else {
      const _Some = _bind;
      const _n = _Some;
      self.size_hint = _n > 0 ? _n - 1 | 0 : _M0MPB4Iter4nextN6constrS350GiE;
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
    size_hint$2 = _n > 0 ? _n : _M0MPB4Iter4IterN6constrS360GUsRPC14json4JsonEE;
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
    size_hint$2 = _n > 0 ? _n : _M0MPB4Iter4IterN6constrS372GcE;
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
    size_hint$2 = _n > 0 ? _n : _M0MPB4Iter4IterN6constrS378GiE;
  }
  return new _M0TPB4IterGiE(f, size_hint$2);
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
      return _M0MPC16string10StringView4findN6constrS570;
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
function _M0MPC15array5Array13Array_2einnerGRPC16string10StringViewE(capacity) {
  return capacity >= 0 ? (capacity === 0 ? new _M0TPB5ArrayGRPC16string10StringViewE([], 0) : new _M0TPB5ArrayGRPC16string10StringViewE(new Array(capacity), 0)) : $panic("capacity must be non-negative");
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
function _M0MPC15array5Array8capacityGRPC16string10StringViewE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array8capacityGiE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array14resize__bufferGRPC16string10StringViewE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGRPC16string10StringViewE(old_buf, new_capacity, copy_len, 0, 0);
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
function _M0MPC15array5Array7reallocGRPC16string10StringViewE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGRPC16string10StringViewE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGRPC16string10StringViewE(self, new_cap);
}
function _M0MPC15array5Array7reallocGiE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGiE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGiE(self, new_cap);
}
function _M0MPC15array5Array4pushGRPC16string10StringViewE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGRPC16string10StringViewE(self, self.len + 1 | 0);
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
    chars = _M0MPC16string10StringView4trimN6recordS842;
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
    chars = _M0MPC16string10StringView11trim__startN6recordS859;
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
    chars = _M0MPC16string10StringView9trim__endN6recordS876;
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
    chars = _M0MPC16string6String4trimN6recordS883;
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
function _M0MPB4Iter9to__arrayGRPC16string10StringViewE(self) {
  const _bind = self.size_hint;
  let result;
  if (_bind === undefined) {
    result = new _M0TPB5ArrayGRPC16string10StringViewE([], 0);
  } else {
    const _Some = _bind;
    const _n = _Some;
    result = _M0MPC15array5Array13Array_2einnerGRPC16string10StringViewE(_n);
  }
  while (true) {
    const _bind$2 = _M0MPB4Iter4nextGUsRPC14json4JsonEE(self);
    if (_bind$2 === undefined) {
      break;
    } else {
      const _Some = _bind$2;
      const _x = _Some;
      _M0MPC15array5Array4pushGRPC16string10StringViewE(result, _x);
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
function _M0IPC13int3IntPB4Show10to__string(self) {
  return _M0MPC13int3Int18to__string_2einner(self, 10);
}
function _M0MPC15array5Array20unsafe__make__uninitGRPC14json4JsonE(len) {
  return new _M0TPB5ArrayGRPC14json4JsonE(new Array(len), len);
}
function _M0MPC15array5Array20unsafe__make__uninitGiE(len) {
  return new _M0TPB5ArrayGiE(new Array(len), len);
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
function _M0MPC16option6Option10unwrap__orGiE(self, default$$) {
  if (self === undefined) {
    return default$$;
  } else {
    const _Some = self;
    const _t = _Some;
    return _t;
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
function _M0IPC16double6DoublePB4Show10to__string(self) {
  return String(self);
}
function _M0MPC15array12MutArrayView4swapGRP29cuesplice4core11RetimeEventE(arr, i, j) {
  const temp = arr.buf[arr.start + i | 0];
  arr.buf[arr.start + i | 0] = arr.buf[arr.start + j | 0];
  arr.buf[arr.start + j | 0] = temp;
}
function _M0MPC15array12MutArrayView5sliceGRP29cuesplice4core11RetimeEventE(arr, start, end) {
  const _bind = arr.end - arr.start | 0;
  if (start < 0 || (start > end || end > _bind)) {
    $panic();
  }
  return new _M0TPB12MutArrayViewGRP29cuesplice4core11RetimeEventE(arr.buf, start + arr.start | 0, end + arr.start | 0);
}
function _M0MPC15array12MutArrayView14rev__in__placeGRP29cuesplice4core11RetimeEventE(arr) {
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
function _M0FPB23fixed__bubble__sort__byGRP29cuesplice4core11RetimeEventE(arr, cmp) {
  const _bind = arr.end - arr.start | 0;
  let _tmp = 1;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      let _tmp$2 = i;
      while (true) {
        const j = _tmp$2;
        if (j > 0 && cmp(arr.buf[arr.start + (j - 1 | 0) | 0], arr.buf[arr.start + j | 0]) > 0) {
          _M0MPC15array12MutArrayView4swapGRP29cuesplice4core11RetimeEventE(arr, j, j - 1 | 0);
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
function _M0FPB24fixed__choose__pivot__byN7sort__2S1326GRP29cuesplice4core11RetimeEventE(arr, cmp, swaps, a, b) {
  if (cmp(arr.buf[arr.start + a | 0], arr.buf[arr.start + b | 0]) > 0) {
    _M0MPC15array12MutArrayView4swapGRP29cuesplice4core11RetimeEventE(arr, a, b);
    swaps.val = swaps.val + 1 | 0;
    return;
  } else {
    return;
  }
}
function _M0FPB24fixed__choose__pivot__byN7sort__3S1327GRP29cuesplice4core11RetimeEventE(arr, cmp, swaps, a, b, c) {
  _M0FPB24fixed__choose__pivot__byN7sort__2S1326GRP29cuesplice4core11RetimeEventE(arr, cmp, swaps, a, b);
  _M0FPB24fixed__choose__pivot__byN7sort__2S1326GRP29cuesplice4core11RetimeEventE(arr, cmp, swaps, b, c);
  _M0FPB24fixed__choose__pivot__byN7sort__2S1326GRP29cuesplice4core11RetimeEventE(arr, cmp, swaps, a, b);
}
function _M0FPB24fixed__choose__pivot__byGRP29cuesplice4core11RetimeEventE(arr, cmp) {
  const len = arr.end - arr.start | 0;
  const swaps = new _M0TPB8MutLocalGiE(0);
  const b = Math.imul(len / 4 | 0, 2) | 0;
  if (len >= 8) {
    const a = Math.imul(len / 4 | 0, 1) | 0;
    const c = Math.imul(len / 4 | 0, 3) | 0;
    if (len > 50) {
      _M0FPB24fixed__choose__pivot__byN7sort__3S1327GRP29cuesplice4core11RetimeEventE(arr, cmp, swaps, a - 1 | 0, a, a + 1 | 0);
      _M0FPB24fixed__choose__pivot__byN7sort__3S1327GRP29cuesplice4core11RetimeEventE(arr, cmp, swaps, b - 1 | 0, b, b + 1 | 0);
      _M0FPB24fixed__choose__pivot__byN7sort__3S1327GRP29cuesplice4core11RetimeEventE(arr, cmp, swaps, c - 1 | 0, c, c + 1 | 0);
    }
    _M0FPB24fixed__choose__pivot__byN7sort__3S1327GRP29cuesplice4core11RetimeEventE(arr, cmp, swaps, a, b, c);
  }
  if (swaps.val === 12) {
    _M0MPC15array12MutArrayView14rev__in__placeGRP29cuesplice4core11RetimeEventE(arr);
    return { _0: (len - b | 0) - 1 | 0, _1: true };
  } else {
    return { _0: b, _1: swaps.val === 0 };
  }
}
function _M0FPB21fixed__sift__down__byGRP29cuesplice4core11RetimeEventE(arr, index, cmp) {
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
      _M0MPC15array12MutArrayView4swapGRP29cuesplice4core11RetimeEventE(arr, index$2, child);
      _tmp = child;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB21fixed__heap__sort__byGRP29cuesplice4core11RetimeEventE(arr, cmp) {
  const len = arr.end - arr.start | 0;
  const _bind = len / 2 | 0;
  let _tmp = _bind - 1 | 0;
  let _tmp$2 = _bind > 0;
  while (true) {
    const i = _tmp;
    const _more = _tmp$2;
    if (_more) {
      _M0FPB21fixed__sift__down__byGRP29cuesplice4core11RetimeEventE(arr, i, cmp);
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
      _M0MPC15array12MutArrayView4swapGRP29cuesplice4core11RetimeEventE(arr, 0, i);
      _M0FPB21fixed__sift__down__byGRP29cuesplice4core11RetimeEventE(_M0MPC15array12MutArrayView5sliceGRP29cuesplice4core11RetimeEventE(arr, 0, i), 0, cmp);
      _tmp$3 = i - 1 | 0;
      _tmp$4 = i > 1;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB20fixed__partition__byGRP29cuesplice4core11RetimeEventE(arr, cmp, pivot_index) {
  _M0MPC15array12MutArrayView4swapGRP29cuesplice4core11RetimeEventE(arr, pivot_index, (arr.end - arr.start | 0) - 1 | 0);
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
          _M0MPC15array12MutArrayView4swapGRP29cuesplice4core11RetimeEventE(arr, i, j);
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
      _M0MPC15array12MutArrayView4swapGRP29cuesplice4core11RetimeEventE(arr, i, (arr.end - arr.start | 0) - 1 | 0);
      return { _0: i, _1: partitioned };
    }
  }
}
function _M0FPB28fixed__try__bubble__sort__byGRP29cuesplice4core11RetimeEventE(arr, cmp) {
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
          _M0MPC15array12MutArrayView4swapGRP29cuesplice4core11RetimeEventE(arr, j, j - 1 | 0);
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
function _M0FPB22fixed__quick__sort__byGRP29cuesplice4core11RetimeEventE(arr, cmp, pred, limit) {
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
        _M0FPB23fixed__bubble__sort__byGRP29cuesplice4core11RetimeEventE(arr$2, cmp);
      }
      return undefined;
    }
    if (limit$2 === 0) {
      _M0FPB21fixed__heap__sort__byGRP29cuesplice4core11RetimeEventE(arr$2, cmp);
      return undefined;
    }
    const _bind = _M0FPB24fixed__choose__pivot__byGRP29cuesplice4core11RetimeEventE(arr$2, cmp);
    const _pivot_index = _bind._0;
    const _likely_sorted = _bind._1;
    if (was_partitioned && (balanced && _likely_sorted)) {
      if (_M0FPB28fixed__try__bubble__sort__byGRP29cuesplice4core11RetimeEventE(arr$2, cmp)) {
        return undefined;
      }
    }
    const _bind$2 = _M0FPB20fixed__partition__byGRP29cuesplice4core11RetimeEventE(arr$2, cmp, _pivot_index);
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
        _tmp$2 = _M0MPC15array12MutArrayView5sliceGRP29cuesplice4core11RetimeEventE(arr$2, i, len);
        _tmp$4 = _partitioned;
        _tmp$5 = balanced$2;
        continue;
      }
    }
    const left = _M0MPC15array12MutArrayView5sliceGRP29cuesplice4core11RetimeEventE(arr$2, 0, _pivot);
    const right = _M0MPC15array12MutArrayView5sliceGRP29cuesplice4core11RetimeEventE(arr$2, _pivot + 1 | 0, len);
    if ((left.end - left.start | 0) < (right.end - right.start | 0)) {
      _M0FPB22fixed__quick__sort__byGRP29cuesplice4core11RetimeEventE(left, cmp, pred$2, limit$3);
      _tmp = limit$3;
      _tmp$2 = right;
      _tmp$3 = arr$2.buf[arr$2.start + _pivot | 0];
      _tmp$4 = _partitioned;
      _tmp$5 = balanced$2;
      continue;
    } else {
      _M0FPB22fixed__quick__sort__byGRP29cuesplice4core11RetimeEventE(right, cmp, arr$2.buf[arr$2.start + _pivot | 0], limit$3);
      _tmp = limit$3;
      _tmp$2 = left;
      _tmp$4 = _partitioned;
      _tmp$5 = balanced$2;
      continue;
    }
  }
}
function _M0MPC15array12MutArrayView8sort__byGRP29cuesplice4core11RetimeEventE(self, cmp) {
  _M0FPB22fixed__quick__sort__byGRP29cuesplice4core11RetimeEventE(self, cmp, undefined, _M0FPB17fixed__get__limit(self.end - self.start | 0));
}
function _M0MPC15array5Array8sort__byGRP29cuesplice4core11RetimeEventE(self, cmp) {
  const _bind = self.len;
  _M0MPC15array12MutArrayView8sort__byGRP29cuesplice4core11RetimeEventE(new _M0TPB12MutArrayViewGRP29cuesplice4core11RetimeEventE(self.buf, 0, _bind), cmp);
}
function _M0MPC15array5Array12unsafe__blitGRP29cuesplice4core3CueE(dst, dst_offset, src, src_offset, len) {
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
function _M0MPC15array5Array4copyGRP29cuesplice4core3CueE(self) {
  const len = self.len;
  if (len === 0) {
    return new _M0TPB5ArrayGRP29cuesplice4core3CueE([], 0);
  }
  const arr = _M0MPC15array5Array20unsafe__make__uninitGRPC14json4JsonE(len);
  _M0MPC15array5Array12unsafe__blitGRP29cuesplice4core3CueE(arr, 0, self, 0, len);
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
function _M0MPC14json4Json4JsonGdE(value) {
  return _M0IPC16double6DoublePC14json6ToJson8to__json(value);
}
function _M0FPC14json8to__jsonGsE(value) {
  return new _M0DTPC14json4Json6String(value);
}
function _M0FPC14json8to__jsonGiE(value) {
  return _M0IPC13int3IntPC14json6ToJson8to__json(value);
}
function _M0FPC14json8to__jsonGRPB5ArrayGiEE(value) {
  return _M0IPC15array5ArrayPC14json6ToJson8to__jsonGiE(value);
}
function _M0FPC14json8to__jsonGRP29cuesplice4core4PlanE(value) {
  return _M0IP29cuesplice4core4PlanPC14json6ToJson8to__json(value);
}
function _M0FPC14json8to__jsonGRPB5ArrayGRP29cuesplice4core3CueEE(value) {
  return _M0IPC15array5ArrayPC14json6ToJson8to__jsonGRP29cuesplice4core3CueE(value);
}
function _M0FPC14json8to__jsonGRPB5ArrayGRP29cuesplice4core4ClipEE(value) {
  return _M0IPC15array5ArrayPC14json6ToJson8to__jsonGRP29cuesplice4core4ClipE(value);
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
function _M0IPC15array5ArrayPC14json6ToJson8to__jsonGsE(self) {
  const _p = _M0MPC15array5Array20unsafe__make__uninitGRPC14json4JsonE(self.len);
  const _p$2 = self.len;
  const _p$3 = self.buf;
  let _tmp = 0;
  while (true) {
    const _p$4 = _tmp;
    if (_p$4 < _p$2) {
      const _p$5 = _p$3[_p$4];
      const _p$6 = new _M0DTPC14json4Json6String(_p$5);
      _p.buf[_p$4] = _p$6;
      _tmp = _p$4 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC14json4Json5Array(_p);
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
function _M0IPC15array5ArrayPC14json6ToJson8to__jsonGRP29cuesplice4core3CueE(self) {
  const _p = _M0MPC15array5Array20unsafe__make__uninitGRPC14json4JsonE(self.len);
  const _p$2 = self.len;
  const _p$3 = self.buf;
  let _tmp = 0;
  while (true) {
    const _p$4 = _tmp;
    if (_p$4 < _p$2) {
      const _p$5 = _p$3[_p$4];
      const _p$6 = _M0IP29cuesplice4core3CuePC14json6ToJson8to__json(_p$5);
      _p.buf[_p$4] = _p$6;
      _tmp = _p$4 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC14json4Json5Array(_p);
}
function _M0IPC15array5ArrayPC14json6ToJson8to__jsonGRP29cuesplice4core4ClipE(self) {
  const _p = _M0MPC15array5Array20unsafe__make__uninitGRPC14json4JsonE(self.len);
  const _p$2 = self.len;
  const _p$3 = self.buf;
  let _tmp = 0;
  while (true) {
    const _p$4 = _tmp;
    if (_p$4 < _p$2) {
      const _p$5 = _p$3[_p$4];
      const _p$6 = _M0IP29cuesplice4core4ClipPC14json6ToJson8to__json(_p$5);
      _p.buf[_p$4] = _p$6;
      _tmp = _p$4 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC14json4Json5Array(_p);
}
function _M0IPC15array5ArrayPC14json6ToJson8to__jsonGRP29cuesplice4core5PieceE(self) {
  const _p = _M0MPC15array5Array20unsafe__make__uninitGRPC14json4JsonE(self.len);
  const _p$2 = self.len;
  const _p$3 = self.buf;
  let _tmp = 0;
  while (true) {
    const _p$4 = _tmp;
    if (_p$4 < _p$2) {
      const _p$5 = _p$3[_p$4];
      const _p$6 = _M0IP29cuesplice4core5PiecePC14json6ToJson8to__json(_p$5);
      _p.buf[_p$4] = _p$6;
      _tmp = _p$4 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC14json4Json5Array(_p);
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
        _M0MPC15array5Array4pushGRPC16string10StringViewE(cache, `${_last}${_M0MPC16string6String6repeat(" ", indent)}`);
      } else {
        _M0MPC15array5Array4pushGRPC16string10StringViewE(cache, "\n");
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
            _M0MPC15array5Array4pushGRPC16string10StringViewE(stack, new _M0DTPC14json10WriteFrame6Object(_M0MPB3Map4iterGsRPC14json4JsonE(_members), true));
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
            _M0MPC15array5Array4pushGRPC16string10StringViewE(stack, new _M0DTPC14json10WriteFrame5Array(_arr, 0));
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
function _M0IP29cuesplice4core11ClockSyntaxPB2Eq5equal(_x_261, _x_262) {
  switch (_x_261) {
    case 0: {
      if (_x_262 === 0) {
        return true;
      } else {
        return false;
      }
    }
    case 1: {
      if (_x_262 === 1) {
        return true;
      } else {
        return false;
      }
    }
    default: {
      if (_x_262 === 2) {
        return true;
      } else {
        return false;
      }
    }
  }
}
function _M0IP29cuesplice4core5PiecePC14json6ToJson8to__json(_x_258) {
  const _bind = [];
  const $36$map = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 0), undefined);
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "cue", _M0IP29cuesplice4core3CuePC14json6ToJson8to__json(_x_258.cue));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "source", _M0IPC13int3IntPC14json6ToJson8to__json(_x_258.source));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "clip", _M0IPC13int3IntPC14json6ToJson8to__json(_x_258.clip));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "flags", _M0IPC15array5ArrayPC14json6ToJson8to__jsonGsE(_x_258.flags));
  return new _M0DTPC14json4Json6Object($36$map);
}
function _M0IP29cuesplice4core4PlanPC14json6ToJson8to__json(_x_255) {
  const _bind = [];
  const $36$map = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 0), undefined);
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "pieces", _M0IPC15array5ArrayPC14json6ToJson8to__jsonGRP29cuesplice4core5PieceE(_x_255.pieces));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "boundaries", _M0IPC15array5ArrayPC14json6ToJson8to__jsonGiE(_x_255.boundaries));
  return new _M0DTPC14json4Json6Object($36$map);
}
function _M0IP29cuesplice4core3CuePC14json6ToJson8to__json(_x_252) {
  const _bind = [];
  const $36$map = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 0), undefined);
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "start", _M0IPC13int3IntPC14json6ToJson8to__json(_x_252.start));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "end", _M0IPC13int3IntPC14json6ToJson8to__json(_x_252.end));
  const _p = _x_252.text;
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "text", new _M0DTPC14json4Json6String(_p));
  const _p$2 = _x_252.settings;
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "settings", new _M0DTPC14json4Json6String(_p$2));
  return new _M0DTPC14json4Json6Object($36$map);
}
function _M0IP29cuesplice4core4ClipPC14json6ToJson8to__json(_x_249) {
  const _bind = [];
  const $36$map = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 0), undefined);
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "start", _M0IPC13int3IntPC14json6ToJson8to__json(_x_249.start));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "end", _M0IPC13int3IntPC14json6ToJson8to__json(_x_249.end));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "rate", _M0IPC13int3IntPC14json6ToJson8to__json(_x_249.rate));
  return new _M0DTPC14json4Json6Object($36$map);
}
function _M0FP29cuesplice4core13retime__clock(clips) {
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
function _M0FP29cuesplice4core14retime__offset(delta, rate, bias) {
  return (Math.imul(delta / rate | 0, 1000) | 0) + (((Math.imul(delta % rate | 0, 1000) | 0) + bias | 0) / rate | 0) | 0;
}
function _M0FP29cuesplice4core13retime__piece(src, source, cut, clip, boundaries, bias, min_ms) {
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
  const _p$5 = origin + _M0FP29cuesplice4core14retime__offset(lo, cut.rate, bias) | 0;
  const _bind = clip + 1 | 0;
  if (_bind < 0 || _bind >= boundaries.len) {
    $panic();
  }
  const _p$6 = boundaries.buf[_bind] - 1 | 0;
  const start = _p$5 < _p$6 ? _p$5 : _p$6;
  const _p$7 = origin + _M0FP29cuesplice4core14retime__offset(hi, cut.rate, bias) | 0;
  const _p$8 = start + 1 | 0;
  const end = _p$7 > _p$8 ? _p$7 : _p$8;
  const flags = new _M0TPB5ArrayGsE([], 0);
  if (src.start < cut.start) {
    _M0MPC15array5Array4pushGRPC16string10StringViewE(flags, "left");
  }
  if (src.end > cut.end) {
    _M0MPC15array5Array4pushGRPC16string10StringViewE(flags, "right");
  }
  if ((end - start | 0) < min_ms) {
    _M0MPC15array5Array4pushGRPC16string10StringViewE(flags, "short");
  }
  return new _M0TP29cuesplice4core5Piece(new _M0TP29cuesplice4core3Cue(start, end, src.text, src.settings), source, clip, flags);
}
function _M0FP29cuesplice4core6retime(cues, clips, min_ms) {
  if (min_ms < 0 || min_ms > 359999999) {
    return _M0FP29cuesplice4core6retimeN6constrS1854;
  }
  if (clips.len === 0) {
    return _M0FP29cuesplice4core6retimeN6constrS1855;
  }
  const _bind = _M0FP29cuesplice4core13retime__clock(clips);
  let _bind$2;
  if (_bind.$tag === 1) {
    const _Ok = _bind;
    _bind$2 = _Ok._0;
  } else {
    const _Err = _bind;
    const _msg = _Err._0;
    return new _M0DTPB6ResultGRP29cuesplice4core4PlansE3Err(_msg);
  }
  const _boundaries = _bind$2._0;
  const _bias = _bind$2._1;
  const events = new _M0TPB5ArrayGRP29cuesplice4core11RetimeEventE([], 0);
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
        return new _M0DTPB6ResultGRP29cuesplice4core4PlansE3Err(_string_builder.val);
      }
      _M0MPC15array5Array4pushGRPC16string10StringViewE(events, new _M0TP29cuesplice4core11RetimeEvent((Math.imul(2, cue.start) | 0) + 1 | 0, true, i));
      _M0MPC15array5Array4pushGRPC16string10StringViewE(events, new _M0TP29cuesplice4core11RetimeEvent(Math.imul(2, cue.end) | 0, true, i));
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
        _M0MPC15array5Array4pushGRPC16string10StringViewE(events, new _M0TP29cuesplice4core11RetimeEvent((Math.imul(2, cut.start) | 0) + 1 | 0, false, i));
        _M0MPC15array5Array4pushGRPC16string10StringViewE(events, new _M0TP29cuesplice4core11RetimeEvent(Math.imul(2, cut.end) | 0, false, i));
      }
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0MPC15array5Array8sort__byGRP29cuesplice4core11RetimeEventE(events, (a, b) => a.key - b.key | 0);
  const _bind$7 = [];
  const active_cues = _M0MPB3Map3MapGiuE(new _M0TPB9ArrayViewGUiuEE(_bind$7, 0, 0), undefined);
  const _bind$8 = [];
  const active_cuts = _M0MPB3Map3MapGiuE(new _M0TPB9ArrayViewGUiuEE(_bind$8, 0, 0), undefined);
  const pieces = new _M0TPB5ArrayGRP29cuesplice4core5PieceE([], 0);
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
          return _M0FP29cuesplice4core6retimeN6constrS1856;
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
              return _M0FP29cuesplice4core6retimeN6constrS1857;
            }
            remaining = remaining - src.settings.length | 0;
            if (clip < 0 || clip >= clips.len) {
              $panic();
            }
            const _tmp$4 = clips.buf[clip];
            if (clip < 0 || clip >= _bias.len) {
              $panic();
            }
            _M0MPC15array5Array4pushGRPC16string10StringViewE(pieces, _M0FP29cuesplice4core13retime__piece(src, source, _tmp$4, clip, _boundaries, _bias.buf[clip], min_ms));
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
  _M0MPC15array5Array8sort__byGRP29cuesplice4core11RetimeEventE(pieces, (a, b) => {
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
        _M0MPC15array5Array4pushGRPC16string10StringViewE(p.flags, "overlap");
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
  return new _M0DTPB6ResultGRP29cuesplice4core4PlansE2Ok(new _M0TP29cuesplice4core4Plan(pieces, _boundaries));
}
function _M0FP29cuesplice4core12speed__value(value) {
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
function _M0FP29cuesplice4core15caption__number(raw, limit) {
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
function _M0FP29cuesplice4core14caption__clock(raw, syntax) {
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
        if (_M0IP29cuesplice4core11ClockSyntaxPB2Eq5equal(syntax, 0)) {
          clock = raw;
          ms = 0;
          break _L;
        } else {
          return _M0FP29cuesplice4core14caption__clockN3badS1946;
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
        if (_M0IP016_24default__implPB2Eq10not__equalGRP29cuesplice4core11ClockSyntaxE(syntax, 0) && (_bind$5 - _bind$6 | 0) !== 3) {
          return _M0FP29cuesplice4core14caption__clockN3badS1946;
        }
        if (_M0IP29cuesplice4core11ClockSyntaxPB2Eq5equal(syntax, 2) && _M0IP016_24default__implPB2Eq10not__equalGOcE(_M0MPC16string10StringView9get__char(raw, _at), _M0FP29cuesplice4core14caption__clockN6constrS1948)) {
          return _M0FP29cuesplice4core14caption__clockN3badS1946;
        }
        const _bind$7 = _M0FP29cuesplice4core15caption__number(frac, 999);
        if (_bind$7 === undefined) {
          return _M0FP29cuesplice4core14caption__clockN3badS1946;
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
              return _M0FP29cuesplice4core14caption__clockN3badS1946;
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
        const _bind = _M0MPB4Iter9to__arrayGRPC16string10StringViewE(_M0MPC16string10StringView5split(clock, _M0FP29cuesplice4core14caption__clockN6recordS1947));
        if (_bind.len === 1) {
          const _s = _bind.buf[0];
          if (_M0IP29cuesplice4core11ClockSyntaxPB2Eq5equal(syntax, 0)) {
            const _bind$2 = _M0FP29cuesplice4core15caption__number(_s, 359999);
            if (_bind$2 === undefined) {
              return _M0FP29cuesplice4core14caption__clockN3badS1946;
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
            if (_M0IP016_24default__implPB2Eq10not__equalGRP29cuesplice4core11ClockSyntaxE(syntax, 1)) {
              if ((_m.end - _m.start | 0) === 2 && (_s.end - _s.start | 0) === 2) {
                const _bind$2 = _M0FP29cuesplice4core15caption__number(_m, 59);
                if (_bind$2 === undefined) {
                  return _M0FP29cuesplice4core14caption__clockN3badS1946;
                } else {
                  const _Some = _bind$2;
                  const _min = _Some;
                  const _bind$3 = _M0FP29cuesplice4core15caption__number(_s, 59);
                  if (_bind$3 === undefined) {
                    return _M0FP29cuesplice4core14caption__clockN3badS1946;
                  } else {
                    const _Some$2 = _bind$3;
                    const _sec = _Some$2;
                    total_seconds = (Math.imul(_min, 60) | 0) + _sec | 0;
                  }
                }
              } else {
                return _M0FP29cuesplice4core14caption__clockN3badS1946;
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
                const _bind$2 = _M0FP29cuesplice4core15caption__number(_h, 99);
                if (_bind$2 === undefined) {
                  return _M0FP29cuesplice4core14caption__clockN3badS1946;
                } else {
                  const _Some = _bind$2;
                  const _hr = _Some;
                  const _bind$3 = _M0FP29cuesplice4core15caption__number(_m, 59);
                  if (_bind$3 === undefined) {
                    return _M0FP29cuesplice4core14caption__clockN3badS1946;
                  } else {
                    const _Some$2 = _bind$3;
                    const _min = _Some$2;
                    const _bind$4 = _M0FP29cuesplice4core15caption__number(_s, 59);
                    if (_bind$4 === undefined) {
                      return _M0FP29cuesplice4core14caption__clockN3badS1946;
                    } else {
                      const _Some$3 = _bind$4;
                      const _sec = _Some$3;
                      total_seconds = ((Math.imul(_hr, 3600) | 0) + (Math.imul(_min, 60) | 0) | 0) + _sec | 0;
                    }
                  }
                }
              } else {
                return _M0FP29cuesplice4core14caption__clockN3badS1946;
              }
            } else {
              break _L$3;
            }
          }
        }
        break _L$2;
      }
      return _M0FP29cuesplice4core14caption__clockN3badS1946;
    }
    return new _M0DTPB6ResultGisE2Ok((Math.imul(total_seconds, 1000) | 0) + ms | 0);
  } else {
    return _M0FP29cuesplice4core14caption__clockN3badS1946;
  }
}
function _M0FP29cuesplice4core10read__time(value) {
  return _M0FP29cuesplice4core14caption__clock(_M0MPC16string6String4trim(value, undefined), 0);
}
function _M0FP29cuesplice4core12parse__edits(data) {
  if (data.length > 262144) {
    return _M0FP29cuesplice4core12parse__editsN6constrS2000;
  }
  const cuts = new _M0TPB5ArrayGRP29cuesplice4core4ClipE([], 0);
  const _bind = _M0MPB4Iter9to__arrayGRPC16string10StringViewE(_M0MPC16string10StringView5split(_M0MPC16string6String19trim__start_2einner(data, _M0FP29cuesplice4core12parse__editsN6recordS2001), _M0FP29cuesplice4core12parse__editsN6recordS2002));
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const row = _tmp;
    if (row < _bind$2) {
      const raw = _bind$3[row];
      _L: {
        const line = _M0MPC16string10StringView4trim(raw, undefined);
        if ((line.end - line.start | 0) === 0 || _M0MPC16string10StringView11has__prefix(line, _M0FP29cuesplice4core12parse__editsN6recordS2003)) {
          break _L;
        }
        if (cuts.len >= 500) {
          return _M0FP29cuesplice4core12parse__editsN6constrS2004;
        }
        const fields = _M0MPB4Iter9to__arrayGRPC16string10StringViewE(_M0MPB4Iter6filterGRPC16string10StringViewE(_M0MPC16string10StringView5split(_M0MPC16string10StringView12replace__all(line, _M0FP29cuesplice4core12parse__editsN6recordS2005, _M0FP29cuesplice4core12parse__editsN6recordS2006), _M0FP29cuesplice4core12parse__editsN6recordS2007), (f) => !((f.end - f.start | 0) === 0)));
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
          return new _M0DTPB6ResultGRPB5ArrayGRP29cuesplice4core4ClipEsE3Err(_string_builder$2.val);
        }
        if (0 >= fields.len) {
          $panic();
        }
        const _bind$4 = _M0FP29cuesplice4core10read__time(_M0MPC16string10StringView9to__owned(fields.buf[0]));
        let start;
        if (_bind$4.$tag === 1) {
          const _Ok = _bind$4;
          start = _Ok._0;
        } else {
          const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, label);
          const _p$3 = " 入点格式有误，请填写秒数或时分秒";
          _string_builder$2.val = `${_string_builder$2.val}${_p$3}`;
          return new _M0DTPB6ResultGRPB5ArrayGRP29cuesplice4core4ClipEsE3Err(_string_builder$2.val);
        }
        if (1 >= fields.len) {
          $panic();
        }
        const _bind$5 = _M0FP29cuesplice4core10read__time(_M0MPC16string10StringView9to__owned(fields.buf[1]));
        let end;
        if (_bind$5.$tag === 1) {
          const _Ok = _bind$5;
          end = _Ok._0;
        } else {
          const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, label);
          const _p$3 = " 出点格式有误，请填写秒数或时分秒";
          _string_builder$2.val = `${_string_builder$2.val}${_p$3}`;
          return new _M0DTPB6ResultGRPB5ArrayGRP29cuesplice4core4ClipEsE3Err(_string_builder$2.val);
        }
        if (end <= start) {
          const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, label);
          const _p$3 = " 的出点必须晚于入点";
          _string_builder$2.val = `${_string_builder$2.val}${_p$3}`;
          return new _M0DTPB6ResultGRPB5ArrayGRP29cuesplice4core4ClipEsE3Err(_string_builder$2.val);
        }
        let rate;
        if (fields.len === 3) {
          if (2 >= fields.len) {
            $panic();
          }
          rate = _M0FP29cuesplice4core12speed__value(fields.buf[2]);
        } else {
          rate = 1000;
        }
        if (rate < 250 || rate > 4000) {
          const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, label);
          const _p$3 = " 倍速须在 0.25 到 4 之间，最多三位小数";
          _string_builder$2.val = `${_string_builder$2.val}${_p$3}`;
          return new _M0DTPB6ResultGRPB5ArrayGRP29cuesplice4core4ClipEsE3Err(_string_builder$2.val);
        }
        _M0MPC15array5Array4pushGRPC16string10StringViewE(cuts, new _M0TP29cuesplice4core4Clip(start, end, rate));
        break _L;
      }
      _tmp = row + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (cuts.len === 0) {
    return _M0FP29cuesplice4core12parse__editsN6constrS2008;
  }
  return new _M0DTPB6ResultGRPB5ArrayGRP29cuesplice4core4ClipEsE2Ok(cuts);
}
function _M0FP29cuesplice4core7compact(cues, gap, pad) {
  if (gap < 1 || (gap > 60000 || (pad < 0 || ((Math.imul(pad, 2) | 0) >= gap || pad > 30000)))) {
    return _M0FP29cuesplice4core7compactN6constrS2035;
  }
  if (cues.len === 0) {
    return _M0FP29cuesplice4core7compactN6constrS2036;
  }
  const ordered = _M0MPC15array5Array4copyGRP29cuesplice4core3CueE(cues);
  _M0MPC15array5Array8sort__byGRP29cuesplice4core11RetimeEventE(ordered, (a, b) => a.start - b.start | 0);
  const cuts = new _M0TPB5ArrayGRP29cuesplice4core4ClipE([], 0);
  if (0 >= ordered.len) {
    $panic();
  }
  const _p = ordered.buf[0].start - pad | 0;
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
      if ((cue.start - end | 0) >= gap) {
        _M0MPC15array5Array4pushGRPC16string10StringViewE(cuts, new _M0TP29cuesplice4core4Clip(start, end + pad | 0, 1000));
        if (cuts.len >= 500) {
          return _M0FP29cuesplice4core7compactN6constrS2037;
        }
        start = cue.start - pad | 0;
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
  _M0MPC15array5Array4pushGRPC16string10StringViewE(cuts, new _M0TP29cuesplice4core4Clip(start, end, 1000));
  return new _M0DTPB6ResultGRPB5ArrayGRP29cuesplice4core4ClipEsE2Ok(cuts);
}
function _M0FP29cuesplice4core5stamp(ms, sep) {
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
function _M0FP29cuesplice4core15caption__digits(token) {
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
function _M0FP29cuesplice4core12vtt__percent(token) {
  const _bind = _M0MPC16string10StringView13strip__suffix(token, _M0FP29cuesplice4core12vtt__percentN6recordS2061);
  if (_bind === undefined) {
    return false;
  } else {
    const _Some = _bind;
    const _number = _Some;
    const _bind$2 = _M0MPC16string10StringView11split__once(_number, _M0FP29cuesplice4core12vtt__percentN6recordS2062);
    if (_bind$2 === undefined) {
      const _bind$3 = _M0FP29cuesplice4core15caption__number(_number, 100);
      return !(_bind$3 === undefined);
    } else {
      const _Some$2 = _bind$2;
      const _x = _Some$2;
      const _whole = _x._0;
      const _fraction = _x._1;
      const _bind$3 = _M0FP29cuesplice4core15caption__number(_whole, 100);
      if (_bind$3 === undefined) {
        return false;
      } else {
        const _Some$3 = _bind$3;
        const _n = _Some$3;
        if (_M0FP29cuesplice4core15caption__digits(_fraction)) {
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
function _M0FP29cuesplice4core12vtt__setting(key, value) {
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
                    return _M0FP29cuesplice4core12vtt__percent(value);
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
  const _bind = _M0MPC16string10StringView11split__once(value, _M0FP29cuesplice4core12vtt__settingN6recordS2077);
  let coordinate;
  if (_bind === undefined) {
    coordinate = value;
  } else {
    const _Some = _bind;
    const _x = _Some;
    const _number = _x._0;
    const _side = _x._1;
    let valid;
    if (_M0IPC16string10StringViewPB2Eq5equal(key, _M0FP29cuesplice4core12vtt__settingN6recordS2078)) {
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
  if (_M0IPC16string10StringViewPB2Eq5equal(key, _M0FP29cuesplice4core12vtt__settingN6recordS2079)) {
    return _M0FP29cuesplice4core12vtt__percent(coordinate);
  }
  const integer = _M0MPC16option6Option10unwrap__orGRPC16string10StringViewE(_M0MPC16string10StringView13strip__prefix(coordinate, _M0FP29cuesplice4core12vtt__settingN6recordS2080), coordinate);
  return _M0IPC16string10StringViewPB2Eq5equal(coordinate, _M0FP29cuesplice4core12vtt__settingN6recordS2081) || (_M0FP29cuesplice4core15caption__digits(integer) || _M0FP29cuesplice4core12vtt__percent(coordinate));
}
function _M0FP29cuesplice4core13vtt__settings(raw) {
  const keys = new _M0TPB5ArrayGRPC16string10StringViewE([], 0);
  const _it = _M0MPC16string10StringView5split(_M0MPC16string10StringView12replace__all(raw, _M0FP29cuesplice4core13vtt__settingsN6recordS2188, _M0FP29cuesplice4core13vtt__settingsN6recordS2189), _M0FP29cuesplice4core13vtt__settingsN6recordS2190);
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
      const _bind$2 = _M0MPC16string10StringView11split__once(_setting, _M0FP29cuesplice4core13vtt__settingsN6recordS2191);
      if (_bind$2 === undefined) {
        return _M0FP29cuesplice4core13vtt__settingsN6constrS2196;
      } else {
        const _Some$2 = _bind$2;
        const _x = _Some$2;
        const _key = _x._0;
        const _value = _x._1;
        if (_M0IPC16string10StringViewPB2Eq5equal(_key, _M0FP29cuesplice4core13vtt__settingsN6recordS2192)) {
          return _M0FP29cuesplice4core13vtt__settingsN6constrS2193;
        }
        if (_M0MPC15array5Array8containsGRPC16string10StringViewE(keys, _key)) {
          return _M0FP29cuesplice4core13vtt__settingsN6constrS2194;
        }
        if (_M0FP29cuesplice4core12vtt__setting(_key, _value)) {
          _M0MPC15array5Array4pushGRPC16string10StringViewE(keys, _key);
        } else {
          return _M0FP29cuesplice4core13vtt__settingsN6constrS2195;
        }
      }
      continue;
    }
  }
  return new _M0DTPB6ResultGssE2Ok(_M0MPC16string10StringView9to__owned(raw));
}
function _M0FP29cuesplice4core15caption__timing(line, is_vtt) {
  const _bind = _M0MPC16string10StringView11split__once(line, _M0FP29cuesplice4core15caption__timingN6recordS2209);
  if (_bind === undefined) {
    return _M0FP29cuesplice4core15caption__timingN6constrS2213;
  } else {
    const _Some = _bind;
    const _x = _Some;
    const _left = _x._0;
    const _right = _x._1;
    const lo = _M0MPC16string10StringView9trim__end(_left, undefined);
    const rest = _M0MPC16string10StringView11trim__start(_right, undefined);
    if ((lo.end - lo.start | 0) === (_left.end - _left.start | 0) || (rest.end - rest.start | 0) === (_right.end - _right.start | 0)) {
      return _M0FP29cuesplice4core15caption__timingN6constrS2210;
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
    const _bind$2 = _M0FP29cuesplice4core14caption__clock(lo, syntax);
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
    const _bind$7 = _M0FP29cuesplice4core14caption__clock(new _M0TPC16string10StringView(_bind$3, _bind$4, _bind$6), syntax);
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
        const _bind$12 = _M0FP29cuesplice4core13vtt__settings(settings);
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
        return _M0FP29cuesplice4core15caption__timingN6constrS2211;
      }
    } else {
      return _M0FP29cuesplice4core15caption__timingN6constrS2212;
    }
  }
}
function _M0FP29cuesplice4core26caption__markup__supported(line) {
  if (_M0MPC16string10StringView8contains(line, _M0FP29cuesplice4core26caption__markup__supportedN6recordS2252)) {
    return false;
  }
  const parts = _M0MPC16string10StringView5split(line, _M0FP29cuesplice4core26caption__markup__supportedN6recordS2253);
  _M0MPB4Iter4nextGUsRPC14json4JsonEE(parts);
  while (true) {
    const _bind = _M0MPB4Iter4nextGUsRPC14json4JsonEE(parts);
    if (_bind === undefined) {
      break;
    } else {
      const _Some = _bind;
      const _part = _Some;
      const _bind$2 = _M0MPC16string10StringView6before(_part, _M0FP29cuesplice4core26caption__markup__supportedN6recordS2254);
      if (_bind$2 === undefined) {
      } else {
        const _Some$2 = _bind$2;
        const _tag = _Some$2;
        if (_M0MPC16string10StringView11has__prefix(_tag, _M0FP29cuesplice4core26caption__markup__supportedN6recordS2255) || _M0MPC16string10StringView11has__prefix(_tag, _M0FP29cuesplice4core26caption__markup__supportedN6recordS2256)) {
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
                default: {
                  break _L;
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
                    default: {
                      break _L;
                    }
                  }
                } else {
                  break _L;
                }
              } else {
                break _L;
              }
            }
          }
          continue;
        }
        return false;
      }
      continue;
    }
  }
  return true;
}
function _M0FP29cuesplice4core15parse__captions(source) {
  if (_M0MPC16string6String14contains__char(source, 0)) {
    return _M0FP29cuesplice4core15parse__captionsN6constrS2271;
  }
  const normalized = _M0MPC16string6String12replace__all(_M0MPC16string6String12replace__all(source, _M0FP29cuesplice4core15parse__captionsN6recordS2272, _M0FP29cuesplice4core15parse__captionsN6recordS2273), _M0FP29cuesplice4core15parse__captionsN6recordS2274, _M0FP29cuesplice4core15parse__captionsN6recordS2275);
  const body = _M0MPC16option6Option10unwrap__orGRPC16string10StringViewE(_M0MPC16string6String13strip__prefix(normalized, _M0FP29cuesplice4core15parse__captionsN6recordS2276), new _M0TPC16string10StringView(normalized, 0, normalized.length));
  const lines = _M0MPC16string10StringView5split(body, _M0FP29cuesplice4core15parse__captionsN6recordS2277);
  const cues = new _M0TPB5ArrayGRP29cuesplice4core3CueE([], 0);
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
        if (_M0IPC16string10StringViewPB2Eq5equal(line, _M0FP29cuesplice4core15parse__captionsN6recordS2278) || (_M0MPC16string10StringView11has__prefix(line, _M0FP29cuesplice4core15parse__captionsN6recordS2279) || _M0MPC16string10StringView11has__prefix(line, _M0FP29cuesplice4core15parse__captionsN6recordS2280))) {
          is_vtt = true;
          if (_M0MPC16string10StringView8contains(line, _M0FP29cuesplice4core15parse__captionsN6recordS2281)) {
            const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
            const _p = "第 ";
            _string_builder.val = `${_string_builder.val}${_p}`;
            _M0MPB13StringBuilder13write__objectGiE(_string_builder, number);
            const _p$2 = " 行的 WEBVTT 标头不能包含 -->";
            _string_builder.val = `${_string_builder.val}${_p$2}`;
            return new _M0DTPB6ResultGRPB5ArrayGRP29cuesplice4core3CueEsE3Err(_string_builder.val);
          }
          const _bind$2 = _M0MPB4Iter4nextGUsRPC14json4JsonEE(lines);
          if (_bind$2 === undefined) {
          } else {
            const _Some$2 = _bind$2;
            const _next = _Some$2;
            number = number + 1 | 0;
            if (!_M0MPC16string10StringView9is__blank(_next)) {
              const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
              const _p = "第 ";
              _string_builder.val = `${_string_builder.val}${_p}`;
              _M0MPB13StringBuilder13write__objectGiE(_string_builder, number);
              const _p$2 = " 行应留空，暂不支持 WEBVTT 扩展标头或 X-TIMESTAMP-MAP";
              _string_builder.val = `${_string_builder.val}${_p$2}`;
              return new _M0DTPB6ResultGRPB5ArrayGRP29cuesplice4core3CueEsE3Err(_string_builder.val);
            }
          }
          continue;
        }
      }
      if (is_vtt) {
        if (_M0IPC16string10StringViewPB2Eq5equal(line, _M0FP29cuesplice4core15parse__captionsN6recordS2282) || (_M0MPC16string10StringView11has__prefix(line, _M0FP29cuesplice4core15parse__captionsN6recordS2283) || _M0MPC16string10StringView11has__prefix(line, _M0FP29cuesplice4core15parse__captionsN6recordS2284))) {
          if (_M0MPC16string10StringView8contains(line, _M0FP29cuesplice4core15parse__captionsN6recordS2285)) {
            const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
            const _p = "第 ";
            _string_builder.val = `${_string_builder.val}${_p}`;
            _M0MPB13StringBuilder13write__objectGiE(_string_builder, number);
            const _p$2 = " 行的 NOTE 不能包含 -->";
            _string_builder.val = `${_string_builder.val}${_p$2}`;
            return new _M0DTPB6ResultGRPB5ArrayGRP29cuesplice4core3CueEsE3Err(_string_builder.val);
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
              if (_M0MPC16string10StringView8contains(_comment, _M0FP29cuesplice4core15parse__captionsN6recordS2286)) {
                const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
                const _p = "第 ";
                _string_builder.val = `${_string_builder.val}${_p}`;
                _M0MPB13StringBuilder13write__objectGiE(_string_builder, number);
                const _p$2 = " 行的 NOTE 后可能缺少空行";
                _string_builder.val = `${_string_builder.val}${_p$2}`;
                return new _M0DTPB6ResultGRPB5ArrayGRP29cuesplice4core3CueEsE3Err(_string_builder.val);
              }
              continue;
            }
          }
          continue;
        }
        if (_M0IPC16string10StringViewPB2Eq5equal(line, _M0FP29cuesplice4core15parse__captionsN6recordS2287) || (_M0IPC16string10StringViewPB2Eq5equal(line, _M0FP29cuesplice4core15parse__captionsN6recordS2288) || _M0MPC16string10StringView11has__prefix(line, _M0FP29cuesplice4core15parse__captionsN6recordS2289))) {
          const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p = "第 ";
          _string_builder.val = `${_string_builder.val}${_p}`;
          _M0MPB13StringBuilder13write__objectGiE(_string_builder, number);
          const _p$2 = " 行包含无法保留的 WebVTT 样式、区域或时间映射";
          _string_builder.val = `${_string_builder.val}${_p$2}`;
          return new _M0DTPB6ResultGRPB5ArrayGRP29cuesplice4core3CueEsE3Err(_string_builder.val);
        }
      }
      let timing;
      if (_M0MPC16string10StringView8contains(line, _M0FP29cuesplice4core15parse__captionsN6recordS2290)) {
        timing = line;
      } else {
        if (!is_vtt && !_M0FP29cuesplice4core15caption__digits(line)) {
          const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p = "第 ";
          _string_builder.val = `${_string_builder.val}${_p}`;
          _M0MPB13StringBuilder13write__objectGiE(_string_builder, number);
          const _p$2 = " 行应为 SRT 数字序号或时间码，WebVTT 文件请添加 WEBVTT 标头";
          _string_builder.val = `${_string_builder.val}${_p$2}`;
          return new _M0DTPB6ResultGRPB5ArrayGRP29cuesplice4core3CueEsE3Err(_string_builder.val);
        }
        const _bind$2 = _M0MPB4Iter4nextGUsRPC14json4JsonEE(lines);
        if (_bind$2 === undefined) {
          const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p = "第 ";
          _string_builder.val = `${_string_builder.val}${_p}`;
          _M0MPB13StringBuilder13write__objectGiE(_string_builder, number);
          const _p$2 = " 行标识符后缺少时间码";
          _string_builder.val = `${_string_builder.val}${_p$2}`;
          return new _M0DTPB6ResultGRPB5ArrayGRP29cuesplice4core3CueEsE3Err(_string_builder.val);
        } else {
          const _Some$2 = _bind$2;
          const _next = _Some$2;
          number = number + 1 | 0;
          timing = _M0MPC16string10StringView4trim(_next, undefined);
        }
      }
      const _bind$2 = _M0FP29cuesplice4core15caption__timing(timing, is_vtt);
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
        return new _M0DTPB6ResultGRPB5ArrayGRP29cuesplice4core3CueEsE3Err(_string_builder.val);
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
          if (_M0MPC16string10StringView8contains(_payload, _M0FP29cuesplice4core15parse__captionsN6recordS2291)) {
            const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
            const _p = "第 ";
            _string_builder.val = `${_string_builder.val}${_p}`;
            _M0MPB13StringBuilder13write__objectGiE(_string_builder, number);
            const _p$2 = " 行含 -->，请检查字幕之间是否缺少空行";
            _string_builder.val = `${_string_builder.val}${_p$2}`;
            return new _M0DTPB6ResultGRPB5ArrayGRP29cuesplice4core3CueEsE3Err(_string_builder.val);
          }
          if (!_M0FP29cuesplice4core26caption__markup__supported(_payload)) {
            const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
            const _p = "第 ";
            _string_builder.val = `${_string_builder.val}${_p}`;
            _M0MPB13StringBuilder13write__objectGiE(_string_builder, number);
            const _p$2 = " 行含内联时间码或无法保留的样式，仅支持 b、i、u 标签";
            _string_builder.val = `${_string_builder.val}${_p$2}`;
            return new _M0DTPB6ResultGRPB5ArrayGRP29cuesplice4core3CueEsE3Err(_string_builder.val);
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
        return new _M0DTPB6ResultGRPB5ArrayGRP29cuesplice4core3CueEsE3Err(_string_builder.val);
      }
      if (cues.len >= 50000) {
        return _M0FP29cuesplice4core15parse__captionsN6constrS2292;
      }
      const _bind$4 = text.val;
      _M0MPC15array5Array4pushGRPC16string10StringViewE(cues, new _M0TP29cuesplice4core3Cue(_start, _end, _bind$4, _settings));
      continue;
    }
  }
  if (cues.len === 0) {
    return _M0FP29cuesplice4core15parse__captionsN6constrS2293;
  }
  return new _M0DTPB6ResultGRPB5ArrayGRP29cuesplice4core3CueEsE2Ok(cues);
}
function _M0FP29cuesplice4core16render__captions(cues, format) {
  const is_vtt = format === "vtt";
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
      const _p = _M0FP29cuesplice4core5stamp(cue.start, sep);
      out.val = `${out.val}${_p}`;
      const _p$2 = " --> ";
      out.val = `${out.val}${_p$2}`;
      const _p$3 = _M0FP29cuesplice4core5stamp(cue.end, sep);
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
function _M0FP29cuesplice4core7failure(message) {
  const _bind = [{ _0: "ok", _1: _M0DTPC14json4Json5False__ }, { _0: "error", _1: _M0FPC14json8to__jsonGsE(message) }];
  const _p = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 2), undefined);
  const reply = new _M0DTPC14json4Json6Object(_p);
  return _M0MPC14json4Json17stringify_2einner(reply, false, 0, undefined);
}
function _M0FP29cuesplice4core12source__data(data) {
  if (data.length > 5242880) {
    return _M0FP29cuesplice4core12source__dataN6constrS2358;
  }
  if (_M0MPC16string6String14contains__char(data, 0)) {
    return _M0FP29cuesplice4core12source__dataN6constrS2359;
  }
  return _M0FP29cuesplice4core15parse__captions(data);
}
function _M0FP29cuesplice4core12parse__clock(value) {
  const _bind = _M0FP29cuesplice4core10read__time(value);
  if (_bind.$tag === 1) {
    const _Ok = _bind;
    return _Ok._0;
  } else {
    return -1;
  }
}
function _M0FP29cuesplice4core15inspect__source(source) {
  const _bind = _M0FP29cuesplice4core12source__data(source);
  let cues;
  if (_bind.$tag === 1) {
    const _Ok = _bind;
    cues = _Ok._0;
  } else {
    const _Err = _bind;
    const _msg = _Err._0;
    return _M0FP29cuesplice4core7failure(_msg);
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
  const _bind$4 = [{ _0: "ok", _1: _M0DTPC14json4Json4True__ }, { _0: "cues", _1: _M0FPC14json8to__jsonGRPB5ArrayGRP29cuesplice4core3CueEE(cues) }, { _0: "duration", _1: _M0FPC14json8to__jsonGiE(duration) }];
  const _p = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$4, 0, 3), undefined);
  const reply = new _M0DTPC14json4Json6Object(_p);
  return _M0MPC14json4Json17stringify_2einner(reply, false, 0, undefined);
}
function _M0FP29cuesplice4core14compact__edits(source, gap, pad) {
  const _bind = _M0FP29cuesplice4core12source__data(source);
  let cues;
  if (_bind.$tag === 1) {
    const _Ok = _bind;
    cues = _Ok._0;
  } else {
    const _Err = _bind;
    const _msg = _Err._0;
    return _M0FP29cuesplice4core7failure(_msg);
  }
  const _bind$2 = _M0FP29cuesplice4core7compact(cues, gap, pad);
  let cuts;
  if (_bind$2.$tag === 1) {
    const _Ok = _bind$2;
    cuts = _Ok._0;
  } else {
    const _Err = _bind$2;
    const _msg = _Err._0;
    return _M0FP29cuesplice4core7failure(_msg);
  }
  const _bind$3 = [{ _0: "ok", _1: _M0DTPC14json4Json4True__ }, { _0: "clips", _1: _M0FPC14json8to__jsonGRPB5ArrayGRP29cuesplice4core4ClipEE(cuts) }];
  const _p = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$3, 0, 2), undefined);
  const reply = new _M0DTPC14json4Json6Object(_p);
  return _M0MPC14json4Json17stringify_2einner(reply, false, 0, undefined);
}
function _M0FP29cuesplice4core7conform(source, edits, threshold, format) {
  let _tmp;
  const _p = "srt";
  if (!(format === _p)) {
    const _p$2 = "vtt";
    _tmp = !(format === _p$2);
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0FP29cuesplice4core7failure("导出格式须为 srt 或 vtt");
  }
  const _bind = _M0FP29cuesplice4core12parse__edits(edits);
  let clips;
  if (_bind.$tag === 1) {
    const _Ok = _bind;
    clips = _Ok._0;
  } else {
    const _Err = _bind;
    const _msg = _Err._0;
    return _M0FP29cuesplice4core7failure(_msg);
  }
  const _bind$2 = _M0FP29cuesplice4core12source__data(source);
  let cues;
  if (_bind$2.$tag === 1) {
    const _Ok = _bind$2;
    cues = _Ok._0;
  } else {
    const _Err = _bind$2;
    const _msg = _Err._0;
    return _M0FP29cuesplice4core7failure(_msg);
  }
  const _bind$3 = _M0FP29cuesplice4core6retime(cues, clips, threshold);
  let plan;
  if (_bind$3.$tag === 1) {
    const _Ok = _bind$3;
    plan = _Ok._0;
  } else {
    const _Err = _bind$3;
    const _msg = _Err._0;
    return _M0FP29cuesplice4core7failure(_msg);
  }
  const used = _M0MPC15array5Array4makeGiE(cues.len, 0);
  const dropped = new _M0TPB5ArrayGiE([], 0);
  let review = 0;
  let repeated = 0;
  const _bind$4 = plan.pieces;
  const _bind$5 = _bind$4.len;
  const _bind$6 = _bind$4.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$5) {
      const piece = _bind$6[_];
      const _index_2 = piece.source;
      if (_index_2 < 0 || _index_2 >= used.len) {
        $panic();
      }
      const _bind$7 = used.buf[_index_2] + 1 | 0;
      if (_index_2 < 0 || _index_2 >= used.len) {
        $panic();
      }
      used.buf[_index_2] = _bind$7;
      const _p$2 = piece.flags;
      if (!(_p$2.len === 0)) {
        review = review + 1 | 0;
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$7 = used.len;
  const _bind$8 = used.buf;
  let _tmp$3 = 0;
  while (true) {
    const i = _tmp$3;
    if (i < _bind$7) {
      const count = _bind$8[i];
      if (count === 0) {
        _M0MPC15array5Array4pushGiE(dropped, i);
      }
      if (count > 1) {
        repeated = repeated + 1 | 0;
      }
      _tmp$3 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$2 = plan.pieces;
  const _p$3 = _M0MPC15array5Array20unsafe__make__uninitGRPC14json4JsonE(_p$2.len);
  const _p$4 = _p$2.len;
  const _p$5 = _p$2.buf;
  let _tmp$4 = 0;
  while (true) {
    const _p$6 = _tmp$4;
    if (_p$6 < _p$4) {
      const _p$7 = _p$5[_p$6];
      const _p$8 = _p$7.cue;
      _p$3.buf[_p$6] = _p$8;
      _tmp$4 = _p$6 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const subtitle = _M0FP29cuesplice4core16render__captions(_p$3, format);
  const _tmp$5 = { _0: "ok", _1: _M0DTPC14json4Json4True__ };
  const _p$6 = undefined;
  const _bind$9 = [_tmp$5, { _0: "version", _1: new _M0DTPC14json4Json6Number(1, _p$6) }, { _0: "format", _1: _M0FPC14json8to__jsonGsE(format) }, { _0: "threshold", _1: _M0FPC14json8to__jsonGiE(threshold) }, { _0: "clips", _1: _M0FPC14json8to__jsonGRPB5ArrayGRP29cuesplice4core4ClipEE(clips) }, { _0: "plan", _1: _M0FPC14json8to__jsonGRP29cuesplice4core4PlanE(plan) }, { _0: "dropped", _1: _M0FPC14json8to__jsonGRPB5ArrayGiEE(dropped) }, { _0: "repeated", _1: _M0FPC14json8to__jsonGiE(repeated) }, { _0: "review", _1: _M0FPC14json8to__jsonGiE(review) }, { _0: "subtitle", _1: _M0FPC14json8to__jsonGsE(subtitle) }];
  const _p$7 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$9, 0, 10), undefined);
  const reply = new _M0DTPC14json4Json6Object(_p$7);
  return _M0MPC14json4Json17stringify_2einner(reply, false, 0, undefined);
}
exports.parseClock = _M0FP29cuesplice4core12parse__clock;
exports.inspectSource = _M0FP29cuesplice4core15inspect__source;
exports.compactEdits = _M0FP29cuesplice4core14compact__edits;
exports.conform = _M0FP29cuesplice4core7conform;

})(typeof module === "object" ? module.exports : (globalThis.CueSplice = {}));
