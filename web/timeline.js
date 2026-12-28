'use strict';
// All path coordinates use each track's own clock. The only strings injected
// into the SVG are numeric values, static colors and generated labels.
const palette = ['#b79bfd','#89e5c9','#ffb477','#8bb8ff','#ef91c0','#d6e37f'];
const color = i => palette[i % palette.length];
const two = n => String(n).padStart(2, '0');
function clock(ms, full = false) {
  const s = Math.floor(ms / 1000);
  return (s >= 3600 || full ? two(Math.floor(s/3600)) + ':' : '') +
    two(Math.floor(s/60) % 60) + ':' + two(s % 60) + '.' + String(ms % 1000).padStart(3, '0');
}
function drawTimeline(svg, report, oldDuration) {
  const width = svg.clientWidth;
  const {clips,plan:{boundaries,pieces}} = report;
  const length = boundaries.at(-1);
  const oldX = t => t / oldDuration * width;
  const newX = t => t / Math.max(1,length) * width;
  const mark = (x,y,text,anchor='start',fill='#a4a5b0',size=11) =>
    `<text x="${x}" y="${y}" font-size="${size}" text-anchor="${anchor}" fill="${fill}">${text}</text>`;
  const n = width < 440 ? 4 : width < 830 ? 6 : 10;
  let grid='',paths='',blocks='',cues='';
  for(let i=0;i<=n;i++) {
    const x = i*width/n;
    const anchor = i===0?'start':i===n?'end':'middle';
    const tick = duration => {
      const ms=Math.round(i*duration/n);
      const value = clock(ms);
      if (duration >= n*1000) return value.split('.')[0];
      return duration < n*100 ? ms+'ms' : value.slice(3,-1);
    };
    grid += mark(x,13,tick(oldDuration),anchor) + mark(x,189,tick(length),anchor);
    grid += `<path d="M${x} 19V174" stroke="#ffffff13" stroke-dasharray="2 4"/>`;
  }
  grid+='<rect y="26" width="100%" height="36" rx="5" fill="#303138"/><rect y="130" width="100%" height="36" rx="5" fill="#303138"/>';
  function block(x,end,y,i,label) {
    const w = Math.max(.6,end-x-2), c=color(i);
    const title = two(i+1)+(w>116 ? '  /  '+label : '');
    return `<g data-seg="${i}" style="cursor:pointer"><rect x="${x+1}" y="${y}" width="${w}" height="36" rx="4" fill="${c}"/>` +
      (w>24 ? mark(x+1+w/2,y+19,title,'middle','#14151a',12) : '') + '</g>';
  }
  clips.forEach(({start,end,rate},i)=>{
    const a=oldX(start), b=oldX(end), c=newX(boundaries[i]), d=newX(boundaries[i+1]);
    const path=`M${a} 60C${a} 97 ${c} 95 ${c} 132H${d}C${d} 95 ${b} 97 ${b} 60Z`;
    paths+=`<path d="${path}" fill="${color(i)}" fill-opacity=".22" stroke="${color(i)}" stroke-opacity=".5" stroke-width=".75" data-seg="${i}" style="cursor:pointer"/>`;
    blocks+=block(a,b,26,i,((end-start)/1000).toFixed(2)+'s')+block(c,d,130,i,rate/1000+'×');
  });
  // Keep rendering bounded for full-length transcripts. The ledger remains complete.
  if(pieces.length <= 3000) {
    for(const p of pieces) {
      const x=newX(p.cue.start),w=newX(p.cue.end)-x;
      cues+=`<rect x="${x+2}" y="157" width="${Math.max(0,w-4)}" height="4" rx="2" fill="#070b20" opacity=".36"/>`;
    }
  }
  svg.innerHTML = grid+paths+blocks+'<g pointer-events="none">'+cues+'</g>';
}
// Playback is indexed once per edit, avoiding a full scan on each frame.
function indexCues(pieces) {
  let end=0;
  const latest=pieces.map(p=>end=Math.max(end,p.cue.end));
  return t=>{
    let lo=0,hi=pieces.length;
    while(lo<hi) {
      const mid=(lo+hi)>>>1;
      if(latest[mid]<=t) lo=mid+1;
      else hi=mid;
    }
    const active=[];
    for(let i=lo;i<pieces.length && pieces[i].cue.start<=t && active.length<4;i++) {
      if(pieces[i].cue.end>t) active.push(i);
    }
    return active;
  };
}
