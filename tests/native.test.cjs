'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const {spawnSync} = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const bin = path.join(root, '_build/native/release/build/cmd/main/main.exe');
const s = 'examples/bakery.srt', t = 'examples/bakery.tsv';
const source = fs.readFileSync(path.join(root,s),'utf8');
const edits = fs.readFileSync(path.join(root,t),'utf8');
const core = require('../web/core.js');
function run(args, status=0, input='') {
  const r = spawnSync(bin,args,{cwd:root,input,encoding:'utf8',timeout:15000});
  assert.ifError(r.error);
  assert.equal(r.status,status,r.stderr);
  if (status === 1) assert.equal(r.stdout,'');
  if (status !== 0) assert.match(r.stderr, /CueSplice|复核/);
  return r.stdout;
}
test('native pipeline, both stdin positions, compact and CMX',()=>{
  assert.match(run(['--help']),/ffmeta/);
  assert.equal(run(['-',t],0,source),JSON.parse(core.conform(source,edits,750,'srt')).subtitle);
  assert.equal(run([s,'-','--format','vtt'],0,edits),JSON.parse(core.conform(source,edits,750,'vtt')).subtitle);
  assert.match(run([s,'--compact','--format','tsv']),/0\.150|00:00:00.150/);
  const edl = fs.readFileSync(path.join(root,'examples/short.edl'),'utf8');
  const trace=JSON.parse(run([s,'examples/short.edl','--format','json']));
  run([s,'examples/short.edl','--cmx-fps','25'],1);
  assert.deepEqual(JSON.parse(run([s,'-','--cmx-fps','25','--format','json'],0,edl.slice(edl.indexOf('TITLE:')))),trace);
  assert.deepEqual(trace.plan.boundaries,[0,4600,10200,12800]);
});
test('native and JS delivery artifacts match byte for byte',()=>{
  for (const kind of ['md','txt','ffmeta']) {
    const body=JSON.parse(core.deliver(source,edits,750,'[]',kind,8)).body;
    assert.equal(run([s,t,'--format',kind,'--max-cps','8']),body);
  }
});
test('strict output and invalid input have distinct exit codes',()=>{
  assert.equal(run([s,t,'--strict'],2),run([s,t]));
  const cue = '00:00:00,000 --> 00:00:01,000\nhello\n';
  run(['-','--compact','--strict','--max-cps','4'],2,cue);
  run(['-','--compact','--strict','--max-cps','5'],0,cue);
  for (const args of [['-','-'],[s,t,'--unknown'],[s,t,'--max-cps','0'],[s,t,'--format','zz'],[s,t,'--min-ms','-1'],[s,t,'--strict','--strict'],[s,'--compact','--cmx-fps','24'],[s,t,'--gap-ms','4'],[s,'missing.tsv'],[s,t,'--cmx-origin','01:00:00:00']]) run(args,1);
  run(['-',t],1,Buffer.from([0xff]));
});
test('two-anchor drift correction, conversion, invalid intervals and flags',()=>{
  const anchors='0,0.25,40,42.25';
  const out=run([s,'--sync',anchors,'--format','vtt']);
  assert.equal(out,JSON.parse(core.syncCopy(source,anchors,'vtt')).subtitle);
  assert.match(out,/00:00:00.565 --> 00:00:03.085/);
  assert.equal(run(['-','--sync','0,0,1,1'],0,source),JSON.parse(core.syncCopy(source,'0,0,1,1','srt')).subtitle);
  for(const args of [[s,'--sync','1,0,2,1'],[s,t,'--sync',anchors],[s,'--sync',anchors,'--compact'],[s,'--sync',anchors,'--format','json']]) run(args,1);
});
