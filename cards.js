'use strict';
const keys='streak calendar trend weekday peak months goals profile project languages funding seats milestone checklist release runs contributors files issues stars level globe achievements wrapped rhythm sponsors'.split(' ');
const projectKey=k=>keys.slice(8,20).includes(k)||k==='rhythm';
const calendarKey=k=>keys.slice(0,7).includes(k)||['streak-small','level','globe','achievements','wrapped'].includes(k);
function titleIndex(i){return i<20?i+1:i+11}
function commitBins(list){
 const hours=Array(24).fill(0);
 for(const x of list.slice(0,100)){
  const hour=new Date(x.commit?.committer?.date||'').getUTCHours();
  if(Number.isInteger(hour))hours[hour]++
 }
 return hours
}
const palettes={Honey:['#edc23a','#855900'],Orbit:['#8bb9fb','#1857a7'],Tugra:['#e6bf7a','#84520a'],Lagoon:['#56dfce','#006e65'],Pine:['#82c49e','#216044'],Rose:['#ffadd0','#ad2459'],Graphite:['#c1cfde','#36485b']};
function parse(raw){return Object.fromEntries(raw.trim().split(/\r?\n/).map(line=>{const [code,...a]=line.split('|');if(a.length!==43)throw Error(code);return [code,a]}))}
const escapeXML=x=>String(x).replace(/[\u0000-\u001f]/g,' ').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const sum=a=>a.reduce((n,x)=>n+x,0);
function accent(o){
 const light=o.theme==='light',a=palettes[o.palette]||palettes.Orbit;
 if(!/^#[\da-f]{6}$/i.test(o.color))return a[+light];
 let rgb=o.color.slice(1).match(/../g).map(x=>parseInt(x,16));
 const lum=()=>sum(rgb.map((v,i)=>[.2126,.7152,.0722][i]*((v/255+.055)/1.055)**2.4));
 while(light?lum()>.145:lum()<.30)rgb=rgb.map(x=>light?Math.floor(x*.90):Math.ceil(x*.90+25.5));
 return '#'+rgb.map(x=>x.toString(16).padStart(2,'0')).join('');
}
function shade(a,light,amt=.32){
 const base=light?0:255;
 return '#'+a.slice(1).match(/../g).map(x=>Math.round(parseInt(x,16)*(1-amt)+base*amt).toString(16).padStart(2,'0')).join('')
}
function tugraIcon(x,y,size,light){
 return '<svg x="'+x+'" y="'+y+'" width="'+size+'" height="'+size+'" viewBox="38 38 1178 1178" color="'+(light?'#80521a':'#e1b564')+'">'+TUGRA_MARK+'</svg>'
}
const lineIcons={
 streak:'M12 3C13 8 19 10 19 15a7 7 0 1 1-14 0q0-3 3-6l1 4q4-4 3-10Z',
 calendar:'M4 5h16v16H4zM8 3v4m8-4v4M4 10h16M8 14h1m3 0h1m-5 3h1m3 0h1',
 trend:'M3 17l6-6 4 4 8-10m-6 0h6v6',
 weekday:'M4 20V9m5 11V4m6 16v-8m5 8V6',
 peak:'M2 19L9 5l4 8 3-5 6 11H2ZM7 10l2 2 2-2',
 months:'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
 goals:'M21 12a9 9 0 1 1-9-9m5 9a5 5 0 1 1-5-5m0 5 8-8m-3 0h3v3',
 profile:'M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM4 21a8 7 0 0 1 16 0',
 project:'M5 18V5a2 2 0 0 1 2-2h12v18H7a2 2 0 0 1 0-4h12M9 7h6m-6 4h4',
 languages:'M7 7l-5 5 5 5M17 7l5 5-5 5M14 4l-4 16',
 funding:'M12 20 4 12C-1 6 7 0 12 7 17 0 25 6 20 12Z',
 seats:'M4 11h16v7H4zM7 11V4h10v7M6 18v3m12-3v3',
 milestone:'M6 21V3m0 1h13l-3 4 3 4H6',
 checklist:'M3 6l2 2 3-4m3 2h10M3 12l2 2 3-4m3 2h10M3 18l2 2 3-4m3 2h10',
 release:'M3 4h10l8 8-9 9-9-9zM8 7a1 1 0 1 1 0 2 1 1 0 1 1 0-2Z',
 runs:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM10 8l6 4-6 4Z',
 contributors:'M12 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM2 20a6 6 0 0 1 12 0M16 5a3.5 3.5 0 0 1 0 7m1 3a5 5 0 0 1 5 5',
 files:'M3 6h7l2 3h9v11H3zM3 10h18',
 issues:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM12 8v5m0 3v.2',
 stars:'M12 2l3 6.5 7 1-5 5 1 7-6-3.5-6 3.5 1-7-5-5 7-1z',
 level:'M3 8l9-5 9 5-9 5zM3 12l9 5 9-5M3 16l9 5 9-5',
 globe:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM3 12h18M12 3a15 15 0 0 0 0 18 15 15 0 0 0 0-18Z',
 achievements:'M7 3h10v6a5 5 0 0 1-10 0ZM7 5H3q0 7 5 7m9-7h4q0 7-5 7m-4 2v6m-4 1h8',
 wrapped:'M4 3h11l5 5v13H4zM14 3v6h6M8 17v-3m4 3v-6m4 6v-4',
 rhythm:'M2 12h5l3-8 4 16 3-8h5',
 sponsors:'M3 15 2 6l6 4 4-7 4 7 6-4-1 9ZM4 20h16',
 forks:'M6 8v2c0 4 6 1 6 6m6-8v2c0 4-6 1-6 6M8 6a2 2 0 1 1-4 0 2 2 0 1 1 4 0Zm12 0a2 2 0 1 1-4 0 2 2 0 1 1 4 0Zm-6 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z',
 external:'M5 19 19 5M7 5h12v12',
 download:'M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4',
 heart:'M12 21 3 12A5.8 5.8 0 0 1 12 4.8 5.8 5.8 0 0 1 21 12Z',
 play:'M6 3v18l14-9Z',
 linkedin:'M4 9v11m0-16v.5M10 20V9m0 5a5 5 0 0 1 10 0v6',
 xmark:'M3 3h5l13 18h-5ZM21 3l-7 8m-4 4-7 6',
 docs:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
 coffee:'M4 7h13v6q0 6-6 6h-1q-6 0-6-6ZM17 8h2a3 3 0 1 1 0 6h-2M7 2v2m4-2v2m4-2v2'
};
function glyph(k,x,y,size,c){
 const path=lineIcons[k]||lineIcons.external;
 return `<g aria-hidden="true" transform="translate(${x} ${y}) scale(${size/24})" stroke="${c}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="${path}"/></g>`
}
function card(d,key,o,labels){
 const small=key==='streak-small';if(small)key='streak';
 const idx=keys.indexOf(key),loc=o.locale,L=labels[loc],light=o.theme==='light',rtl=['ar','fa'].includes(loc);
 const A=accent(o),mono=!!o.color||o.palette==='Honey'||o.palette==='Graphite'||o.palette==='Tugra'||o.mono;
 const B=mono?shade(A,light):light?'#006d60':'#5eead4',text=light?'#19242f':'#f0f3f6',muted=light?'#4c5e6b':'#acbac6',line=light?'#d4dce1':'#303940',bg=light?'#ffffff':'#101418',gold=mono?shade(A,light,.49):light?'#895207':'#ffc479';
 const tint=type=>mono?A:['streak','stars','achievements','release','goals'].includes(type)?gold:['globe','contributors','runs','calendar','level','forks'].includes(type)?B:['sponsors','funding','wrapped','rhythm'].includes(type)?(light?'#a52f59':'#ff9ab8'):A;
 const w=small?460:idx===0?960:520,h=small?400:idx===0?256:266;
 const n=v=>new Intl.NumberFormat(loc).format(v),days=v=>new Intl.NumberFormat(loc,{style:'unit',unit:'day',unitDisplay:'long'}).format(v);
 const pct=v=>new Intl.NumberFormat(loc,{style:'percent',maximumFractionDigits:2}).format(v);
 const D=d.days||[],end=Date.parse(d.date||d.checked),when=(i=364)=>new Date(end+(i-364)*86400000);
 const date=(v,fmt={dateStyle:'medium'})=>new Intl.DateTimeFormat(loc,{timeZone:'UTC',...fmt}).format(v);
 let s='',desc=[];
 const rect=(x,y,width,height,c,r=5,alpha=1,anim=false)=>{s+=`<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="${r}" fill="${c}" opacity="${alpha}"${anim?' class="bar"':''}/>`};
 function txt(x,y,val,size=17,c=text,b=500,max=w-52,anchor='start'){
  let str=String(val),chars=[...str],len=sum(chars.map(ch=>/[\u3000-\u9fff\uac00-\ud7ff]/.test(ch)?1:/[MW@%]/.test(ch)?.91:.59));
  let font=Math.min(size,max/Math.max(len,1));
  if(font<13){str=chars.slice(0,Math.floor(chars.length*font/13)-1).join('')+'…';font=13}
  let dir=rtl&&/[\u0620-\u06ff]/.test(str);
  if(dir)anchor=({start:'end',end:'start',middle:'middle'})[anchor];
  desc.push(val);
  s+=`<text x="${x}" y="${y}" fill="${c}" font-size="${font.toFixed(2)}" font-weight="${b}" text-anchor="${anchor}" direction="${dir?'rtl':'ltr'}">${escapeXML(str)}</text>`
 }
 function pic(url,x,y,size,round=true){
  if(!url||!/^data:image\/(?:jpeg|png|svg\+xml);base64,[a-zA-Z0-9+/=]+$/.test(url))return;
  const id='img'+x+'_'+y;
  s+=`<clipPath id="${id}"><rect x="${x}" y="${y}" width="${size}" height="${size}" rx="${round?size/2:4}"/></clipPath><image href="${url}" clip-path="url(#${id})" x="${x}" y="${y}" width="${size}" height="${size}"/>`;
 }
 function bar(x,y,len,val,all,c=A,tall=10){
  rect(x,y,len,tall,line,tall/2);if(val&&all)rect(x,y,len*Math.min(val/all,1),tall,c,tall/2,1,true)
 }
 function bars(data,tags,x,y,width,height,values=true,accentAt=data.length-1){
  const slot=width/data.length,m=Math.max(1,...data);
  data.forEach((v,i)=>{const ht=Math.max(v?3:1,height*v/m),mid=x+(i+.5)*slot,col=i===accentAt?B:A;
   rect(mid-slot*.29,y-ht,slot*.58,ht,v?col:line,Math.min(4,slot/5),1,true);
   if(values)txt(mid,y-ht-8,n(v),16,col,600,slot-3,'middle');
   if(tags)txt(mid,y+24,tags[i],16,muted,500,slot-2,'middle')
  })
 }
 function empty(){txt(26,153,L[29],30,muted,600)}
 if(calendarKey(key)&&!D.length){
  s+=glyph(key,24,18,21,tint(key));txt(54,35,L[titleIndex(idx)],18,text,600);empty();
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 266" width="520" height="266" font-family="system-ui,sans-serif"><rect width="520" height="266" rx="16" fill="'+bg+'"/>'+s+'</svg>'
 }
 const cfg=o.goals||{},ex=o.samples&&['funding','seats','checklist'].includes(key);
 const ratio=(a,b,fn=n)=>{txt(26,144,fn(a)+' / '+fn(b),38,text,700,360);txt(493,142,b?pct(a/b):'—',23,B,600,108,'end');bar(26,167,468,a,b,A,15);txt(26,226,L[22]+' · '+fn(Math.max(0,b-a)),18,muted)};
 const displayName=o.name||(d.login?.toLowerCase()==='mrcandev'?'Ömer Can AYDINOĞLU':'');
 const repo=projectKey(key),source=repo?(o.hideRepo?'':d.repo):(o.hideUser?'':'@'+d.login);
 rect(1,1,w-2,h-2,bg,o.square?0:17);s+=`<rect x="1" y="1" width="${w-2}" height="${h-2}" rx="${o.square?0:17}" fill="none" stroke="${line}" stroke-width="1.5"/>`;
 if(!idx){
  let x=small?22:36,y=small?194:205,sw=small?414:410;
  s+='<g class="fire">'+glyph('streak',x,16,24,tint('streak'))+'</g>';
  txt(x+32,36,L[1],19,text,600,small?205:375);txt(w-x,36,date(when()),15,muted,500,small?168:285,'end');
  txt(x,95,days(d.run),42,text,650,sw);txt(x,125,L[21]+' · '+days(365),17,muted);
  const progress=Math.min(1,d.run/365)*sw;
  rect(x,144,sw,16,line,8);
  if(progress>0)s+='<rect class="grow" x="'+x+'" y="144" width="'+progress+'" height="16" rx="8" fill="'+A+'" />';
  for(let i=1;i<73;i++)rect(x+i*sw/73,143,1.4,18,bg,0);

  txt(x,y,L[22]+' · '+days(Math.max(0,365-d.run)),17,B,600,202);
  [100,200,300,365].forEach((v,i)=>txt(x+211+i*52,y,(d.run>=v?'✓':'○')+n(v),15,d.run>=v?A:muted,600,50));
  txt(x,y+31,n(sum(D))+' · '+L[23]+' / '+days(365),17,muted,500,sw);
  let bx=small?20:510,by=small?332:155;
  bars(D.slice(-7),D.slice(-7).map((_,i)=>date(when(358+i),{weekday:'short'})),bx,by,420,small?71:72);
  txt(bx+210,by+54,n(sum(D.slice(-7)))+' · '+L[23]+' / '+days(7),19,text,630,408,'middle');
 }else{
  s+=glyph(key,24,18,21,tint(key));txt(54,35,L[titleIndex(idx)],18,text,600,ex?262:234);
  txt(493,35,ex?L[28]:key==='project'||key==='profile'?'':source,14,ex?gold:muted,550,ex?148:195,'end');
  rect(26,57,468,1,line,0);
  const peak=Math.max(...D),peakAt=D.lastIndexOf(peak);
  switch(key){
   case 'level':case 'globe':case 'achievements':case 'wrapped':{
    const active=D.filter(v=>v>0).length,annual=sum(D);
    let best=0,run=0;for(const v of D){run=v?run+1:0;best=Math.max(best,run)}
    const alt=mono?shade(A,light,.17):light?'#35677c':'#7baec6',rose=mono?shade(A,light,.48):light?'#bb3f68':'#ff96ac';
    if(key==='level'){
     // Ten points per active day, up to five additional points for volume.
     const xp=sum(D.map(v=>v?10+Math.min(5,Math.floor(Math.log2(v))):0));
     const level=1+Math.floor(xp/250);
     const pctLevel=xp%250/250;
     s+='<circle cx="100" cy="150" r="57" fill="none" stroke="'+line+'" stroke-width="7"/><circle cx="100" cy="150" r="57" fill="none" stroke="'+A+'" stroke-width="7" stroke-linecap="round" transform="rotate(-90 100 150)" pathLength="100" stroke-dasharray="'+pctLevel*100+' 100"/>';
     txt(102,135,'LV',17,A,670,80,'middle');txt(102,178,n(level),36,text,640,76,'middle');
     txt(200,123,n(xp)+' XP',30,text,630,282);txt(200,157,L[38]+' · '+n(active),17,muted,560,288);
     bar(200,180,291,xp%250,250,alt,11);txt(200,223,n(xp%250)+' / '+n(250)+' XP',16,A,600);
    }else if(key==='globe'){
     // Fibonacci lattice ordered from the oldest date to the newest.
     s+='<g class="sphere" transform="translate(120 160) rotate(26.565)">';
     D.forEach((v,i)=>{
      const y=1-2*(i+.5)/D.length,r=Math.sqrt(1-y*y),x=r*Math.cos(i*2.399963),z=r*Math.sin(i*2.399963);
      const cx=84*x,cy=84*y,size=1.25+(v?.97:0);
      const fill=!v?line:v>peak*.55?gold:v>peak*.16?B:v>peak*.04?alt:A;
      const spin=o.motion?' style="--radius:'+(84*r).toFixed(2)+'px;--phase:-'+((i*2.399963/(Math.PI*2)%1)*48).toFixed(2)+'s"':'';
      s+='<circle'+spin+' cx="'+cx.toFixed(2)+'" cy="'+cy.toFixed(1)+'" r="'+size.toFixed(1)+'" fill="'+fill+'" opacity="'+(.64+.34*z).toFixed(2)+'"/>'
     });s+='</g>';
     txt(238,132,n(annual),39,text,730,244);txt(238,166,L[23]+' / '+days(365),16,muted,500,254);
     txt(238,212,L[38]+' · '+n(active),18,B,650,252)
    }else if(key==='achievements'){
     const badges=[[active,100,L[38],B],[best,30,L[1],gold],[annual,1000,L[23],alt]];
     badges.forEach(([v,goal,label,col],i)=>{
      const x=101+159*i,c=v>=goal?col:muted;
      s+='<g transform="translate('+x+' 121)"><path d="M-24 18 -31 47 -8 37 0 49 8 37 31 47 24 18" fill="'+c+'" opacity=".55"/><circle r="36" fill="'+bg+'" stroke="'+c+'" stroke-width="4"/><path d="M0 -24 7 -8 24 -7 11 5 15 22 0 13 -15 22 -11 5 -24 -7 -7 -8Z" fill="'+c+'" opacity="'+(v>=goal?1:.18)+'"/></g>';
      txt(x,201,n(goal)+(v>=goal?' ✓':''),21,c,650,139,'middle');txt(x,228,label,15,muted,530,146,'middle')
     })
    }else{
     txt(26,96,new Intl.DateTimeFormat(loc,{timeZone:'UTC',dateStyle:'medium'}).formatRange(when(0),when()),17,muted,500,460);
     txt(26,151,n(annual),44,A,740,205);txt(26,181,L[23],16,muted,550,198);
     let weeks=Array.from({length:26},(_,i)=>sum(D.slice(i*14,i===25?365:(i+1)*14)));
     bars(weeks,null,230,173,264,63,false);
     txt(26,232,L[38]+' · '+n(active),17,B,650,216);txt(494,232,L[39]+' · '+days(best),17,rose,650,240,'end')
    }break}
   case 'rhythm':{
    if(!d.rhythm||!sum(d.rhythm)){empty();break}
    const max=Math.max(...d.rhythm),hour=d.rhythm.indexOf(max);
    txt(26,98,n(sum(d.rhythm))+' '+(loc==='tr'?'commit':sum(d.rhythm)===1?'commit':'commits'),22,text,650,222);
    txt(494,98,new Intl.DateTimeFormat(loc,{hour:'2-digit',minute:'2-digit',timeZone:'UTC',hourCycle:'h23'}).format(new Date(Date.UTC(2020,0,1,hour)))+' UTC · '+n(max),18,B,600,220,'end');
    d.rhythm.forEach((v,i)=>{
     const h=Math.max(2,95*v/max);
     rect(27+i*19.6,210-h,15,h,v===max?B:v?A:line,3,1,true);
     if(i%4===0)txt(34+i*19.6,235,new Intl.NumberFormat(loc,{minimumIntegerDigits:2}).format(i),14,muted,550,40,'middle')
    });break}
   case 'sponsors':{
    const a=o.supporters||[];
    if(!a.length){empty();break}
    a.slice(0,6).forEach((name,i)=>{
      const x=26+(i%2)*240,y=99+Math.floor(i/2)*57,c=[A,B,gold][i%3];
      rect(x,y-24,38,38,c,19);txt(x+19,y+2,([...name.replace(/^@/,'')][0]||'@').toLocaleUpperCase(loc),18,bg,680,33,'middle');
      txt(x+47,y+2,name,17,text,590,170)
    });break}

   case 'calendar':
    D.slice(-91).forEach((v,i)=>rect(26+Math.floor(i/7)*22,80+(i%7)*22,18,18,v?A:line,4,v?.25+.75*Math.sqrt(v/Math.max(peak,1)):1));
    txt(336,130,n(sum(D.slice(-91))),35,text,700,154);txt(336,158,L[23],16,muted,500,159);txt(336,218,date(when()),15,muted,500,158);break;
   case 'trend':case 'peak':{
    const pos=key==='peak'?Math.max(0,Math.min(330,peakAt-17)):335,data=D.slice(pos,pos+(key==='peak'?35:30));
    txt(26,108,n(key==='peak'?peak:sum(data)),37,text,700,230);
    txt(494,104,key==='peak'?date(when(peakAt)):L[23],18,muted,500,220,'end');
    bars(data,null,24,213,472,77,false,key==='peak'?peakAt-pos:29);
    txt(26,240,date(when(pos)),14,muted);txt(494,240,date(when(pos+data.length-1)),14,muted,500,200,'end');break}
   case 'weekday':case 'months':{
    let week=key==='weekday',arr=Array(week?7:6).fill(0);
    D.forEach((v,i)=>{let a=when(i),j=week?(a.getUTCDay()+6)%7:5+(a.getUTCFullYear()-when().getUTCFullYear())*12+a.getUTCMonth()-when().getUTCMonth();if(j>=0)arr[j]+=v});
    bars(arr,arr.map((_,i)=>week?date(new Date(Date.UTC(2024,0,1+i)),{weekday:'short'}):date(new Date(Date.UTC(when().getUTCFullYear(),when().getUTCMonth()-5+i,1)),{month:'short'})),22,210,476,111,true,week?arr.indexOf(Math.max(...arr)):5);break}
   case 'goals':
    txt(26,117,days(d.run),40,text,700,249);
    let longest=0,seq=0;for(let v of D){seq=v?seq+1:0;longest=Math.max(longest,seq)}
    txt(492,106,'↑ '+days(longest),21,B,650,195,'end');txt(492,129,days(365),14,muted,500,190,'end');
    [30,100,200,300,365,500,1000].forEach((v,i)=>{let x=53+i*69;rect(x-22,151,44,44,v<=d.run?A:line,22);txt(x,181,v<=d.run?'✓':'○',22,v<=d.run?bg:muted,700,40,'middle');txt(x,225,n(v),16,muted,600,65,'middle')});break;
   case 'profile':case 'project':{
    const hasMark=repo&&d.repo.toLowerCase()==='simeraycom/tugra'&&!o.projectIcon&&o.logo!=='owner';
    const img=o.avatars!==false&&(repo?o.projectIcon||hasMark||d.ownerImg:d.userImg);
    if(img&&hasMark)s+=tugraIcon(20,66,76,light);
    else if(img)pic(img,26,76,56);
    const [owner,project]=(d.repo||'').split('/');
    const main=repo?(o.hideRepo?'GitHub':project):displayName||source||'GitHub';
    const sub=repo?(o.hideRepo?'':owner):displayName&&!o.hideUser?'@'+d.login:'';
    txt(img?98:26,sub?103:114,main,24,text,620,img?386:465);
    if(sub)txt(img?98:26,128,sub,15,muted,500,img?385:462);
    rect(26,154,468,1,line,0);
    const fields=repo?[26,27]:[24,25];
    fields.forEach((j,i)=>{
     const x=26+i*238;
     s+=glyph(['contributors','project','stars','forks'][j-24],x,174,18,mono?A:[B,A,gold,B][j-24]);
     txt(x+25,189,L[j],15,muted,500,205);
     txt(x,232,n(d.counts[(repo?2:0)+i]),30,text,630,211)
    });break}
   case 'languages':{
    let rows=Object.entries(d.langs).sort((a,b)=>b[1]-a[1]),total=sum(Object.values(d.langs));
    if(!total){empty();break}
    const hues=light?[A,'#087a76','#376985','#bb5621','#a5426d']:[A,'#5eead4','#81b2c9','#ffc479','#ff98b6'];
    rows.slice(0,5).forEach(([name,v],i)=>{let y=92+i*35;
      if(!o.hideIcons)rect(26,y-20,28,28,'#edf1f4',6);
      if(o.hideIcons){}else if(d.icons[name])pic(d.icons[name],30,y-16,20,false);else txt(40,y,'</>',12,'#243851',650,27,'middle');
      txt(o.hideIcons?26:66,y,name,17,text,550,142);bar(216,y-10,176,v,total,mono?shade(A,light,i*.09):hues[i],9);txt(493,y,pct(v/total),16,muted,600,94,'end')
    });break}
   case 'funding':case 'seats':case 'stars':{
    let pair=cfg[key];if(!pair){empty();break}
    if(key!=='funding'){txt(26,92,L[21],16,muted);ratio(key==='stars'?d.counts[2]:pair[0],pair[1]);break}
    const [actual,target]=pair;
    const currency=o.currency||'USD',style=o.moneyStyle||'symbol',money=new Intl.NumberFormat(loc,{style:'currency',currency,currencyDisplay:style==='code'?'code':'narrowSymbol',minimumFractionDigits:0,maximumFractionDigits:2});
    const progress=target?actual/target:0;
    if(style==='percent'){
      txt(26,140,pct(progress),46,text,730,445);
      txt(26,222,L[22]+' · '+pct(Math.max(0,1-progress)),18,muted,520,466)
    }else{
      txt(26,131,money.format(actual),39,text,720,318);
      txt(494,129,pct(progress),23,B,670,139,'end');
      txt(26,224,L[21]+' · '+money.format(target),18,muted,540,460)
    }
    bar(26,161,468,actual,target,A,15);break}
   case 'milestone':{
    let m=d.milestone;if(!m){empty();break}
    txt(26,93,m[0],20,text,650);ratio(m[1],m[1]+m[2]);break}
   case 'checklist':case 'files':{
    const rows=key==='files'?d.files?.map((v,i)=>[['README','LICENSE','CONTRIBUTING','CODE_OF_CONDUCT','PULL_REQUEST_TEMPLATE'][i],v]):cfg.checklist;
    if(!rows?.length){empty();break}
    rows.forEach(([task,done],i)=>{let y=93+i*34;txt(26,y,done?'✓':'○',21,done?B:muted,700);txt(56,y,task,17,done?text:muted,530,308)});
    const a=rows.filter(r=>r[1]).length;
    s+=`<circle cx="429" cy="148" r="48" stroke="${line}" stroke-width="8" fill="none"/><circle cx="429" cy="148" r="48" pathLength="100" stroke-dasharray="${100*a/rows.length} 100" transform="rotate(-90 429 148)" stroke="${A}" stroke-width="8" fill="none"/>`;
    txt(429,155,n(a)+' / '+n(rows.length),22,text,680,85,'middle');break}
   case 'release':{
    let r=d.release;if(!r){empty();break}
    txt(26,128,r[0],44,text,700,456);txt(26,168,date(new Date(r[1])),20,muted);txt(26,222,'↓  '+n(r[2])+' · '+L[30],22,B,620);break}
   case 'runs':{
    if(!d.runs?.length){empty();break}
    txt(26,127,n(d.runs.filter(x=>x==='success').length)+' / '+n(d.runs.length)+'  ✓',40,text,690);
    d.runs.slice().reverse().forEach((v,i)=>{let ok=v==='success',bad=v==='failure';rect(26+47*i,161,41,55,ok?B:bad?gold:line,9,1,true);txt(46+47*i,196,ok?'✓':bad?'×':'–',22,ok||bad?bg:text,700,38,'middle')});break}
   case 'contributors':
    if(!d.contributors?.length){empty();break}
    d.contributors.forEach(([user,count,img],i)=>{let y=91+i*35;let show=img&&o.avatars!==false;
     if(show)pic(img,26,y-21,28);txt(show?66:26,y,o.hideUser?'#'+n(i+1):'@'+user,17,text,550,229);bar(270,y-10,125,count,d.contributors[0][1],B);txt(492,y,n(count),17,A,600,90,'end')});break;
   case 'issues':{
    if(d.prs==null){empty();break}
    let all=d.counts[4];[all-d.prs,d.prs].forEach((v,i)=>{txt(26+244*i,145,n(v),48,i?B:A,710,210);txt(26+244*i,180,i?'Pull requests':'Issues',19,muted)});
    bar(26,212,468,all-d.prs,all,A,14);if(d.prs)rect(26+468*(all-d.prs)/all,212,468*d.prs/all,14,B,7);break}
  }
 }
 const orbit=key==='globe'&&o.motion?'.sphere circle{animation:spin 48s linear var(--phase) infinite}@keyframes spin{'+Array.from({length:25},(_,i)=>{
  const angle=i*Math.PI/12;
  return (100*i/24).toFixed(3)+'%{cx:calc(var(--radius) * '+Math.cos(angle).toFixed(4)+');opacity:'+(.64+.34*Math.sin(angle)).toFixed(3)+'}'
 }).join('')+'}':'';
 const css=o.motion?'<style>@media (prefers-reduced-motion:no-preference){'+orbit+'.fire,.grow{transform-box:fill-box;transform-origin:center bottom}.fire{animation:emberPulse 2.4s ease-in-out infinite}.grow,.bar{animation:chartIn .6s ease-out}@keyframes emberPulse{0%,100%{transform:scale(1) rotate(0deg)}32%{transform:scale(.94,1.055) rotate(3deg)}64%{transform:scale(1.04,.96) rotate(-3deg)}}@keyframes chartIn{from{opacity:.8}to{opacity:1}}}</style>':'';
 return `<svg xmlns="http://www.w3.org/2000/svg" lang="${loc}" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" style="font-variant-numeric:tabular-nums" font-family="system-ui,Arial,sans-serif"><title>${escapeXML(desc.join(' · '))}</title>${css}${s}</svg>`
}
const TUGRA_MARK='<path fill="currentColor" d="\n  M 607.40 372.07\n  C 601.72 357.68 599.49 343.68 600.40 330.10\n  Q 602.09 304.63 618.67 284.63\n  Q 641.86 256.64 655.58 239.84\n  Q 665.94 227.15 674.99 214.88\n  A 0.15 0.15 0.0 0 1 675.25 215.00\n  C 670.81 232.83 669.99 249.29 669.96 268.76\n  Q 669.91 299.25 669.88 593.79\n  Q 650.77 580.77 629.90 569.90\n  Q 629.46 559.46 629.45 550.00\n  Q 629.30 386.79 629.39 335.25\n  C 629.40 331.71 628.39 325.08 623.51 325.72\n  C 618.40 326.39 613.10 335.72 611.31 340.30\n  C 607.19 350.83 606.53 360.32 607.40 372.07\n  Z"\n/>\n<path fill="currentColor" d="\n  M 741.41 314.74\n  C 735.19 332.88 734.91 349.08 734.91 368.75\n  Q 735.06 701.94 734.92 727.13\n  Q 716.08 713.65 698.35 698.46\n  L 698.35 403.30\n  C 692.11 407.82 688.47 417.11 687.22 424.50\n  Q 686.76 427.23 686.63 435.61\n  L 686.62 435.61\n  C 682.83 420.20 681.49 403.71 684.95 387.98\n  C 686.70 380.06 690.23 372.46 696.21 365.58\n  C 711.23 348.31 726.87 331.33 741.41 314.74\n  Z"\n/>\n<path fill="currentColor" d="\n  M 797.69 403.71\n  Q 794.62 416.11 794.63 425.54\n  Q 794.76 558.99 794.71 759.54\n  Q 777.39 752.23 761.06 743.23\n  L 761.06 476.51\n  C 755.57 481.18 751.52 488.01 750.44 495.29\n  Q 749.90 498.96 749.61 502.62\n  A 0.11 0.11 0.0 0 1 749.39 502.63\n  Q 746.30 488.71 746.90 475.27\n  C 747.33 465.81 749.83 453.28 756.53 446.29\n  Q 774.47 427.60 797.60 403.66\n  A 0.05 0.05 0.0 0 1 797.69 403.71\n  Z"\n/>\n<path fill="currentColor" d="\n  M 958.63 643.18\n  C 958.02 642.16 957.52 639.93 956.25 636.22\n  Q 948.74 614.27 928.65 602.07\n  C 912.69 592.38 894.40 589.29 876.57 585.43\n  Q 869.42 583.88 859.23 579.78\n  C 824.29 565.74 805.76 534.90 807.36 497.94\n  A 0.10 0.10 0.0 0 1 807.56 497.92\n  Q 816.82 525.61 842.69 540.38\n  Q 856.82 548.44 872.03 552.46\n  Q 888.81 556.89 894.09 558.43\n  C 932.04 569.50 957.97 603.12 958.63 643.18\n  Z"\n/>\n<path fill="currentColor" d="\n  M 669.83 672.78\n  Q 648.78 653.49 629.71 640.08\n  L 629.71 596.85\n  Q 573.56 564.78 512.28 553.71\n  Q 392.81 532.11 278.63 572.61\n  C 247.37 583.70 216.16 599.09 190.03 620.03\n  C 153.32 649.45 122.10 696.08 147.75 744.02\n  C 158.46 764.03 175.76 779.72 194.81 791.44\n  C 236.74 817.24 287.19 830.42 335.95 836.32\n  C 434.84 848.30 534.74 831.19 627.68 796.19\n  C 650.63 787.55 672.55 776.50 694.20 763.41\n  C 694.16 770.30 694.24 776.95 694.20 783.42\n  C 647.86 811.72 594.73 831.89 541.85 843.83\n  Q 443.74 865.99 344.00 859.80\n  C 284.92 856.14 224.76 844.13 170.57 820.47\n  C 137.67 806.11 102.58 784.05 85.51 751.27\n  C 73.25 727.75 72.04 699.74 82.76 675.56\n  C 87.66 664.53 94.54 655.78 102.97 645.12\n  C 124.57 617.82 155.54 597.46 186.38 582.37\n  Q 238.20 557.00 293.73 543.98\n  Q 369.80 526.13 442.55 527.69\n  C 513.98 529.22 583.21 546.76 644.63 583.12\n  Q 671.22 598.85 694.34 616.09\n  L 694.34 645.23\n  A 0.07 0.07 0.0 0 1 694.23 645.28\n  L 669.83 624.56\n  L 669.83 672.78\n  Z"\n/>\n<path fill="currentColor" d="\n  M 1196.17 871.77\n  C 1192.94 867.86 1190.25 864.37 1187.17 860.86\n  C 1172.20 843.77 1150.48 831.29 1128.74 824.28\n  Q 1110.42 818.37 1086.00 815.44\n  C 1053.51 811.55 1021.15 812.35 988.75 814.94\n  C 961.74 817.10 938.69 818.90 913.01 818.74\n  Q 860.20 818.42 811.76 804.25\n  C 779.80 794.90 750.63 780.10 722.91 760.33\n  Q 697.28 742.07 674.76 721.24\n  Q 646.43 695.03 631.66 682.10\n  Q 589.82 645.46 542.29 626.49\n  C 475.08 599.68 399.38 596.20 329.22 613.21\n  C 300.80 620.11 273.11 631.48 248.75 647.72\n  C 223.37 664.64 195.52 695.40 211.09 728.35\n  C 218.54 744.12 233.29 756.40 248.45 765.32\n  C 269.39 777.63 292.48 785.47 316.05 790.95\n  Q 332.66 794.81 350.43 796.76\n  Q 423.28 804.76 494.06 783.29\n  C 530.46 772.25 562.87 756.98 597.50 739.50\n  Q 611.02 732.68 625.37 726.62\n  L 625.37 745.02\n  Q 607.96 752.08 596.21 757.70\n  C 559.13 775.41 528.90 789.51 492.90 800.39\n  C 412.69 824.63 321.23 823.21 245.72 785.53\n  C 207.42 766.41 168.29 731.53 188.67 683.94\n  Q 193.09 673.60 202.24 662.74\n  C 217.46 644.68 238.02 631.26 259.46 620.41\n  Q 284.91 607.53 312.00 599.76\n  Q 416.12 569.92 521.14 594.83\n  Q 533.74 597.82 551.96 604.38\n  C 583.09 615.60 612.29 632.08 638.76 652.12\n  C 657.27 666.13 680.80 688.31 693.78 699.96\n  C 724.88 727.87 759.26 750.77 798.00 765.80\n  Q 839.91 782.07 885.18 788.11\n  C 968.71 799.26 1045.49 788.77 1122.01 812.75\n  C 1153.20 822.52 1182.82 839.39 1196.19 871.76\n  A 0.01 0.01 0.0 0 1 1196.17 871.77\n  Z"\n/>\n<path fill="currentColor" d="\n  M 756.54 690.22\n  L 739.43 678.74\n  A 0.33 0.33 0.0 0 1 739.28 678.46\n  L 739.28 646.12\n  A 0.33 0.33 0.0 0 1 739.79 645.84\n  L 756.90 657.31\n  A 0.33 0.33 0.0 0 1 757.05 657.59\n  L 757.05 689.94\n  A 0.33 0.33 0.0 0 1 756.54 690.22\n  Z"\n/>\n<path fill="currentColor" d="\n  M 1179.17 698.59\n  C 1176.65 700.83 1173.78 702.51 1171.04 704.33\n  Q 1116.08 740.77 1054.00 755.25\n  C 987.14 770.85 914.94 764.57 850.52 739.97\n  Q 823.89 729.79 799.13 716.24\n  L 799.13 681.02\n  C 853.85 711.46 909.61 736.05 971.25 744.07\n  Q 1018.35 750.21 1065.84 740.86\n  Q 1125.51 729.11 1179.15 698.57\n  A 0.02 0.01 4.1 0 1 1179.17 698.59\n  Z"\n/>\n<path fill="currentColor" d="\n  M 629.77 684.30\n  Q 634.54 687.96 639.91 692.84\n  C 649.24 701.32 659.05 710.34 669.68 720.26\n  C 669.69 739.49 670.35 757.85 666.59 776.77\n  C 653.86 783.08 641.03 788.66 628.25 793.76\n  Q 629.81 782.48 629.82 770.01\n  Q 629.86 694.23 629.77 684.30\n  Z"\n/>\n<path fill="currentColor" d="\n  M 698.60 747.17\n  Q 717.64 762.33 735.32 773.72\n  Q 739.19 810.05 716.56 836.78\n  Q 703.12 852.64 683.06 864.15\n  L 676.33 850.10\n  Q 693.07 830.17 697.39 805.07\n  Q 698.87 796.43 698.58 778.88\n  Q 698.29 761.56 698.60 747.17\n  Z"\n/>\n<path fill="currentColor" d="\n  M 697.42 872.48\n  C 737.20 863.69 762.36 829.54 761.58 789.02\n  Q 778.11 797.44 794.21 803.02\n  Q 791.62 823.42 778.60 838.89\n  C 759.46 861.65 733.27 872.93 703.59 876.03\n  C 701.52 874.83 699.37 873.59 697.42 872.51\n  A 0.02 0.02 0.0 0 1 697.42 872.48\n  Z"\n/>\n<path fill="currentColor" d="\n  M 664.17 805.03\n  Q 663.17 811.93 662.77 817.24\n  Q 661.17 838.39 672.54 855.76\n  C 690.18 882.72 727.53 892.87 758.40 898.35\n  Q 781.73 902.48 796.44 904.37\n  C 837.96 909.70 865.70 912.87 901.16 920.11\n  C 930.59 926.11 959.18 935.35 984.78 949.69\n  C 1007.62 962.50 1025.77 980.54 1037.71 1004.45\n  A 0.15 0.13 70.4 0 1 1037.63 1004.66\n  Q 1037.61 1004.66 1037.53 1004.63\n  A 0.29 0.06 60.2 0 1 1037.39 1004.47\n  C 1016.92 971.69 977.82 953.81 942.10 943.91\n  Q 914.35 936.21 883.78 931.92\n  Q 847.39 926.82 816.50 925.28\n  Q 776.47 923.29 744.26 920.50\n  Q 717.84 918.21 691.28 911.99\n  C 661.94 905.11 637.77 891.76 623.63 864.20\n  Q 613.55 844.55 621.31 823.93\n  Q 642.82 815.94 664.17 805.03\n  Z"\n/>\n';
if(typeof module!=='undefined')module.exports={keys,parse,card,accent,palettes,escapeXML,projectKey,calendarKey,commitBins,titleIndex};
