const p=require('puppeteer-core'),fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'), {pathToFileURL}=require('node:url');

function makeSilentWav(filePath, durationSec = 1) {
  const rate = 8000, samples = rate * durationSec, dataSize = samples * 2;
  const buf = Buffer.alloc(44 + dataSize);
  buf.write('RIFF', 0); buf.writeUInt32LE(36 + dataSize, 4); buf.write('WAVE', 8);
  buf.write('fmt ', 12); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20);
  buf.writeUInt16LE(1, 22); buf.writeUInt32LE(rate, 24); buf.writeUInt32LE(rate * 2, 28);
  buf.writeUInt16LE(2, 32); buf.writeUInt16LE(16, 34); buf.write('data', 36);
  buf.writeUInt32LE(dataSize, 40);
  fs.writeFileSync(filePath, buf);
}

(async()=>{
 const browser=await p.launch({executablePath:process.env.CHROME_PATH||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,args:['--disable-background-networking','--no-default-browser-check','--no-first-run']});
 try{
  process.chdir(path.resolve(__dirname,'..'));
  const dir=fs.mkdtempSync(path.join(require('node:os').tmpdir(),'cuesplice-browser-'));
  const wavPath=path.join(dir,'sample.wav');
  makeSilentWav(wavPath, 2);
  const session=await browser.target().createCDPSession();
  await session.send('Browser.setDownloadBehavior',{behavior:'allow',downloadPath:dir});
  for(const [mode,w,h] of [['desktop',1366,900],['mobile',390,844]]) {
   const pg=await browser.newPage(), failures=[];
   pg.on('pageerror',e=>{console.log(e);failures.push(e.message)});
   pg.on('request',r=>{if(/^https?:/.test(r.url()))failures.push(r.url())});
   const get=s=>pg.$eval(s,el=>el.textContent);
   const click=s=>pg.click(s);
   const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
   const input=async(s,v)=>pg.$eval(s,(e,v)=>{e.value=v;e.dispatchEvent(new Event('change',{bubbles:true}))},v);
   await pg.setViewport({width:w,height:h,isMobile:mode==='mobile',hasTouch:mode==='mobile'});
   await pg.goto(pathToFileURL(path.resolve(process.argv[2]||'index.html')).href);
   await wait(180);if(process.env.CAPTURE==='1') await pg.screenshot({path:'docs/'+mode+'.png',fullPage:true});
   assert.equal(await pg.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth),true);
   assert.equal(await get('#newTime'),'00:27.560');assert.equal(await get('#warnings'),'2');
   // Dynamic short-caption threshold updates warnings cleanly.
   await input('#minMs','0');assert.equal(await get('#warnings'),'2');
   await input('#minMs','2100');assert.notEqual(await get('#warnings'),'2');
   await input('#minMs','750');assert.equal(await get('#warnings'),'2');
   await click('#issues');assert.equal((await pg.$$('.result[data-row]')).length,2);
   await click('#cue8');assert.match(await get('#content'),/750/);await click('#close');
   await click('#all');await click('#begin');await click('#play');await wait(150);await click('#play');assert.notEqual(await get('#time'),'00:00.000');
   await click('#cuts .ops button');assert.equal(await get('#count'),'5');await click('#undo');assert.equal(await get('#count'),'4');
   await input('.cut .speed input','-1');assert.equal(await get('#newTime'),'00:27.560');
   await input('.cut .speed input','2');assert.equal(await get('#newTime'),'00:25.260');
   await click('#undo');await click('#redo');await click('#undo');
   await click('#compact');await click('#actions .primary');assert.equal(await get('#count'),'3');await click('#undo');
   await click('#add');await click('#actions .primary');assert.equal(await get('#count'),'5');await click('#undo');
   await click('#editList');await input('#paste','bad');await click('#actions .primary');assert.equal(await pg.$eval('#error',el=>el.hidden),false);
   await input('#paste','26 30 2\n0 2');await click('#actions .primary');assert.equal(await get('#newTime'),'00:04.000');await click('#undo');
   await click('#export');await pg.select('#format','vtt');await click('#actions .primary');await wait(180);
   assert.match(fs.readFileSync(path.join(dir,fs.readdirSync(dir).find(x=>x.endsWith('.vtt'))),'utf8'),/^WEBVTT\n\n00:00:00\.000 --> 00:00:02\.000/);
   await click('#report');await wait(180); const json=JSON.parse(fs.readFileSync(path.join(dir,fs.readdirSync(dir).find(x=>x.endsWith('.json'))),'utf8'));assert.equal(json.review,2);assert.ok(!JSON.stringify(json).includes('面包'));
   await click('#sourceBtn');await input('#paste','WEBVTT\nKind: captions\nLanguage: en\n\nintro-1\n00:01.000 --> 00:02.500\n<笑声> My sample');await click('#actions .primary');assert.equal(await get('#newTime'),'00:02.500');
   await click('#sourceBtn');await (await pg.$('#upload')).uploadFile(path.resolve('examples/bakery.srt'));await wait(70);await click('#actions .primary');assert.equal(await get('#newTime'),'00:40.000');
   await click('#help');await click('#actions button');await click('#actions .primary');assert.equal(await get('#newTime'),'00:27.560');
   // BOM-prefixed CMX 3600 import + 24 fps with non-zero source origin.
   await click('#editList');
   await input('#paste','\uFEFF'+fs.readFileSync('examples/short.edl','utf8'));
   await click('#actions .primary');
   assert.match(await get('#error'),/CMX/);
   await pg.select('#sheetType','edl');await click('#actions .primary');
   assert.equal(await get('#newTime'),'00:12.800');
   await click('#editList');
   await pg.select('#sheetType','edl');
   await pg.select('#edlFps','24');
   await input('#edlOrigin','01:00:00:00');
   await input('#paste','FCM: NON-DROP FRAME\n001 AX V C 01:00:26:00 01:00:28:12 01:00:00:00 01:00:02:12\n');
   await click('#actions .primary');
   assert.equal(await get('#newTime'),'00:02.500');
   await click('#undo');
   assert.equal(await get('#newTime'),'00:12.800');
   // Text revisions participate in undo/redo AND survive unrelated clip edits.
   await click('#cue0');await input('#copyText','First loaf');await click('#actions .primary');
   assert.match(await get('#preview'),/First loaf/);
   await click('#undo');assert.match(await get('#cue0'),/六点整/);
   await click('#redo');assert.match(await get('#cue0'),/First loaf/);
   await click('#add');await click('#actions .primary');
   assert.match(await get('#cue0'),/First loaf/);
   await click('#undo');
   assert.match(await get('#cue0'),/First loaf/);
   // Local zero-upload audio attachment + audition button in review dialog.
   await (await pg.$('#mediaInput')).uploadFile(wavPath);
   await wait(100);
   assert.equal(await pg.$eval('#mediaStage',el=>el.hidden),false);
   await click('#cue0');
   assert.match(await get('#actions'),/听原片此段/);
   await click('#close');
   await click('#mediaClear');
   assert.equal(await pg.$eval('#mediaStage',el=>el.hidden),true);
   await click('#export');
   for (const [ext,pattern] of [['md',/可读性检查/],['txt',/First loaf/],['ffmeta',/END=12800/]]) {
     await pg.select('#extra',ext);
     await click('#actions button:nth-child(3)');
     await wait(200);
     const data=fs.readFileSync(path.join(dir,fs.readdirSync(dir).find(x=>x.endsWith('.'+ext))),'utf8');
     assert.match(data,pattern);
     if(ext==='md') assert.doesNotMatch(data,/First loaf/);
   }
   await click('#actions .primary');await wait(200);
   const cut=fs.readFileSync(path.join(dir,fs.readdirSync(dir).find(x=>x.endsWith('.srt'))),'utf8');
   assert.match(cut,/First loaf/);assert.doesNotMatch(cut,/六点整/);
   await click('#replace');await input('#findText','First');await input('#replaceText','Fresh');
   await click('#actions button');assert.match(await get('#matchPreview'),/Fresh loaf/);
   await click('#actions .primary');assert.match(await get('#cue0'),/Fresh loaf/);
   await click('#undo');assert.match(await get('#cue0'),/First loaf/);
   await click('#redo');assert.match(await get('#cue0'),/Fresh loaf/);
   await input('#minMs','1500');
   await click('#next');const saved=await get('#time');
   await click('#project');await click('#actions .primary');await wait(220);
   const project=path.join(dir,fs.readdirSync(dir).find(x=>x.endsWith('.cuesplice')));
   const data=JSON.parse(fs.readFileSync(project,'utf8'));
   assert.equal(data.threshold,1500);assert.deepEqual(data.changes,[[0,'Fresh loaf']]);
   await click('#close');await click('#help');await click('#actions button');await click('#actions .primary');
   await input('#minMs','750');
   const bad=path.join(dir,'broken.cuesplice');
   fs.writeFileSync(bad,JSON.stringify({...data,changes:[[9999,'bad']]}));
   await click('#project');await (await pg.$('#projectInput')).uploadFile(bad);
   await click('#actions button');await wait(120);
   assert.equal(await pg.$eval('#error',el=>el.hidden),false);
   assert.equal(await get('#newTime'),'00:27.560');
   await (await pg.$('#projectInput')).uploadFile(project);await click('#actions button');await wait(120);
   assert.equal(await get('#newTime'),'00:12.800');assert.equal(await get('#time'),saved);
   assert.equal(await pg.$eval('#minMs',el=>el.value),'1500');assert.match(await get('#cue0'),/Fresh loaf/);
   await click('#sync');await input('#video1','0.5');await input('#video2','13.3');await click('#actions .primary');await wait(220);
   const synced=fs.readFileSync(path.join(dir,fs.readdirSync(dir).find(x=>x.endsWith('.sync.srt'))),'utf8');
   assert.match(synced,/00:00:00,500 --> 00:00:02,500/);assert.match(synced,/Fresh loaf/);
   assert.equal(await get('#newTime'),'00:12.800');
   for (const f of fs.readdirSync(dir)) if (f !== 'sample.wav') fs.unlinkSync(path.join(dir,f));
   assert.deepEqual(failures,[]);console.log(mode,'PASS');await pg.close();
  }
  fs.unlinkSync(wavPath);
  fs.rmdirSync(dir);
 }finally {await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
