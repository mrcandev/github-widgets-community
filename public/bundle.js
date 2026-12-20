'use strict';
// A portable USTAR archive. Only generator-owned ASCII paths enter headers.
function packFiles(files){
 const enc=new TextEncoder(),chunks=[];
 for(const [name,source] of Object.entries(files)){
  if(!/^(?:README\.md|CREDITS\.txt|cards\/[a-z-]+\.svg)$/.test(name)||name.length>99)throw Error('Invalid path');
  const bytes=enc.encode(source),h=new Uint8Array(512),field=(at,s)=>h.set(enc.encode(s),at);
  field(0,name);field(100,'0000644');field(108,'0000000');field(116,'0000000');
  field(124,bytes.length.toString(8).padStart(11,'0'));field(136,Math.floor(Date.now()/1000).toString(8).padStart(11,'0'));
  h.fill(32,148,156);field(156,'0');field(257,'ustar');field(263,'00');
  field(148,h.reduce((a,v)=>a+v,0).toString(8).padStart(6,'0')+'\0 ');
  chunks.push(h,bytes,new Uint8Array((512-bytes.length%512)%512))
 }
 chunks.push(new Uint8Array(1024));return new Blob(chunks,{type:'application/x-tar'})
}
if(typeof module!=='undefined')module.exports=packFiles;
