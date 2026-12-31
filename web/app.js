'use strict';
const $=id=>document.getElementById(id);
const paths={
  help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 5 2l-2 2v1M12 17h.01',
  sub:'M4 4h16q2 0 2 2v12q0 2-2 2H4q-2 0-2-2V6q0-2 2-2M6 12h3m4 0h5M6 16h7m3 0h2',
  media:'M3 7q0-2 2-2h10q2 0 2 2v10q0 2-2 2H5q-2 0-2-2ZM17 10l4-2.5v9L17 14',
  volume:'M11 5 6 9H3v6h3l5 4ZM15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13',
  muted:'M11 5 6 9H3v6h3l5 4ZM22 9l-6 6M16 9l6 6',
  upload:'M3 15v5h18v-5M12 3v12m-5-7 5-5 5 5',download:'M3 15v5h18v-5M12 3v12m-5-5 5 5 5-5',
  reset:'M3 4v6h6M3 10a9 9 0 1 1 1 7',flow:'M2 4h12M18 4h4M2 20h5m4 0h11M6 7c0 6 12 4 12 10m0-10c0 6-12 4-12 10',
  arrow:'M3 12h18m-6-6 6 6-6 6',prev:'M15 5l-7 7 7 7',next:'M9 5l7 7-7 7',begin:'M5 5v14M19 5 9 12l10 7Z',
  play:'M7 4l12 8-12 8Z',pause:'M7 5h3v14H7zM14 5h3v14h-3z',close:'M6 6l12 12M18 6 6 18',
  undo:'M4 10h11a5 5 0 0 1 0 10H9M9 5l-5 5 5 5',redo:'M20 10H9a5 5 0 0 0 0 10h6M15 5l5 5-5 5',
  list:'M9 6h12M9 12h12M9 18h12M3 6h1M3 12h1M3 18h1',plus:'M12 5v14M5 12h14',
  scissors:'M9 6a3 3 0 1 1-6 0 3 3 0 1 1 6 0M9 18a3 3 0 1 1-6 0 3 3 0 1 1 6 0M8 8l13 12M8 16l13-12',
  copy:'M9 9h11v12H9zM5 15H3V3h11v2',trash:'M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7M14 10v7',
  drag:'M8 5v1M8 11v1M8 17v1M15 5v1M15 11v1M15 17v1'
};
function icon(name) {
  return `<svg aria-hidden="true" class="ico" viewBox="0 0 24 24" stroke="currentColor" fill="${['play','pause','begin'].includes(name)?'currentColor':'none'}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name]}"/></svg>`;
}
for(const el of document.querySelectorAll('[data-icon]')) {
  el.insertAdjacentHTML('afterbegin',icon(el.dataset.icon));
  if(el.title) el.setAttribute('aria-label',el.title);
}
let src, info, nameOfFile, state, format, sourceLength, total, activeAt;
let time=0, playing=false, previousTick, raf, onlyIssues=false, toastTimer, dragFrom;
let minThreshold=750, mediaUrl=null, mediaClipIdx=-1, auditionStopAt=null, auditionTimer=null;
const past=[], future=[];
let corrections=new Map();
const sheetState=()=>({sheet:tsv(state.clips),corrections:new Map(corrections)});
const patches=map=>JSON.stringify([...map].sort((a,b)=>a[0]-b[0]));
function corrected(type, map=corrections) {
  return checked(CueSplice.correct(src,tsv(state.clips),type,patches(map))).subtitle;
}
const contentAt=i=>corrections.get(i)??state.plan.pieces[i].cue.text;
const mediaEl=$('mediaEl');

function clipSignatures(clips) {
  const seen=new Map();
  return clips.map(c=>{
    const base=`${c.start}:${c.end}:${c.rate}`;
    const n=seen.get(base)||0;
    seen.set(base,n+1);
    return `${base}#${n}`;
  });
}
function migrateCorrections(oldState, newState, oldMap) {
  if(!oldMap.size) return {map:new Map(),kept:0,lost:0};
  const oldSigs=clipSignatures(oldState.clips), newSigs=clipSignatures(newState.clips);
  const byKey=new Map();
  for(const [idx,text] of oldMap) {
    const piece=oldState.plan.pieces[idx];
    if(!piece) continue;
    byKey.set(`${oldSigs[piece.clip]}|${piece.source}`,text);
  }
  const next=new Map();
  newState.plan.pieces.forEach((piece,idx)=>{
    const key=`${newSigs[piece.clip]}|${piece.source}`;
    if(byKey.has(key)) next.set(idx,byKey.get(key));
  });
  const kept=next.size, lost=oldMap.size-kept;
  return {map:next,kept,lost};
}

function stopAudition() {
  auditionStopAt=null;
  clearInterval(auditionTimer); auditionTimer=null;
  if(mediaUrl&&!playing&&!mediaEl.paused) mediaEl.pause();
}
function syncMedia(clipIdx, sourceTime, rate, shouldPlay) {
  if(!mediaUrl||auditionStopAt!==null) return;
  if(mediaEl.readyState<1) return;
  const target=sourceTime/1000;
  const dur=mediaEl.duration;
  if(Number.isFinite(dur)&&target>=dur) {
    if(!mediaEl.paused) mediaEl.pause();
    $('mediaStatus').textContent=`超出媒体长度（${clock(Math.floor(dur*1000))}）`;
    return;
  }
  const desiredRate=Math.max(0.25,Math.min(4,rate/1000));
  if(Math.abs(mediaEl.playbackRate-desiredRate)>0.001) mediaEl.playbackRate=desiredRate;
  const switched=clipIdx!==mediaClipIdx;
  mediaClipIdx=clipIdx;
  const drift=Math.abs(mediaEl.currentTime-target);
  if(switched||!shouldPlay||drift>0.18) {
    try { mediaEl.currentTime=target } catch {}
  }
  $('mediaStatus').textContent=`原片 ${clock(Math.round(sourceTime))} · ${desiredRate}×`;
  if(shouldPlay&&mediaEl.paused) mediaEl.play().catch(()=>{});
  if(!shouldPlay&&!mediaEl.paused) mediaEl.pause();
}
function attachMedia(file) {
  stop(); stopAudition();
  if(mediaUrl) URL.revokeObjectURL(mediaUrl);
  mediaUrl=URL.createObjectURL(file);
  mediaClipIdx=-1;
  const isAudio=file.type.startsWith('audio/')||/\.(mp3|wav|m4a|aac|ogg|flac)$/i.test(file.name);
  $('mediaStage').classList.toggle('audio',isAudio);
  $('mediaName').textContent=file.name;
  $('mediaStatus').textContent='原片本地联动（不上传）';
  mediaEl.src=mediaUrl;
  mediaEl.load();
  $('mediaStage').hidden=false;
  tell('已本地关联音视频，可同步播放或在复核弹窗听原片切点。');
}
function clearMedia() {
  stop(); stopAudition();
  if(mediaUrl) { URL.revokeObjectURL(mediaUrl); mediaUrl=null; }
  mediaEl.removeAttribute('src'); mediaEl.load();
  $('mediaOverlay').textContent='';
  $('mediaStage').hidden=true;
  mediaClipIdx=-1;
}
function auditionRange(startMs, endMs) {
  if(!mediaUrl) return;
  stop(); stopAudition();
  const s=Math.max(0,startMs)/1000, e=Math.max(s+0.05,endMs/1000);
  mediaEl.playbackRate=1;
  try { mediaEl.currentTime=s } catch {}
  auditionStopAt=e;
  mediaEl.play().catch(()=>tell('浏览器阻止了媒体播放，请再点一次。'));
  $('mediaStatus').textContent=`试听原片 ${clock(startMs)} → ${clock(endMs)}`;
  auditionTimer=setInterval(()=>{
    if(auditionStopAt===null||mediaEl.paused||mediaEl.currentTime>=auditionStopAt) {
      stopAudition();
      if(mediaUrl) $('mediaStatus').textContent='原片本地联动';
    }
  },40);
}
mediaEl.onloadedmetadata=()=>{
  if(!state) return;
  if(Number.isFinite(mediaEl.duration)) $('mediaStatus').textContent=`原片长度 ${clock(Math.round(mediaEl.duration*1000))}`;
  seek(time);
};
mediaEl.onerror=()=>{
  if(mediaUrl) tell('当前浏览器无法解码该音视频格式，请尝试 MP4 / WebM / MP3 / WAV。');
};
$('mediaBtn').onclick=()=>$('mediaInput').click();
$('mediaInput').onchange=e=>{ if(e.target.files[0]) attachMedia(e.target.files[0]); e.target.value=''; };
$('mediaClear').onclick=clearMedia;
$('mediaMute').onclick=()=>{
  mediaEl.muted=!mediaEl.muted;
  $('mediaMute').innerHTML=icon(mediaEl.muted?'muted':'volume');
  $('mediaMute').setAttribute('aria-label',mediaEl.muted?'取消静音':'静音');
};

const labels={left:'截头',right:'截尾',short:'过短',overlap:'重叠'};
const describe=flags=>flags.map(f=>labels[f]).join(' · ');
const tsv=clips=>clips.map(c=>[clock(c.start),clock(c.end),c.rate/1000].join('\t')).join('\n')+'\n';
function checked(raw) {
  const r=JSON.parse(raw);
  if(!r.ok) throw new Error(r.error);
  return r;
}
function tell(text) {
  if($('modal').open) { $('error').textContent=text; $('error').hidden=false; return }
  clearTimeout(toastTimer);
  $('toast').textContent=text; $('toast').hidden=false;
  toastTimer=setTimeout(()=>$('toast').hidden=true,3800);
}
function attempt(fn) { try { fn() } catch(e) { tell(e.message) } }
function dialog(title,html,buttons) {
  stop(); stopAudition();
  $('dialogTitle').textContent=title;
  $('content').innerHTML=html; // Static markup and computed numbers only.
  $('error').hidden=true; $('actions').replaceChildren();
  buttons.forEach(([label,fn],i)=>{
    const btn=document.createElement('button');
    btn.textContent=label;
    if(i===buttons.length-1) btn.className='primary';
    btn.onclick=()=>attempt(fn);
    $('actions').append(btn);
  });
  if(!$('modal').open) $('modal').showModal();
}
function closeDialog() { stopAudition(); $('modal').close() }
$('close').onclick=closeDialog;
$('modal').addEventListener('close',stopAudition);

function load(text,name,edits) {
  const data=checked(CueSplice.inspectSource(text));
  const nextFormat=text.trimStart().startsWith('WEBVTT')?'vtt':'srt';
  const sheet=edits || '0 '+clock(data.duration);
  const out=checked(CueSplice.conform(text,sheet,minThreshold,nextFormat));
  src=text; info=data; nameOfFile=name; format=nextFormat;
  past.length=future.length=0; onlyIssues=false;
  $('sampleTag').hidden=!edits;
  $('fileName').textContent=name;
  refresh(out,0);
}
function demo() { load(bakery.source,'凌晨四点的面包店.srt',bakery.edits) }
function pushHistory() {
  past.push(sheetState());
  if(past.length>60) past.shift();
  future.length=0;
}
function change(sheet,focus=0) {
  const out=checked(CueSplice.conform(src,sheet,minThreshold,format));
  if(tsv(out.clips)===tsv(state.clips)) return;
  pushHistory();
  const {map,kept,lost}=migrateCorrections(state,out,corrections);
  if(lost>0&&kept>0) tell(`已保留 ${kept} 条未变动片段的文字修订；${lost} 条已重置，可撤销恢复。`);
  else if(lost>0) tell('已重新剪辑，旧版文字修订可随撤销恢复。');
  else if(kept>0) tell(`已保留 ${kept} 条未变动片段的文字修订。`);
  refresh(out,focus,map);
}
function historyStep(from,to) {
  if(!from.length) return;
  const older=from.at(-1);
  const sameSheet=older.sheet===tsv(state.clips);
  const savedTime=time;
  const out=checked(CueSplice.conform(src,older.sheet,minThreshold,format));
  to.push(sheetState()); from.pop();
  refresh(out,0,new Map(older.corrections),sameSheet?savedTime:null);
}
function updateThreshold(val) {
  if(!/^\d+$/.test(val)||+val>359999999) {
    $('minMs').value=String(minThreshold);
    throw Error('过短阈值须为 0 至 359999999 之间的整数毫秒');
  }
  const next=+val;
  if(next===minThreshold) return;
  minThreshold=next;
  const out=checked(CueSplice.conform(src,tsv(state.clips),minThreshold,format));
  refresh(out,0,new Map(corrections),time);
}
$('minMs').onchange=e=>attempt(()=>updateThreshold(e.target.value.trim()));

function refresh(out,focus,revision=new Map(),keepTime=null) {
  corrections=revision;
  $('revisionCount').textContent='已修订 '+corrections.size+' 条';
  stop(); stopAudition(); state=out; mediaClipIdx=-1;
  sourceLength=Math.max(info.duration,...state.clips.map(c=>c.end));
  total=state.plan.boundaries.at(-1);
  activeAt=indexCues(state.plan.pieces);
  $('oldTime').textContent=clock(sourceLength);
  $('newTime').textContent=$('total').textContent=clock(total);
  $('scrub').max=total;
  $('play').disabled=$('scrub').disabled=!total;
  $('previous').disabled=$('next').disabled=!state.plan.pieces.length;
  $('count').textContent=state.clips.length;
  $('cueCount').textContent=state.plan.pieces.length;
  $('warnings').textContent=state.review;
  $('stats').textContent=`原字幕 ${info.cues.length} 条 · 移除 ${state.dropped.length} · 多次使用 ${state.repeated}`;
  $('undo').disabled=!past.length; $('redo').disabled=!future.length;
  $('add').disabled=state.clips.length>=500;
  renderCuts(); renderResults(); drawTimeline($('chart'),state,sourceLength);
  seek(keepTime!==null?keepTime:state.plan.boundaries[Math.min(focus,state.clips.length-1)]);
  if(keepTime===null) {
    const row=$('cuts').children[focus];
    if(row) $('cuts').scrollTop=Math.max(0,row.offsetTop-$('cuts').children[0].offsetTop-155);
  }
}
function seek(ms) {
  time=Math.max(0,Math.min(Math.floor(ms),total));
  const idx=state.plan.boundaries.findIndex(b=>b>time);
  const i=idx===-1?state.clips.length-1:idx-1;
  const cut=state.clips[i], x=total?time/total*100:0;
  const sourceTime=Math.min(cut.end,cut.start+(time-state.plan.boundaries[i])*cut.rate/1000);
  $('time').textContent=clock(time);
  $('cursor').style.left=x+'%';
  $('originalCursor').style.left=sourceTime/sourceLength*100+'%';
  $('scrub').value=time; $('scrub').style.setProperty('--pc',x+'%');
  const active=activeAt(time);
  const plain=active.map(j=>contentAt(j).replace(/<\/?[biu]>/gi,'')).join('\n');
  const text=plain || (time===total?'预览结束':'· · ·');
  if($('preview').textContent!==text) $('preview').textContent=text;
  if(mediaUrl&&$('mediaOverlay').textContent!==plain) $('mediaOverlay').textContent=plain;
  syncMedia(i,sourceTime,cut.rate,playing);
  const row=$('cuts').children[i];
  if(row&&!row.classList.contains('active')) {
    $('cuts').querySelector('.active')?.classList.remove('active');row.classList.add('active');
  }
  for(const r of $('results').querySelectorAll('.active')) if(!active.includes(+r.dataset.row)) r.classList.remove('active');
  for(const id of active) $('cue'+id)?.classList.add('active');
}
function stop() {
  cancelAnimationFrame(raf); playing=false;
  if(mediaUrl&&auditionStopAt===null&&!mediaEl.paused) mediaEl.pause();
  $('play').innerHTML=icon('play'); $('play').setAttribute('aria-label','播放字幕预览');
}
function togglePlay() {
  if(playing) return stop();
  if(!total) return;
  stopAudition();
  if(time>=total) seek(0);
  playing=true; previousTick=performance.now()-time;
  $('play').innerHTML=icon('pause'); $('play').setAttribute('aria-label','暂停');
  seek(time);
  const tick=now=>{seek(now-previousTick); if(time>=total) stop(); else raf=requestAnimationFrame(tick)};
  raf=requestAnimationFrame(tick);
}
$('play').onclick=togglePlay;
$('scrub').oninput=e=>{stop();seek(+e.target.value)};
$('begin').onclick=()=>{stop();seek(0)};
$('next').onclick=()=>{stop();seek(state.plan.pieces.find(p=>p.cue.start>time)?.cue.start??total)};
$('previous').onclick=()=>{stop();seek(state.plan.pieces.findLast(p=>p.cue.start<time)?.cue.start??0)};
$('chart').onclick=e=>{
  stop();
  const i=e.target.closest('[data-seg]')?.dataset.seg;
  const rect=$('chart').getBoundingClientRect();
  if((e.clientY-rect.top)/Math.max(1,rect.height)>0.64) seek(Math.round((e.clientX-rect.left)/rect.width*total));
  else if(i!=null) seek(state.plan.boundaries[i]);
};
$('undo').onclick=()=>historyStep(past,future);
$('redo').onclick=()=>historyStep(future,past);
document.addEventListener('keydown',e=>{
  if($('modal').open || e.target.matches('input,button,textarea,select')) return;
  if(e.code==='Space') { e.preventDefault();togglePlay() }
  if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='z') { e.preventDefault(); $(e.shiftKey?'redo':'undo').click() }
});
function modify(fn,focus) {
  const list=state.clips.slice();
  fn(list); change(tsv(list),focus);
}
function move(i,j) {
  if(i!==j&&j>=0&&j<state.clips.length) modify(list=>list.splice(j,0,list.splice(i,1)[0]),j);
}
function renderCuts() {
  const area=$('cuts');
  area.innerHTML=state.clips.map((c,i)=>`<div class="cut" style="--c:${color(i)}">
    <button class="num" draggable="true" title="拖动排序，点击定位或移动片段" aria-label="调整片段 ${i+1}">${icon('drag')}<b>${two(i+1)}</b></button>
    <input aria-label="片段 ${i+1} 入点" value="${clock(c.start)}">
    <input aria-label="片段 ${i+1} 出点" value="${clock(c.end)}">
    <span class="speed"><input inputmode="decimal" aria-label="片段 ${i+1} 倍速" value="${c.rate/1000}"></span>
    <span class="ops"><button class="plain iconOnly" title="复制片段" aria-label="复制片段 ${i+1}">${icon('copy')}</button><button class="plain iconOnly" title="移除片段" aria-label="移除片段 ${i+1}" ${state.clips.length===1?'disabled':''}>${icon('trash')}</button></span></div>`).join('');
  Array.from(area.children).forEach((row,i)=>{
    const [handle,copy,del]=row.querySelectorAll('button');
    handle.onclick=()=>{
      stop();seek(state.plan.boundaries[i]);
      const actions=[];
      if(i>0) actions.push(['上移',()=>{move(i,i-1);closeDialog()}]);
      if(i<state.clips.length-1) actions.push(['下移',()=>{move(i,i+1);closeDialog()}]);
      dialog('片段 '+two(i+1),'<p>原片 '+clock(state.clips[i].start)+' 至 '+clock(state.clips[i].end)+'<br>成片 '+clock(time)+' 至 '+clock(state.plan.boundaries[i+1])+'</p>',[...actions,['从这里预览',()=>{closeDialog();togglePlay()}]]);
    };
    handle.ondragstart=e=>{dragFrom=i;e.dataTransfer.setData('text/plain',String(i));e.dataTransfer.effectAllowed='move'};
    handle.ondragend=()=>{dragFrom=null;area.querySelectorAll('.dragover').forEach(r=>r.classList.remove('dragover'))};
    row.ondragover=e=>{if(dragFrom!=null){e.preventDefault();row.classList.add('dragover')}};
    row.ondragleave=()=>row.classList.remove('dragover');
    row.ondrop=e=>{if(dragFrom!=null){e.preventDefault();row.classList.remove('dragover');move(dragFrom,i);dragFrom=null}};
    copy.onclick=()=>attempt(()=>modify(list=>list.splice(i,0,list[i]),i+1));
    del.onclick=()=>attempt(()=>modify(list=>list.splice(i,1),i));
    for(const input of row.querySelectorAll('input')) {
      input.onfocus=()=>{stop();input.select()};
      input.onkeydown=e=>{
        if(e.key==='Escape') input.value=input.defaultValue;
        if(['Enter','Escape'].includes(e.key)) input.blur();
      };
      input.onchange=()=>{
        const values=Array.from(row.querySelectorAll('input')).map(el=>el.value.trim());
        try {
          if(values.some(v=>!v||/\s|#/.test(v))) throw Error('请在每格输入一个有效值');
          if(CueSplice.parseClock(values[0])<0) throw Error('入点格式有误，请填写秒数或时分秒');
          if(CueSplice.parseClock(values[1])<0) throw Error('出点格式有误，请填写秒数或时分秒');
          const sheet=tsv(state.clips).trim().split('\n');
          sheet[i]=values.join('\t');change(sheet.join('\n'),i);
        } catch(e) { tell(e.message) }
        if(input.isConnected) input.value=input.defaultValue;
      };
    }
  });
}
function renderResults() {
  $('all').setAttribute('aria-pressed',!onlyIssues); $('issues').setAttribute('aria-pressed',onlyIssues);
  const area=$('results'), list=state.plan.pieces;
  area.replaceChildren();area.scrollTop=0;
  let from=0;
  function more() {
    area.querySelector('.more')?.remove();
    let count=0;
    for(;from<list.length&&count<100;from++) {
      const p=list[from],idx=from;
      if(onlyIssues&&!p.flags.length) continue;
      const btn=document.createElement('button');
      btn.className='result';btn.dataset.row=idx; btn.id='cue'+idx;
      btn.style.setProperty('--c',color(p.clip));
      btn.innerHTML='<span class="at">'+clock(p.cue.start)+'</span><span class="text"></span><span class="'+(p.flags.length?'warn':'ok')+'">'+(describe(p.flags)||'正常')+'</span>';
      btn.children[1].textContent=(corrections.has(idx)?'✎ ':'')+contentAt(idx);
      btn.onclick=()=>detail(idx);
      area.append(btn);count++;
    }
    if(from<list.length) {
      const b=document.createElement('button');b.textContent='继续加载';b.className='plain more';b.onclick=more;area.append(b);
    }
    if(!area.children.length) area.innerHTML='<p class="empty">'+(onlyIssues?'没有需要复核的字幕':'片段没有覆盖原字幕，请调整入点和出点。')+'</p>';
  }
  more();
}
$('issues').onclick=()=>{onlyIssues=true;renderResults();seek(time)};
$('all').onclick=()=>{onlyIssues=false;renderResults();seek(time)};
function detail(id) {
  const {source,clip,cue,flags}=state.plan.pieces[id], original=info.cues[source], cut=state.clips[clip];
  seek(cue.start);
  const notes={
    left:'剪掉了句首，请核对文字起点。',
    right:'剪掉了句尾，请核对未说完的文字。',
    short:`显示不足 ${minThreshold} 毫秒，可能读不完。`,
    overlap:'与另一条字幕重叠，请确认是否为多人对白。',
  };
  const buttons=[['恢复原文',()=>{$('copyText').value=cue.text}]];
  if(mediaUrl) {
    const lo=Math.max(original.start,cut.start), hi=Math.min(original.end,cut.end);
    buttons.push(['听原片此段',()=>auditionRange(lo,hi)]);
  }
  buttons.push(['播放',()=>{closeDialog();togglePlay()}]);
  buttons.push(['保存文字',()=>{
    const text=$('copyText').value, prevText=contentAt(id);
    if(text===prevText) { closeDialog(); return; }
    const updated=new Map(corrections);
    if(text===cue.text) updated.delete(id); else updated.set(id,text);
    if(updated.size) corrected(format,updated);
    pushHistory();
    corrections=updated;
    $('revisionCount').textContent='已修订 '+corrections.size+' 条';
    $('undo').disabled=!past.length; $('redo').disabled=!future.length;
    const row=$('cue'+id);
    if(row) row.children[1].textContent=(updated.has(id)?'✎ ':'')+contentAt(id);
    seek(cue.start); closeDialog();tell('文字已更新，可用撤销恢复。');
  }]);
  dialog('成片第 '+(id+1)+' 条 · 片段 '+two(clip+1),
    `<label>成片文字（仅本次出现）<textarea id="copyText"></textarea></label><p>原片第 ${source+1} 条　${clock(original.start)} → ${clock(original.end)}<br>成片第 ${id+1} 条　${clock(cue.start)} → ${clock(cue.end)}</p>
    <p class="warn">${flags.map(f=>notes[f]).join('<br>')||'未发现截断、过短或重叠。'}</p>`,
    buttons);
  $('copyText').value=contentAt(id);
}
function getFile(file,source) {
  const limit=source?5*1024*1024:256*1024;
  if(file.size>limit) throw Error(source?'字幕限 5 MiB':'清单限 256 KiB');
  return file.arrayBuffer().then(data=>{
    try { return new TextDecoder('utf-8',{fatal:true}).decode(data) }
    catch { throw Error('无法读取文件，请先转为 UTF-8 编码') }
  });
}
function importDialog(isSource,file) {
  let fileName=isSource?'粘贴的字幕.srt':'',reading=false;
  const header=isSource?'导入原片字幕':'编辑剪辑清单';
  dialog(header,(isSource?
    '<p>选择 UTF-8 编码的 SRT 或 WebVTT，也可以直接粘贴。载入后将替换当前字幕与剪辑清单。</p>':
    '<p>每行依次填写原片入点、出点、倍速，用空格或 Tab 分隔。按行拼接，支持调序和重复。</p><label>清单格式<select id="sheetType"><option value="tsv">时间清单 · TSV</option><option value="edl">CMX 3600 · 单素材非丢帧直切 EDL</option></select></label><div id="edlOpts" class="inline" hidden><label>EDL 帧率<select id="edlFps"><option value="24">24 fps</option><option value="25" selected>25 fps (PAL)</option><option value="30">30 fps</option><option value="50">50 fps</option><option value="60">60 fps</option></select></label><label>源素材起始时码<input id="edlOrigin" value="00:00:00:00" placeholder="00:00:00:00"></label></div>')+
    '<input type="file" aria-label="选择本地文件" id="upload" accept="'+(isSource?'.srt,.vtt,.txt':'.tsv,.edl,.txt')+'"><textarea id="paste" aria-label="输入内容" spellcheck="false"></textarea>',
    [['取消',closeDialog],[isSource?'载入字幕':'应用剪辑',()=>{
      if(reading) throw Error('文件读取中，请稍等');
      const text=$('paste').value;
      if(new Blob([text]).size>(isSource?5242880:262144)) throw Error('输入超过大小限制');
      if(isSource) load(text,fileName.startsWith('粘贴的')&&text.trimStart().startsWith('WEBVTT')?'粘贴的字幕.vtt':fileName);
      else if($('sheetType').value==='edl') {
        const clean=text.replace(/^\uFEFF/,'').replace(/^[ \t]*# CMX[^\r\n]*\r?\n/,'');
        const fps=$('edlFps').value, origin=$('edlOrigin').value.trim()||'00:00:00:00';
        const tag=origin==='00:00:00:00'?`# CMX${fps}`:`# CMX${fps} ORIGIN ${origin}`;
        change(tag+'\n'+clean);
      } else {
        const clean=text.replace(/^\uFEFF/,'');
        if(/^[ \t]*# CMX/.test(clean)||/^(TITLE:|FCM:)/m.test(clean)) throw Error('请先选择 CMX 3600，确认帧率、单一素材和源素材起始时码');
        change(text);
      }
      closeDialog();
    }]]);
  const editor=$('paste');
  if(!isSource) {
    editor.value=tsv(state.clips);
    $('sheetType').onchange=()=>{$('edlOpts').hidden=$('sheetType').value!=='edl'};
  } else {
    editor.placeholder='1\n00:00:01,000 --> 00:00:03,000\n第一句字幕';
  }
  async function fill(f) {
    if(!f) return;
    $('error').hidden=true;reading=true;editor.disabled=$('upload').disabled=true;
    try { editor.value=await getFile(f,isSource);fileName=f.name }
    catch(e) { if(editor.isConnected){editor.value='';tell(e.message)} }
    finally { reading=false;if(editor.isConnected) editor.disabled=$('upload').disabled=false }
  }
  $('upload').onchange=e=>fill(e.target.files[0]); if(file) fill(file);
}
$('sourceBtn').onclick=()=>importDialog(true);
$('editList').onclick=()=>importDialog(false);
$('loadDemo').onclick=()=>dialog('重新载入示例','<p>当前字幕和剪辑将被替换。需要保留时，请先导出。</p>',[['取消',closeDialog],['载入示例',()=>{demo();closeDialog()}]]);
$('add').onclick=()=>{
  dialog('添加片段','<p>按原片时间填写，支持秒数和时分秒。新片段将加在成片末尾。</p><div class="inline"><label>入点<input id="a" value="0"></label><label>出点<input id="b" value="'+clock(info.duration)+'"></label></div><label>倍速（0.25 至 4）<input id="speed" value="1"></label>',
    [['取消',closeDialog],['添加片段',()=>{
      const fields=['a','b','speed'].map(id=>$(id).value.trim());
      if(fields.some(f=>!f||/\s|#/.test(f))) throw Error('每格都需要一个有效值');
      change(tsv(state.clips)+fields.join('\t'),state.clips.length);closeDialog();
    }]]);
};
$('compact').onclick=()=>{
  dialog('按原字幕去空白','<p>根据原字幕覆盖范围重新生成清单，替换现有剪辑。只分析时间码，无字幕的音乐和对白也可能被移除。末段止于最后一句结束。</p><div class="inline"><label>最短空白（毫秒）<input id="gap" type="number" value="1200"></label><label>单侧留白（毫秒）<input id="pad" type="number" value="150"></label></div>',
    [['取消',closeDialog],['生成清单',()=>{
      const values=[$('gap').value,$('pad').value];
      if(values.some(v=>!/^\d+$/.test(v)||+v>60000)) throw Error('请填入不超过 60000 的非负整数');
      const result=checked(CueSplice.compactEdits(src,+values[0],+values[1]));
      change(tsv(result.clips));closeDialog();
    }]]);
};
function save(data,ext) {
  const a=document.createElement('a');
  a.download=nameOfFile.replace(/\.[^.]+$/,'')+'-cut.'+ext;
  const url=URL.createObjectURL(new Blob([data],{type:'application/octet-stream'}));
  a.href=url;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);
}
function report() {
  const span=({start,end})=>({start,end});
  const sourceSpan=({start,end,id})=>id?{start,end,id}:{start,end};
  const {clips,plan:{boundaries,pieces},review,threshold,repeated,dropped,version}=state;
  const correctedIds=[...corrections.keys()].sort((a,b)=>a-b);
  save(JSON.stringify({version,format,corrected:correctedIds,threshold,review,dropped,repeated,clips,sources:info.cues.map(sourceSpan),
    plan:{boundaries,pieces:pieces.map(p=>({...p,cue:span(p.cue)}))}},null,2),'json');
}
$('report').onclick=report;
$('export').onclick=()=>{
  const count=state.plan.pieces.length;
  dialog('导出成片字幕',`<p>${count} 条字幕，成片时长 ${clock(total)}。${state.review?'有 '+state.review+' 条待复核。':''}${corrections.size?'已修订 '+corrections.size+' 条，逐字稿与可读性检查采用修订后的内容。':''}</p>
    <label>字幕格式<select id="format"><option value="srt">SubRip (.srt)</option><option value="vtt">WebVTT (.vtt)</option></select></label>
    <p>导出会重排序号，略去原 ID、注释和标头说明。WebVTT 定位参数仅在 VTT 中保留。</p>
    <label>交付附件<select id="extra"><option value="md">复核清单 · Markdown（不含正文）</option><option value="txt">时间码逐字稿 · TXT（含正文）</option><option value="ffmeta">剪辑章节 · FFmetadata</option></select></label>
    <label id="rateLabel">读速上限（字/秒）<input id="cps" type="number" min="1" max="999" value="15"></label>
    <p id="extraHint">清单检查读速、超过 2 行或单行超过 42 字的字幕。JSON 追溯报告不含正文。</p>`,
    [['保存清单',()=>save(tsv(state.clips),'tsv')],['保存报告',report],['下载附件',()=>{
      const kind=$('extra').value, cps=kind==='md'?Number($('cps').value):15;
      if(!Number.isInteger(cps)||cps<1||cps>999) throw Error('读速上限须为 1 到 999 的整数');
      const data=checked(CueSplice.deliver(src,tsv(state.clips),minThreshold,patches(corrections),kind,cps));
      save(data.body,kind);
    }],['下载字幕',()=>{
      if(!count) throw Error('当前没有可导出的字幕，请调整剪辑范围');
      const type=$('format').value;
      const body=corrections.size?corrected(type):type===format?state.subtitle:checked(CueSplice.conform(src,tsv(state.clips),minThreshold,type)).subtitle;
      save(body,type);closeDialog();
    }]]);
  $('format').value=format;
  const hints={md:$('extraHint').textContent,txt:'按成片顺序保留每句的起止时间和修订正文，略去样式。',ffmeta:'每个非零时长片段生成一个章节，可用 FFmpeg 写入视频。'};
  $('extra').onchange=()=>{
    $('rateLabel').hidden=$('extra').value!=='md';
    $('extraHint').textContent=hints[$('extra').value];
  };
};
$('help').onclick=()=>dialog('使用说明',`<p><strong>1　导入原片字幕（可选关联本地音视频）</strong><br>拖入 UTF-8 编码的 SRT 或 WebVTT，或粘贴原文。点击「关联音视频」或直接拖入本地 MP4 / WAV，即可在浏览器离线同步预览和听声复核。</p>
<p><strong>2　还原你的剪辑</strong><br>录入保留的原片区间和倍速，或导入 TSV / 多帧率 CMX 3600 EDL（24/25/30/50/60 fps，支持源时码偏移）。拖动编号调序，手机上点编号上移或下移。</p>
<p><strong>3　回放与复核</strong><br>按空格播放字幕，点色块定位。点字幕查看原片位置、听原片切点或修订成片文字。未变动片段的文字修订在调整其他片段时会自动保留，且文字修改与剪辑共用撤销栈。</p>
<p><strong>4　保存</strong><br>「工程」可保存字幕、清单、修订和播放位置。用「查找替换」统一人名，用「双点校准」另存时间修正后的副本。刷新前请保存工程。</p>`,
    [['载入示例',()=>$('loadDemo').click()],['知道了',closeDialog]]);
document.ondragover=e=>{
  if(!e.dataTransfer.types.includes('Files')) return;
  e.preventDefault(); if(!$('modal').open) $('drop').hidden=false;
};
document.ondragleave=e=>{if(!e.relatedTarget)$('drop').hidden=true};
document.ondrop=e=>{
  if(!e.dataTransfer.files.length) return;
  e.preventDefault(); $('drop').hidden=true;
  if(!$('modal').open) {
    const f=e.dataTransfer.files[0];
    if(f.type.startsWith('video/')||f.type.startsWith('audio/')||/\.(mp4|mov|webm|mkv|m4v|mp3|wav|m4a|aac|ogg|flac)$/i.test(f.name)) {
      attachMedia(f);
    } else {
      importDialog(!/\.(tsv|edl)$/i.test(f.name),f);
    }
  }
};
demo();
new ResizeObserver(()=>drawTimeline($('chart'),state,sourceLength)).observe($('chart'));
