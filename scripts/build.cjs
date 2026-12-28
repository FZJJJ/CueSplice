// Run from any directory. The generated file works under file:// and Node.js.
const fs = require('node:fs');
const path = require('node:path');
const {execFileSync} = require('node:child_process');
const root = path.join(__dirname, '..');
process.chdir(root);
execFileSync('moon', ['build', '--target', 'js', '--release', '--deny-warn'], {stdio:'inherit'});
const compiled = fs.readFileSync('_build/js/release/build/ffi/ffi.js', 'utf8');
const banner = '// Generated from MoonBit sources by scripts/build.cjs. See docs/third-party for MoonBit core notices.\n';
fs.writeFileSync('web/core.js', banner + '(function(exports){\n' + compiled +
  '\n})(typeof module === "object" ? module.exports : (globalThis.CueSplice = {}));\n');
const sample = {source:fs.readFileSync('examples/bakery.srt','utf8'), edits:fs.readFileSync('examples/bakery.tsv','utf8')};
fs.writeFileSync('web/sample.js', '// Generated from examples/ by scripts/build.cjs\nwindow.bakery = ' + JSON.stringify(sample) + ';\n');
