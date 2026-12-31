'use strict';

// A project stores inputs only. Always recompute the plan before replacing the editor.
const projectLimit = 48 * 1024 * 1024;
function projectFile() {
  const data=JSON.stringify({
    schema:'CueSplice/1', name:nameOfFile, source:src, edits:tsv(state.clips),
    threshold:minThreshold, position:time, changes:JSON.parse(patches(corrections))
  });
  if(new Blob([data]).size>projectLimit) throw Error('工程超过 48 MiB，请分段保存');
  save(data,'cuesplice');
}
function restoreProject(data) {
  const integer=n=>Number.isInteger(n)&&n>=0&&n<=359999999;
  if(data?.schema!=='CueSplice/1'||typeof data.name!=='string'||!data.name||
    data.name.length>1024||/[/\\\x00-\x1f]/.test(data.name)||
    typeof data.source!=='string'||new Blob([data.source]).size>5242880||
    typeof data.edits!=='string'||data.edits.length>262144||
    !integer(data.threshold)||!integer(data.position)||!Array.isArray(data.changes)||
    data.changes.length>100000||!data.changes.every(p=>Array.isArray(p)&&p.length===2&&integer(p[0])&&typeof p[1]==='string')) {
    throw Error('工程版本或内容无效，当前编辑已保留');
  }
  const kind=data.source.trimStart().startsWith('WEBVTT')?'vtt':'srt';
  const nextInfo=checked(CueSplice.inspectSource(data.source));
  const next=checked(CueSplice.conform(data.source,data.edits,data.threshold,kind));
  if(data.position>next.plan.boundaries.at(-1)) throw Error('播放位置超出工程时长');
  checked(CueSplice.correct(data.source,data.edits,kind,JSON.stringify(data.changes)));
  clearMedia();
  src=data.source; info=nextInfo; nameOfFile=data.name; format=kind;
  $('fileName').textContent=nameOfFile; $('sampleTag').hidden=true;
  minThreshold=data.threshold; $('minMs').value=String(minThreshold);
  past.length=future.length=0; onlyIssues=false;
  refresh(next,0,new Map(data.changes),data.position);
}
$('project').onclick=()=>{
  dialog('本地工程', '<p>保存原字幕、剪辑清单、文字修订、过短阈值和播放位置。工程含正文，请妥善保管。音视频与撤销记录不写入文件。</p>'+
    '<label>恢复已有工程<input type="file" id="projectInput" accept=".cuesplice"></label>'+
    '<p>恢复会替换当前编辑并解除音视频关联。需要保留时，请先保存。</p>',
    [['恢复工程',async()=>{
      const input=$('projectInput'), file=input.files[0];
      try {
        if(!file||file.size>projectLimit) throw Error('请选择 48 MiB 内的 .cuesplice 工程');
        const bytes=await file.arrayBuffer();
        if(!input.isConnected||!$('modal').open||file!==input.files[0]) return;
        restoreProject(JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes)));
        closeDialog(); tell('工程已恢复，音视频可重新关联');
      } catch(e) { tell(e instanceof SyntaxError?'工程文件损坏，当前编辑已保留':e.message) }
    }],['保存工程',projectFile]]);
};

// Literal, case-sensitive replacement. Never treat user text as a regex or
// replacement template, and keep formatting tags out of the search domain.
function replacementPlan() {
  const find=$('findText').value, replacement=$('replaceText').value;
  if(!find) throw Error('请输入查找内容');
  if(/[<>]/.test(find+replacement)) throw Error('请只输入文字，不含尖括号');
  const changes=new Map(corrections), preview=[];
  let count=0, size=0, first=-1;
  for(let i=0;i<state.plan.pieces.length;i++) {
    const piece=state.plan.pieces[i];
    if($('scope').value==='issues'&&!piece.flags.length) continue;
    const original=contentAt(i);
    if(!original.includes(find)) continue;
    if(original.length>8192) throw Error('第 '+(i+1)+' 条过长，请单独编辑');
    let length=original.length;
    const updated=original.split(/(<\/?[biu]>)/i).map((part,j)=>{
      if(j%2) return part;
      const parts=part.split(find);
      length+=(parts.length-1)*(replacement.length-find.length);
      if(length>8192) throw Error('第 '+(i+1)+' 条替换后过长');
      return parts.join(replacement);
    }).join('');
    if(original===updated) continue;
    if(first<0) first=i;
    if(preview.length<4) preview.push('#'+(i+1)+'  '+clock(piece.cue.start)+'\n'+original+' → '+updated);
    count++; size+=updated.length;
    if(size>10485760) throw Error('修订内容过多，请分批处理');
    if(updated===piece.cue.text) changes.delete(i); else changes.set(i,updated);
  }
  return {changes,count,first,preview};
}
$('replace').onclick=()=>{
  let draft=null;
  dialog('查找替换','<div class="inline"><label>查找<input id="findText" maxlength="256"></label><label>替换为<input id="replaceText" maxlength="256" placeholder="留空即删除"></label></div>'+
    '<label>范围<select id="scope"><option value="all">全部成片字幕</option><option value="issues">仅待复核</option></select></label>'+
    '<pre id="matchPreview">区分大小写，跳过基础样式标签。先预览再应用，可一次撤销。</pre>',
    [['预览替换',()=>{
      draft=replacementPlan();
      $('matchPreview').textContent='将修改 '+draft.count+' 条'+(draft.count>4?'（显示前 4 条）':'')+'\n'+draft.preview.join('\n');
      $('actions').lastChild.disabled=!draft.count;
      $('error').hidden=true;
    }],['应用替换',()=>{
      if(!draft?.count) return;
      corrected(format,draft.changes);
      pushHistory();
      refresh(state,0,draft.changes,state.plan.pieces[draft.first].cue.start);
      closeDialog(); tell('已更新 '+draft.count+' 条，可撤销');
    }]]);
  $('scope').value=onlyIssues?'issues':'all';
  $('actions').lastChild.disabled=true;
  for(const id of ['scope','findText','replaceText']) $(id).oninput=$(id).onchange=()=>{
    draft=null; $('actions').lastChild.disabled=true;
    $('matchPreview').textContent='参数已更改，请预览替换。';
  };
  $('findText').focus();
};

$('sync').onclick=()=>{
  if(!state.plan.pieces.length) return tell('没有可校准的成片字幕');
  const end=clock(total);
  dialog('双点校准 · 导出副本','<p>在成片中找两处对白，输入当前字幕时间与视频中实际发声时间。可填秒数或时分秒。两点之外按相同比例延伸。</p>'+
    [1,2].map(n=>'<div class="inline"><label>字幕时间 '+n+'<input id="sub'+n+'" value="'+(n===1?'0':end)+'"></label><label>视频时间 '+n+'<input id="video'+n+'" value="'+(n===1?'0':end)+'"></label></div>').join('')+
    '<p>只校准下载副本，格式跟随原字幕。工程、章节、复核清单及追溯报告保持原时间。</p>',
    [['取消',closeDialog],['下载校准字幕',()=>{
      const anchors=['sub1','video1','sub2','video2'].map(id=>$(id).value.trim());
      if(anchors.some(s=>!s||s.includes(','))) throw Error('请填写四个时间，小数使用点号');
      const copy=checked(CueSplice.syncPlan(src,tsv(state.clips),format,patches(corrections),anchors.join(',')));
      save(copy.subtitle,'sync.'+format); closeDialog();
    }]]);
};
