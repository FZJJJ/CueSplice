const p=require('puppeteer-core'),fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'), {pathToFileURL}=require('node:url');
(async()=>{
 const browser=await p.launch({executablePath:process.env.CHROME_PATH||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,args:['--disable-background-networking','--no-default-browser-check','--no-first-run']});
 try{
  process.chdir(path.resolve(__dirname,'..'));
  const dir=fs.mkdtempSync(path.join(require('node:os').tmpdir(),'cuesplice-browser-'));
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
   await click('#sourceBtn');await input('#paste','WEBVTT\n\n00:01.000 --> 00:02.500\nMy sample');await click('#actions .primary');assert.equal(await get('#newTime'),'00:02.500');
   await click('#sourceBtn');await (await pg.$('#upload')).uploadFile(path.resolve('examples/bakery.srt'));await wait(70);await click('#actions .primary');assert.equal(await get('#newTime'),'00:40.000');
   await click('#help');await click('#actions button');await click('#actions .primary');assert.equal(await get('#newTime'),'00:27.560');
   await click('#editList');
   await input('#paste',fs.readFileSync('examples/short.edl','utf8'));
   await click('#actions .primary');
   assert.match(await get('#error'),/CMX/);
   await pg.select('#sheetType','edl');await click('#actions .primary');
   assert.equal(await get('#newTime'),'00:12.800');
   await click('#cue0');await input('#copyText','First loaf');await click('#actions .primary');
   assert.match(await get('#preview'),/First loaf/);
   await click('#cuts .ops button');await click('#undo');
   assert.match(await get('#cue0'),/First loaf/);
   await click('#export');await click('#actions .primary');await wait(200);
   const cut=fs.readFileSync(path.join(dir,fs.readdirSync(dir).find(x=>x.endsWith('.srt'))),'utf8');
   assert.match(cut,/First loaf/);assert.doesNotMatch(cut,/六点整/);
   for (const f of fs.readdirSync(dir)) fs.unlinkSync(path.join(dir,f));
   assert.deepEqual(failures,[]);console.log(mode,'PASS');await pg.close();
  }
  fs.rmdirSync(dir);
 }finally {await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
