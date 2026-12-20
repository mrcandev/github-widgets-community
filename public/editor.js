'use strict';
let localLogo=null;
const words={
 tr:'Düzenle|Tek rengin tonları|Para birimi|Buton|Metin|Proje logosu|Kart düzenle',
 en:'Edit|Single hue|Currency|Button|Text|Project logo|Edit card',
 de:'Bearbeiten|Einfarbig|Währung|Schaltfläche|Text|Projektlogo|Karte bearbeiten',
 fr:'Modifier|Monochrome|Devise|Bouton|Texte|Logo du projet|Modifier la carte',
 es:'Editar|Monocromo|Moneda|Botón|Texto|Logo del proyecto|Editar tarjeta',
 pt:'Editar|Monocromático|Moeda|Botão|Texto|Logo do projeto|Editar cartão',
 it:'Modifica|Monocromatico|Valuta|Pulsante|Testo|Logo del progetto|Modifica scheda',
 nl:'Bewerken|Eén kleurtint|Valuta|Knop|Tekst|Projectlogo|Kaart bewerken',
 sv:'Redigera|En färgton|Valuta|Knapp|Text|Projektlogotyp|Redigera kort',
 nb:'Rediger|Én fargetone|Valuta|Knapp|Tekst|Prosjektlogo|Rediger kort',
 da:'Rediger|Én farvetone|Valuta|Knap|Tekst|Projektlogo|Rediger kort',
 fi:'Muokkaa|Yksivärinen|Valuutta|Painike|Teksti|Projektin logo|Muokkaa korttia',
 pl:'Edytuj|Odcienie jednego koloru|Waluta|Przycisk|Tekst|Logo projektu|Edytuj kartę',
 cs:'Upravit|Odstíny jedné barvy|Měna|Tlačítko|Text|Logo projektu|Upravit kartu',
 ro:'Editează|Monocrom|Monedă|Buton|Text|Sigla proiectului|Editează cardul',
 hu:'Szerkesztés|Egyszínű|Pénznem|Gomb|Szöveg|Projektlogó|Kártya szerkesztése',
 el:'Επεξεργασία|Μονόχρωμο|Νόμισμα|Κουμπί|Κείμενο|Λογότυπο έργου|Επεξεργασία κάρτας',
 bg:'Редактиране|Един цвят|Валута|Бутон|Текст|Лого на проекта|Редактиране на карта',
 uk:'Змінити|Відтінки одного кольору|Валюта|Кнопка|Текст|Логотип проєкту|Змінити картку',
 ru:'Изменить|Оттенки одного цвета|Валюта|Кнопка|Текст|Логотип проекта|Изменить карточку',
 az:'Redaktə et|Bir rəngin çalarları|Valyuta|Düymə|Mətn|Layihə loqosu|Kartı redaktə et',
 ar:'تعديل|درجات لون واحد|العملة|زر|النص|شعار المشروع|تعديل البطاقة',
 fa:'ویرایش|طیف یک رنگ|واحد پول|دکمه|متن|نشان پروژه|ویرایش کارت',
 hi:'संपादित करें|एक रंग के शेड|मुद्रा|बटन|टेक्स्ट|प्रोजेक्ट का लोगो|कार्ड संपादित करें',
 zh:'编辑|单色|货币|按钮|文字|项目徽标|编辑卡片',
 ja:'編集|単色|通貨|ボタン|テキスト|プロジェクトのロゴ|カードを編集',
 ko:'편집|단색|통화|버튼|텍스트|프로젝트 로고|카드 편집',
 vi:'Sửa|Đơn sắc|Tiền tệ|Nút|Văn bản|Logo dự án|Sửa thẻ',
 th:'แก้ไข|สีเดียว|สกุลเงิน|ปุ่ม|ข้อความ|โลโก้โครงการ|แก้ไขการ์ด',
 id:'Edit|Satu warna|Mata uang|Tombol|Teks|Logo proyek|Edit kartu'
};
const editorWord=i=>(words[lang]||words.en).split('|')[i];
const presets={
 project:['Projeyi incele','Explore project','project','#1d4fc3'],
 sponsor:['GitHub Sponsors','GitHub Sponsors','heart','#bb245d'],
 coffee:['Buy Me a Coffee','Buy Me a Coffee','coffee','#ffdd00'],
 docs:['Belgeler','Documentation','docs','#135e55'],
 demo:['Canlı demo','Live demo','play','#1464b9'],
 download:['İndir','Download','download','#27583f'],
 linkedin:['LinkedIn','LinkedIn','linkedin','#0a66c2'],
 x:['X','X','xmark','#121212'],
 github:['GitHub','GitHub','external','#24292f'],
 social:['Sosyal profil','Social profile','profile','#3455c5'],
 star:['Yıldız ver','Star on GitHub','stars','#f9bb34']
};
function setPreset(){
 const id=el('preset').value,p=presets[id],repo=d.repo?'https://github.com/'+d.repo:'';
 el('btnIcon').value=p[2];el('btnText').value=p[lang==='tr'?0:1];el('btnColor').value=p[3];
 const target={project:repo,star:repo,sponsor:'https://github.com/sponsors/'+d.login,github:'https://github.com/'+d.login,docs:repo&&repo+'#readme',download:repo&&repo+'/releases'};
 el('btnUrl').value=target[id]||'';
 el('btnUrl').placeholder=({coffee:'https://buymeacoffee.com/…',linkedin:'https://www.linkedin.com/in/…',x:'https://x.com/…'})[id]||'https://…';
}
const typesList=['funding','seats','checklist','sponsors','project','button'];
function editorLabels(){
 const kind=el('kind'),old=kind.value,previous=el('preset').value,symbol=el('btnIcon').value;
 el('shortcut').textContent='+ '+editorWord(3);
 el('logoTitle').textContent=editorWord(5);
 el('logoMode').options[0].text=lang==='tr'?'Proje logosu varsa kullan':'Prefer project logo';
 el('logoMode').options[1].text=lang==='tr'?'GitHub sahibi':'GitHub owner';
 if(previous&&el('btnText').value===presets[previous][lang==='tr'?1:0])el('btnText').value=presets[previous][lang==='tr'?0:1];
 el('presetTitle').textContent=lang==='tr'?'Hazır şablon':'Template';
 for(const [id,index] of [['preset',0],['btnIcon',2]]){
  el(id).replaceChildren(...Object.entries(presets).map(([key,p])=>new Option(p[lang==='tr'?0:1],index?p[index]:key)))
 }
 if(previous){el('preset').value=previous;el('btnIcon').value=symbol}else setPreset();
 renderBoard();
 kind.replaceChildren(...typesList.map(k=>new Option(k==='button'?editorWord(3):l[titleIndex(keys.indexOf(k))],k)));
 kind.value=old||'funding';
 for(const [id,i] of [['edit',6],['editTitle',6],['monoLabel',1],['currencyLabel',2],['iconLabel',5],['btnLabel',4]])el(id).textContent=editorWord(i);
 for(const id of ['kindLabel','formatLabel','btnColorLabel','shapeLabel'])el(id).textContent=id==='kindLabel'?'Widget':id==='shapeLabel'?(lang==='tr'?'Simge':'Icon'):id==='btnColorLabel'?'RGB':t[7];
 all('.goalLabel').forEach(x=>x.textContent=l[21]);
 el('moreTask').textContent='+ '+l[40];el('taskHint').textContent=tr('En fazla 5 görev. Her satır için - [ ] veya - [x] kullan.','Up to 5 tasks. Start each line with - [ ] or - [x].','1–5 · - [ ] / - [x]');
 el('tasks').ariaLabel=l[14]+' Markdown';el('copyButton').textContent=t[13];el('clearLogo').ariaLabel='↺ '+editorWord(5);
 el('localNote').textContent=tr('Girdiğin bilgiler tarayıcıda kalır.','What you enter stays in this browser.',l[8]+' · SVG');
 el('monoLabel').textContent=editorWord(1);
 el('edit').title=typesList.map(k=>k==='button'?editorWord(3):l[titleIndex(keys.indexOf(k))]).join(' · ');
 el('toneNote').hidden=true;buildRows();
}
function taskData(){
 return el('tasks').value.split(/\r?\n/).map(x=>x.trim()).filter(Boolean).slice(0,5).map(x=>[x.replace(/^(?:[-*+]\s+)?\[[xX ]\]\s*/,'').slice(0,42),/^(?:[-*+]\s+)?\[x\]/i.test(x)])
}
function storeRows(rows){
 el('tasks').value=rows.map(([v,done])=>'- ['+(done?'x':' ')+'] '+v).join('\n')
}
function buildRows(){
 const list=el('taskRows'),rows=taskData();list.replaceChildren();
 rows.forEach(([value,done],i)=>{
  const row=document.createElement('div'),check=document.createElement('input'),field=document.createElement('input');
  check.type='checkbox';check.checked=done;check.ariaLabel='✓ '+(i+1);
  field.value=value;field.type='text';field.maxLength=42;field.ariaLabel=l[14]+' '+(i+1);field.dir='auto';
  row.append(check,field);
  check.oninput=field.oninput=()=>{rows[i]=[field.value,check.checked];storeRows(rows)};
  for(const [glyph,delta] of [['↑',-1],['↓',1],['×',0]]){
   const b=document.createElement('button');b.textContent=glyph;b.ariaLabel=glyph+' '+(i+1);b.disabled=i+delta<0||i+delta>=rows.length;
   b.onclick=()=>{const item=rows.splice(i,1)[0];if(delta)rows.splice(i+delta,0,item);storeRows(rows);buildRows();previewEdit()};
   row.append(b)
  }
  list.append(row)
 });
 el('moreTask').disabled=rows.length>=5
}
function resetEditor(){
 el('tasks').value=el('tasks').defaultValue;buildRows();el('ownIcon').value='';localLogo=null;
 el('logoMode').value='auto';el('preset').value=d.repo?'project':'github';setPreset();el('capacity').value='10';el('amountGoal').value='1000'
}
function openEditor(k){
 el('kind').querySelector('[value=project]').disabled=!d.repo;
 el('kind').value=k==='project'&&!d.repo?'funding':k;

 el('editor').showModal();previewEdit()
}
function buttonItem(){
 const name=el('btnText').value.trim(),color=el('btnColor').value,fg=color,icon=el('btnIcon').value;
 const lum=[1,3,5].reduce((v,n,i)=>{let a=parseInt(color.slice(n,n+2),16)/255;return v+[.2126,.7152,.0722][i]*(a<=.04045?a/12.92:((a+.055)/1.055)**2.4)},0);
 const ink=lum>.179?'#000000':'#ffffff',file='button-'+el('preset').value+'.svg';
 const esc=escapeXML(name),svg=`<svg xmlns="http://www.w3.org/2000/svg" width="244" height="44" viewBox="0 0 244 44"><title>${esc}</title><rect width="244" height="44" rx="10" fill="${fg}"/>${glyph(icon,15,12,20,ink)}<text font-family="system-ui,sans-serif" x="135" y="27" fill="${ink}" text-anchor="middle" font-size="${Math.min(15,181/Math.max(1,[...name].length*.76))}" font-weight="600">${esc}</text></svg>`;
 let url;try{url=new URL(el('btnUrl').value)}catch{}
 const valid=url?.protocol==='https:'&&!url.username&&!url.password&&!!name;
 return {svg,file,valid,md:valid?'[!['+name.replace(/[\[\]\\<>]/g,'')+'](./cards/'+file+')]('+url.href.replaceAll('(','%28').replaceAll(')','%29')+')':''}
}
function previewEdit(){
 const k=el('kind').value,button=k==='button',o=opts();
 all('[data-kind]').forEach(x=>x.hidden=x.dataset.kind!==k);
 el('demoSwitch').hidden=!['funding','seats','checklist'].includes(k);
 el('editActions').hidden=button;el('linkTools').hidden=!button;
 const cs=el('currency').value;
 el('moneyStyle').options[0].text=new Intl.NumberFormat(lang,{style:'currency',currency:cs,currencyDisplay:'narrowSymbol'}).formatToParts(0).find(p=>p.type==='currency').value;
 el('moneyStyle').options[1].text=cs;
 el('currency').disabled=o.moneyStyle==='percent';
 const bt=button?buttonItem():null;
 const svg=button?bt.svg:card(d,k,{...o,avatars:true},labels);
 el('customPreview').src=svgURI(svg);el('customPreview').alt=el('kind').selectedOptions[0].text;
 el('btnMd').value=bt?.md||'';el('copyButton').textContent=t[13];
 el('saveButton').disabled=el('copyButton').disabled=!bt?.valid;
 const invalid=k==='funding'&&(!el('amount').value||!el('amountGoal').value||!el('amount').validity.valid||!el('amountGoal').validity.valid)||k==='seats'&&(!el('taken').value||!el('capacity').value||!el('taken').validity.valid||!el('capacity').validity.valid||val('taken')>val('capacity'))||k==='checklist'&&el('tasks').value.split(/\r?\n/).filter(x=>x.trim()).length>5;
 el('editorHint').textContent=button?(bt.valid?tr('SVG dosyasını cards klasörüne koy. Markdown bağlantıyı ekler.','Save the SVG in cards. The Markdown adds the link.',l[42]):tr('Bağlantıyı https:// ile birlikte gir.','Enter the full HTTPS link.','https://…')):invalid?tr('Değerleri kontrol et. Görev sınırı 5, dolu koltuk sayısı kapasiteyi aşamaz.','Check your values. Limit tasks to five and seats to capacity.',l[29]):k==='funding'?tr('Tutar elle girilir. Para birimini değiştirmek kur dönüşümü yapmaz.','Amounts are manual. Changing currency does not convert them.',l[42]):k==='sponsors'?l[41]:l[42];
 el('place').textContent=selected.includes(k)?'✓ README':'+ README';
 el('place').disabled=el('editSvg').disabled=!!invalid||svg.includes('>'+l[29]+'</text>');
}
function initEditor(){
 el('shortcut').onclick=()=>openEditor('button');
 el('preset').onchange=()=>{setPreset();previewEdit()};
 el('logoMode').onchange=()=>{localLogo=null;el('ownIcon').value='';previewEdit()};
 el('edit').onclick=()=>openEditor(el('kind').value);
 el('editor').onclose=()=>paint();
 el('editor').oninput=e=>{if(e.target.id==='tasks')buildRows();previewEdit()};
 el('moreTask').onclick=()=>{const r=taskData();if(r.length>=5)return;storeRows([...r,['',false]]);buildRows();el('taskRows').lastChild.querySelector('input[type=text]').focus();previewEdit()};
 el('ownIcon').onchange=async()=>{
  const f=el('ownIcon').files[0];if(!f)return;
  if(f.size>90000||!['image/jpeg','image/png'].includes(f.type)){el('editorHint').textContent='PNG / JPEG · ≤ 90 KB';el('ownIcon').value='';return}
  const reader=new FileReader();reader.onload=()=>{el('logoMode').value='auto';localLogo=reader.result;el('avatars').checked=true;previewEdit()};reader.readAsDataURL(f)
 };
 el('clearLogo').onclick=()=>{localLogo=null;el('ownIcon').value='';previewEdit()};
 el('place').onclick=()=>{const k=el('kind').value;if(k==='project')el('avatars').checked=true;if(!selected.includes(k))selected.push(k);el('editor').close();paint();drawList();el('builder').showModal()};
 el('editSvg').onclick=()=>{if(el('kind').value==='project')el('avatars').checked=true;download(el('kind').value,opts().theme)};
 el('saveButton').onclick=()=>{const a=document.createElement('a');a.download=buttonItem().file;a.href=svgURI(buttonItem().svg);a.click()};
 el('copyButton').onclick=async()=>{try{await navigator.clipboard.writeText(buttonItem().md);el('copyButton').textContent=t[15]}catch{el('btnMd').select()}}
}
