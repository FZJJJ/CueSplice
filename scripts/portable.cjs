// Build one auditable offline HTML file from the tested static assets.
// Pin each inline script by digest. Keep the network and forms disabled.
'use strict';
const { readFileSync, writeFileSync, mkdirSync } = require('node:fs');
const { resolve } = require('node:path');
const { createHash } = require('node:crypto');
const root=resolve(__dirname,'..');
const read=name=>readFileSync(resolve(root,name),'utf8').replace(/\r\n?/g,'\n');
const scripts=[];
const inline=(s)=>{
  if (/<\/script/i.test(s)) throw Error('Unsafe script delimiter in source');
  scripts.push("'sha256-"+createHash('sha256').update(s).digest('base64')+"'");
  return '<script>'+s+'</script>';
};
const notices=['LICENSE','docs/third-party/NOTICE','docs/third-party/LICENSE'].map(read)
  .join('\n\n').replaceAll('&','&amp;').replaceAll('<','&lt;');
const html=read('index.html')
  .replace('<link rel="stylesheet" href="web/style.css">',()=>'<style>'+read('web/style.css')+'</style>')
  .replace(/<script src="(web\/[a-z]+\.js)"><\/script>/g,(_,file)=>inline(read(file)))
  .replace("script-src 'self'",()=> 'script-src '+scripts.join(' '))
  .replace('</body>',()=>'<template id="licenses"><pre>'+notices+'</pre></template>\n</body>');
if (scripts.length!==5 || /\b(?:src|href)="web\//.test(html)) throw Error('Unresolved assets');
mkdirSync(resolve(root,'release'),{recursive:true});
writeFileSync(resolve(root,'release/CueSplice.html'),html);
console.log('release/CueSplice.html', Buffer.byteLength(html), 'bytes');
