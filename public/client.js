'use strict';
const el=id=>document.getElementById(id),all=sel=>[...document.querySelectorAll(sel)];
const {labels,ui,flags,sample,apiBase}=SITE,system=matchMedia('(prefers-color-scheme: dark)'),mobile=matchMedia('(max-width:740px)'),reduced=matchMedia('(prefers-reduced-motion:reduce)');
const getLang=()=>[new URLSearchParams(location.search).get('lang'),...navigator.languages.map(x=>x.split('-')[0].replace(/^no$/,'nb')),'en'].find(x=>Object.hasOwn(ui,x));
let lang=getLang(),t=ui[lang],l=labels[lang],d=sample,tab='all',palette='Orbit',cols=2,custom=false,chosen,loading=false,example=true,active=false;
const icon=name=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+(name==='code'?'m8 6-6 6 6 6m8-12 6 6-6 6M14 3l-4 18':'M12 3v13m-6-6 6 6 6-6M3 16v5h18v-5')+'"/></svg>';
const flag=code=>flags[code==='en'&&navigator.language==='en-US'?'us':code==='pt'&&navigator.language==='pt-BR'?'br':ui[code][0]];
const tr=(a,b,c)=>lang==='tr'?a:lang==='en'?b:c;
const val=(id,min=0)=>Math.min(1e9,Math.max(min,Math.floor(+el(id).value||0)));
function opts(){
 let theme=el('mode').value;if(theme==='auto')theme=system.matches?'dark':'light';
 const samples=el('examples').checked;
 const goals={stars:[0,val('stars',1)]};
 const amount=id=>Math.max(id==='amount' ? 0 : .01,Math.min(1e9,Math.round((+el(id).value||0)*100)/100));
 goals.funding=[amount('amount'),amount('amountGoal')];
 goals.seats=[Math.min(val('taken'),val('capacity',1)),val('capacity',1)];
 goals.checklist=taskData().filter(([v])=>v.trim());
 return {logo:el('logoMode').value,mono:el('mono').checked,currency:el('currency').value,moneyStyle:el('moneyStyle').value,projectIcon:localLogo,supporters:el("consent").checked?el("supporters").value.split(/[,\n]/).map(s=>s.trim()).filter(Boolean).slice(0,6):[],locale:lang,theme,palette,motion:el('motion').checked,avatars:el('avatars').checked,square:el('square').checked,hideIcons:!el('icons').checked,color:custom?el('color').value:null,goals,samples}
}
const setup=Object.fromEntries('tr en de fr es pt it nl sv nb da fi pl cs ro hu el bg uk ru az ar fa hi zh ja ko vi th id'.split(' ').map((code,i)=>[code,'Kurulum|Setup|Einrichtung|Installation|Configuración|Configuração|Configurazione|Installatie|Konfiguration|Oppsett|Opsætning|Käyttöönotto|Konfiguracja|Nastavení|Configurare|Beállítás|Ρύθμιση|Настройка|Налаштування|Настройка|Quraşdırma|الإعداد|راه‌اندازی|सेटअप|设置|セットアップ|설정|Thiết lập|การตั้งค่า|Pengaturan'.split('|')[i]]));
function translate(){
 t=ui[lang];l=labels[lang];document.documentElement.lang=lang;document.documentElement.dir=['ar','fa'].includes(lang)?'rtl':'ltr';
 document.title=t[1]+' · mrcan.dev';
 all('[data-t]').forEach(x=>x.textContent=t[x.dataset.t]);
 el('repoLabel').textContent=l[9]+' · '+t[4];el('native').textContent=l[0];el('flag').src=flag(lang);
 document.querySelector('footer a').textContent=setup[lang];document.querySelector('#languages h2').textContent=new Intl.DisplayNames([lang],{type:'language'}).of(lang);el('picker').ariaLabel=l[0];el('theme').ariaLabel=t[8]+' / '+t[9];document.querySelector('.sponsor').ariaLabel=t[16];
 for(const [id,i] of [['demoLabel',28],['fundLabel',11],['seatLabel',12]])el(id).textContent=l[i];
 editorLabels()
 all('.close').forEach(x=>x.ariaLabel=t[14]);
 all('[data-cols]').forEach(b=>b.title=b.ariaLabel=t[12]+' · '+b.dataset.cols);
 document.querySelector('[data-tab=profile]').textContent=l[8];
 document.querySelector('[data-tab=repo]').textContent=l[9];el('mode').ariaLabel=t[7];el('color').ariaLabel=t[7]+' RGB';
 for(let id of ['amount','amountGoal','taken','capacity','tasks','stars','square'])el(id).ariaLabel=({amount:l[11],amountGoal:l[11]+' '+l[21],taken:l[12],capacity:l[12]+' '+l[21],tasks:l[14],stars:l[20],square:'▢ '+t[7]})[id];
 nameControls();
 all('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang===lang));
}
function settings(){
 const o=opts();document.body.classList.toggle('dark',o.theme==='dark');el('mono').disabled=custom||['Graphite','Honey','Tugra'].includes(palette);const locked=el('mono').disabled;
 el('toneNote').textContent=locked?tr('Bu renk yalnızca kendi tonlarını kullanır.','This accent uses a single hue.',editorWord(1)):o.mono?'':appearanceWords()[6];
 el('toneNote').hidden=!el('toneNote').textContent;
 if(!custom)el('color').value=accent(o);if(el('mono').disabled)el('mono').checked=true;
 all('[data-palette]').forEach(b=>{b.style.setProperty('--swatch',palettes[b.dataset.palette][+(o.theme==='light')]);b.setAttribute('aria-pressed',!custom&&b.dataset.palette===palette)});
 el('avatar').hidden=!o.avatars||!d.userImg;if(d.userImg)el('avatar').src=d.userImg;document.querySelector('[data-tab=goals]').hidden=!d.repo&&!d.days;
 el('identity').textContent='@'+d.login+(d.repo?'   /   '+d.repo:'');
 el('stamp').textContent=(example?l[28]+' · ':'')+(d.stale?'⚠ ':'')+t[18]+' · '+new Date(d.checked).toLocaleString(lang,{month:'short',day:'numeric',hour:'2-digit',minute:'2-digit'});
 all('[data-tab]').forEach(b=>{b.setAttribute('aria-pressed',b.dataset.tab===tab);b.hidden=b.dataset.tab==='repo'&&!d.repo||b.dataset.tab==='goals'&&!d.repo&&!d.days});
 all('[data-cols]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.cols==cols));
 el('gallery').style.setProperty('--cols',cols)
}
const svgURI=s=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s);
const manualKeys=['funding','seats','checklist','sponsors'];
function paint(){
 settings();el('listLabel').textContent=l[36];el('consentText').textContent=l[41];const o=opts();for(let i=selected.length-1;i>=0;i--){
  if((!d.days&&calendarKey(selected[i]))||(!d.repo&&projectKey(selected[i])&&!manualKeys.includes(selected[i]))||card(d,selected[i],o,labels).includes('>'+l[29]+'</text>'))selected.splice(i,1)
 }
 syncSelection();
 el('gallery').replaceChildren();
 for(const k of 'streak profile project globe level wrapped achievements languages rhythm contributors sponsors calendar trend weekday peak months goals runs issues files milestone release stars funding seats checklist'.split(' ')){
  const i=keys.indexOf(k);
  if(!d.days&&calendarKey(k)||!d.repo&&projectKey(k)&&!manualKeys.includes(k)||tab==='repo'&&!projectKey(k)||tab==='profile'&&projectKey(k)||tab==='goals'&&![6,10,11,12,13,19,20,22,25].includes(i))continue;
  const fileKey=mobile.matches&&k==='streak'?'streak-small':k;
  const svg=card(d,fileKey,o,labels),ex=o.samples&&['funding','seats','checklist'].includes(k);
  let item=document.createElement('article');if(k==='streak')item.className='wide';
  item.innerHTML=`<img><div class="caption between"><span></span><nav><button>${icon('code')} README</button><button>${icon('save')} SVG</button></nav></div>`;
  const img=item.querySelector('img');img.src=svgURI(svg);img.alt=l[titleIndex(i)];
  const caption=item.querySelector('span');caption.className='selection';
  let [a,b]=item.querySelectorAll('button');
  const noData=(i<=6&&!d.days)||svg.includes('>'+l[29]+'</text>');
  const single=tr('Tek kart kodu','Card code','HTML');
  a.lastChild.textContent=' '+single;
  a.title=a.ariaLabel=single+' · '+img.alt;b.ariaLabel=img.alt+' SVG';
  a.onclick=()=>{if(noData&&manualKeys.includes(k)){openEditor(k);return}show(fileKey,ex,noData)};
  if(noData&&manualKeys.includes(k)){a.textContent=editorWord(0);a.title=a.ariaLabel=a.textContent+' '+img.alt}
  else if(manualKeys.includes(k)||k==='project'){
   const pen=document.createElement('button');pen.textContent='✎';pen.title=pen.ariaLabel=editorWord(0)+' · '+img.alt;pen.onclick=()=>openEditor(k);item.querySelector('nav').prepend(pen)
  }
  b.onclick=()=>download(fileKey,o.theme);b.disabled=noData;
  const add=document.createElement('button');
  add.className='pick';add.dataset.card=k;add.disabled=noData;
  caption.append(add);markCard(add,k,img.alt);
  add.onclick=()=>{
   const i=selected.indexOf(k);
   if(i<0)selected.push(k);else selected.splice(i,1);
   markCard(add,k,img.alt);syncSelection();
   if(i<0){
    const items=el('selectionItems');
    items.scrollLeft=(document.documentElement.dir==='rtl'?-1:1)*items.scrollWidth
   }
  };
  el('gallery').append(item)
 }
}
function markCard(button,key,name){
 const picked=selected.includes(key);
 const label=appearanceWords()[picked?9:8];
 button.textContent=picked?tr('✓ Seçildi  ×','✓ Selected  ×','− '+label):'+ '+label;
 button.title=button.ariaLabel=label+' · '+name;
 button.setAttribute('aria-pressed',String(picked));
 button.closest('article')?.classList.toggle('in-readme',picked)
}
function syncSelection(){
 const count=selected.length, words=appearanceWords(), items=el('selectionItems');
 const number=new Intl.NumberFormat(lang).format(count);
 el('compose').textContent=l[37]+' ('+number+')';
 el('compose').disabled=!count;
 el('selectionStatus').textContent=count
  ?tr(number+' kart seçildi',number+(count===1?' card selected':' cards selected'),'README · '+number)
  :tr('README için kartların altındaki “+ README’ye ekle” düğmesini kullan.',
      'Choose cards with “+ Add to README” below each preview.', '+ '+words[8]);
 items.replaceChildren();items.hidden=!count;
 selected.forEach((key,index)=>{
  const chip=document.createElement('button'),name=l[titleIndex(keys.indexOf(key))];
  chip.textContent=name+'  ×';chip.ariaLabel=chip.title='README · '+words[9]+' · '+name;
  chip.onclick=()=>{
   selected.splice(selected.indexOf(key),1);
   const pick=el('gallery').querySelector('[data-card="'+key+'"]');
   if(pick)markCard(pick,key,name);
   syncSelection();
   (items.children[index]||items.lastElementChild||pick||el('filters').querySelector('button')).focus({preventScroll:true})
  };
  items.append(chip)
 });
}
function filename(k,theme){return k+'-'+lang+'-'+theme+'.svg'}
function download(k,theme){
 const a=document.createElement('a');a.href=svgURI(card(d,k,{...opts(),theme},labels));a.download=filename(k,theme);document.body.append(a);a.click();a.remove()
}
function show(k,ex=false,empty=false,onlyCode=false){
 const o=opts(),id=keys.indexOf(k.replace('-small','')),isLive=apiBase!==null&&!(k==='project'&&localLogo)&&!ex&&!manualKeys.includes(k)&&!empty;
 if(!onlyCode){chosen=k;el('title').textContent=l[titleIndex(id)];el('preview').hidden=false;el('preview').src=svgURI(card(d,k,o,labels));el('snippet').hidden=empty;el('how').hidden=isLive;el('copy').textContent=t[13];
 let local=location.hostname==='127.0.0.1'||location.hostname==='localhost';
 el('warning').textContent=empty?l[29]+' · '+(calendarKey(k)?'GitHub Actions':l[titleIndex(id)]):isLive?(local?tr('Yerel önizleme. Bu adres yalnızca bu bilgisayarda çalışır.','Local preview. This address works only on this computer.','localhost · '+t[17]):t[17]):l[42];
 }
 const url=(theme,key=k)=>{
  if(!isLive)return './cards/'+filename(key,theme);
  const q=new URLSearchParams({user:d.login,lang,theme,palette});if(projectKey(k))q.set('repo',d.repo);
  q.set('mono',o.mono?'1':'0');if(o.logo==='owner'&&k==='project')q.set('logo','owner');if(o.color)q.set('color',o.color.slice(1));if(!o.avatars)q.set('avatar','0');if(!o.motion)q.set('motion','0');if(o.square)q.set('square','1');if(o.hideIcons)q.set('icons','0');if(k==='stars')q.set('target',val('stars',1));
  return (apiBase||location.origin)+'/v1/'+key+'.svg?'+q.toString().replaceAll('&','&amp;')
 };
 const mobileSources=id===0&&(isLive||onlyCode)?`  <source media="(max-width: 640px) and (prefers-color-scheme: dark)" srcset="${url('dark','streak-small')}">
  <source media="(max-width: 640px)" srcset="${url('light','streak-small')}">
`:'';
 const wide=id===0&&(isLive||onlyCode)?'streak':k;
 const markup=`<picture>
${mobileSources}  <source media="(prefers-color-scheme: dark)" srcset="${url('dark',wide)}">
  <img alt="${escapeXML(l[titleIndex(id)])}" width="${id===0?960:520}" src="${url('light',wide)}">
</picture>`;if(onlyCode)return markup;el('code').value=markup;el('sheet').showModal()
}
function notice(msg=''){el('message').hidden=!msg;el('message').textContent=msg}
async function update(auto=false){
 if(loading)return;
 const u=auto?d.login:el('user').value.trim().replace(/^@/,''),r=auto?d.repo:el('repo').value.trim();
 if(!/^[a-z0-9](?:[a-z0-9-]{0,37}[a-z0-9])?$/i.test(u)||u.includes('--')||r&&(!/^[a-z0-9-]{1,39}\/[\w.-]{1,100}$/i.test(r)||/^\.{1,2}$/.test(r.split('/')[1]))){notice(t[19]+' · owner/repo');return}
 loading=true;el('generate').disabled=true;el('generate').firstElementChild.textContent='…';notice();
 try{
  let result;
  if(apiBase===null)result=await fromBrowser(u,r);
  else{
   const resp=await fetch(apiBase+'/api/cards?'+new URLSearchParams({user:u,repo:r}),{signal:AbortSignal.timeout(55000)});
   if(!resp.ok)throw resp.status;
   result=await resp.json();
  }
  d=result;example=false;active=true;
  if(!auto){resetEditor();selected.length=0;el('consent').checked=false;el('supporters').value='';tab='all';el('examples').checked=true;el('amount').value='0';el('taken').value='0'}
  paint();
  if(!d.days){
   notice(tr('Katkı takvimi için GitHub Actions paketini kur. Diğer kartların hazır.','Install the GitHub Actions kit for the contribution calendar. Your other cards are ready.',l[2]+' → GitHub Actions'));
   const a=document.createElement('a');a.href=document.querySelector('footer a').href;a.textContent=' '+t[17]+' ↗';el('message').append(a);
  }else if(d.stale||d.missing?.length)notice((d.stale?'⚠ '+t[18]+' · ':'')+l[29]+' · '+(d.missing||[]).join(', '))
 }catch(code){notice(t[code===404||code===400?19:code===429||code===403?20:21])}
 finally{loading=false;el('generate').disabled=false;el('generate').firstElementChild.textContent=t[3]}
}
el('lookup').onsubmit=e=>{e.preventDefault();update()};
el('picker').onclick=()=>el('languages').showModal();
el('theme').onclick=()=>{el('mode').value=opts().theme==='dark'?'light':'dark';paint()};
el('tune').onclick=()=>{el('custom').hidden=!el('custom').hidden;el('tune').setAttribute('aria-expanded',!el('custom').hidden)};
el('autoInfo').onclick=()=>{
 el('title').textContent=t[17];el('preview').hidden=el('snippet').hidden=true;el('how').hidden=false;
 el('warning').textContent=apiBase===null?tr('GitHub Pages tarayıcıdan herkese açık verileri alır. Katkı takvimi ve düzenli güncelleme için paketteki GitHub Actions iş akışını kullan.','Pages reads public data in the browser. Run the bundled GitHub Actions workflow for the calendar and scheduled updates.','GitHub Pages + GitHub Actions · 6 h'):tr('Açık sayfa her saat yenilenir. SVG bağlantısı sonraki görüntülemede güncellenir. Bazı depo ayrıntıları altı saat saklanır. GitHub’ın görsel önbelleği gecikme yaratabilir.','The open editor refreshes hourly. SVG URLs refresh on demand. Some repository data is cached for six hours. GitHub may cache images longer.',t[17]+' · 1 h / 6 h');el('sheet').showModal()
};
for(const code in labels){
 const b=document.createElement('button');b.dataset.lang=code;const img=new Image(22,16);img.alt='';img.src=flag(code);
 b.append(img,document.createTextNode(labels[code][0]));b.lang=code;
 b.onclick=()=>{lang=code;translate();paint();notice();el('languages').close()};el('choices').append(b)
}
for(const p in palettes){
 let b=document.createElement('button');b.title=b.ariaLabel=b.dataset.palette=p;
 b.onclick=()=>{palette=p;custom=false;el('mono').checked=['Graphite','Honey','Tugra'].includes(p);paint()};el('colors').append(b)
}
all('[data-tab]').forEach(b=>b.onclick=()=>{tab=b.dataset.tab;paint()});
all('[data-cols]').forEach(b=>b.onclick=()=>{cols=+b.dataset.cols;paint()});
all('.close').forEach(b=>b.onclick=()=>b.closest('dialog').close());
el('resetAppearance').onclick=resetAppearance;
el('custom').oninput=e=>{if(e.target.id==='color')custom=true;paint()};
el('light').onclick=()=>download(chosen,'light');el('dark').onclick=()=>download(chosen,'dark');
el('copy').onclick=async()=>{try{await navigator.clipboard.writeText(el('code').value);el('copy').textContent=t[15]}catch{el('code').select();el('copy').textContent='Ctrl+C / ⌘C'}};
system.onchange=mobile.onchange=()=>{paint();if(el('editor').open)previewEdit()};
setInterval(()=>{if(!document.hidden&&active&&!document.querySelector('dialog[open]'))update(true)},3600000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&active&&!document.querySelector('dialog[open]')&&Date.now()-Date.parse(d.checked)>3600000)update(true)});
function globe(){
 const canvas=el('orbit'),ctx=canvas.getContext('2d'),points=[];
 for(let i=0;i<1100;i++){const y=1-2*(i+.5)/1100;points.push([y,Math.sqrt(1-y*y),i*2.399963])}
 let last=-100;
 function frame(now){
 requestAnimationFrame(frame);if(document.hidden||now-last<48||canvas.getBoundingClientRect().bottom<0)return;last=now;
 const W=canvas.clientWidth,H=canvas.clientHeight,R=Math.min(W,H)*.42,scale=Math.min(devicePixelRatio,2);
 if(canvas.width!==Math.round(W*scale)||canvas.height!==Math.round(H*scale)){canvas.width=W*scale;canvas.height=H*scale}
 ctx.setTransform(scale,0,0,scale,0,0);ctx.clearRect(0,0,W,H);
 ctx.fillStyle=getComputedStyle(document.body).getPropertyValue('--a');let angle=reduced.matches||!el('motion').checked?0:now*.000115;
 for(const [y,r,p] of points){let x=Math.sin(p+angle)*r,z=Math.cos(p+angle)*r,px=(x*.88-y*.475),py=(x*.475+y*.88);
 ctx.globalAlpha=.12+.78*(z+1)/2;ctx.beginPath();ctx.arc(W/2+px*R,H/2+py*R,Math.max(.63,R*(.011+.005*z)),0,Math.PI*2);ctx.fill()}
 }
 requestAnimationFrame(frame)
}
let usage;
function renderBoard(){
 if(!usage?.enabled)return;
 const trMode=lang==='tr',fmt=new Intl.NumberFormat(lang),most=Object.entries(usage.cards).sort((a,b)=>b[1]-a[1])[0];
 el('boardTitle').textContent=trMode?'Kart kullanımı':'Card activity';
 el('starText').textContent=trMode?'Widgets’a yıldız ver':'Star Widgets on GitHub';
 el('statsNote').textContent=trMode?'Sunucunun yanıtladığı istekler sayılır. Önbellek ve otomatik istekler nedeniyle bu sayılar kişi veya kurulum sayısını göstermez.':'Counts successful requests. Caching and bots affect totals. These figures cannot measure people or installs.';
 const list=el('totals');list.replaceChildren();
 for(const [label,v] of [[trMode?'SVG istekleri':'SVG requests',fmt.format(Object.values(usage.cards).reduce((a,b)=>a+b,0))],[trMode?'Veri sorguları':'Data requests',fmt.format(usage.all)],[trMode?'En çok istenen kart':'Most requested card',most?l[titleIndex(keys.indexOf(most[0].replace('-small','')))]: '—']]){
  let dt=document.createElement('dt'),dd=document.createElement('dd'),group=document.createElement('div');
  dt.textContent=label;dd.textContent=v;group.append(dt,dd);list.append(group)
 }
 el('board').hidden=false
}
async function usageBoard(){
 if(apiBase===null||document.hidden)return;
 try{const r=await fetch(apiBase+'/api/stats');if(r.ok){usage=await r.json();renderBoard()}}catch{}
}
const selected=[];initEditor();translate();paint();globe();usageBoard();setInterval(usageBoard,60000);

function chosenMarkdown(){
 return selected.map(key=>show(key,true,false,true).replace('width="520"','width="390"').replace(/\n/g,' ')).join(' ')+'\n'
}
function drawList(){
 const list=el('queue');list.replaceChildren();
 el('buildTitle').textContent=l[37]+' ('+new Intl.NumberFormat(lang).format(selected.length)+')';
 el('composerText').textContent=tr('Yalnızca aşağıdaki kartlar pakete girer. Sırayı oklarla değiştir. ZIP dosyasını açınca README.md ve cards klasörünü yan yana tut.','Only the cards below go into the ZIP. Use the arrows to reorder them. Keep README.md next to the cards folder after unzipping.',l[42]);
 el('pack').textContent='↓ README + SVG (.zip)';
 el('mdcopy').textContent=t[13];el('mdcopy').disabled=el('pack').disabled=!selected.length;
 el('markdown').value=chosenMarkdown();syncSelection();
 for(const [i,k] of selected.entries()){
  const node=document.createElement('div');node.className='queue-item';node.draggable=true;
  const img=new Image();img.src=svgURI(card(d,k,opts(),labels));img.alt=l[titleIndex(keys.indexOf(k))];
  node.append(img);node.ondragstart=e=>{e.dataTransfer.setData('text/plain',String(i));e.dataTransfer.effectAllowed='move'};
  node.ondragover=e=>e.preventDefault();
  node.ondrop=e=>{
   e.preventDefault();let j=Number(e.dataTransfer.getData('text/plain'));
   if(Number.isInteger(j)&&j>=0&&j<selected.length){selected.splice(i,0,selected.splice(j,1)[0]);drawList()}
  };
  for(const [label,move] of [['↑',-1],['↓',1],['×',0]]){
   const b=document.createElement('button');b.textContent=label;b.ariaLabel=label+' '+img.alt;
   b.disabled=i+move<0||i+move>=selected.length;
   b.onclick=()=>{selected.splice(i,1);if(move)selected.splice(i+move,0,k);paint();
    if(!selected.length){el('builder').close();el('markdown').value='';list.replaceChildren();return}
    drawList()};node.append(b)
  }
  list.append(node)
 }
}
el('compose').onclick=()=>{
 if(!selected.length)return;
 drawList();el('builder').showModal()
};
el('mdcopy').onclick=async()=>{try{await navigator.clipboard.writeText(el('markdown').value);el('mdcopy').textContent=t[15]}catch{el('markdown').select();el('mdcopy').textContent='Ctrl+C / ⌘C'}};
el('pack').onclick=()=>{
 const files={'README.md':chosenMarkdown(),'CREDITS.txt':SITE.credit};
 for(const key of selected)for(const theme of ['dark','light']){
  files['cards/'+filename(key,theme)]=card(d,key,{...opts(),theme},labels);
  if(key==='streak')files['cards/'+filename('streak-small',theme)]=card(d,'streak-small',{...opts(),theme},labels)
 }
 const a=document.createElement('a');a.href=URL.createObjectURL(packFiles(files));a.download=d.login+'-widgets.tar';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000)
};
