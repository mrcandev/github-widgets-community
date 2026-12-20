'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {start,options}=require('./server'),{Cache,source,fail}=require('./github'),{keys,card,parse}=require('./cards'),gen=require('./generator');
const data=require('./preview.json');
async function verify(){
 const labels=parse(fs.readFileSync('labels.txt','utf8'));
 const ui=fs.readFileSync('public/ui.txt','utf8').trim().split('\n').map(x=>x.split('|'));
 const appearance=require('node:vm').runInNewContext(fs.readFileSync('public/appearance.js','utf8')+';appearanceCopy');
 for(const code of Object.keys(labels)){
  assert(appearance[code],code);assert.equal(appearance[code].split('|').filter(Boolean).length,10,code);
 }
 for(const theme of ['dark','light']){
  const cfg={locale:'tr',theme,palette:'Orbit'};
  const render=extra=>card(data,'streak',{...cfg,...extra},labels);
  const multicolor=theme==='dark'?'#5eead4':'#006d60';
  assert(render({}).includes(multicolor));
  for(const palette of ['Honey','Graphite','Tugra'])assert(!render({palette,mono:false}).includes(multicolor));
  assert(!render({mono:true}).includes(multicolor));
 }
 assert.equal(ui.length,30);assert.equal(keys.length,26);
 for(let [lang,flag,...text] of ui){
  assert.equal(text.length,22);assert(labels[lang]);assert(text.every(Boolean));assert(fs.existsSync('public/flags/'+flag+'.svg'))
  for(let theme of ['dark','light'])for(let key of [...keys,'streak-small']){
   let s=card(data,key,{theme,locale:lang,goals:{},motion:true},labels);
   assert(!/NaN|undefined|<script|href="https?:/.test(s));
   const still=card(data,key,{theme,locale:lang,goals:{},motion:false},labels);
   assert(!still.includes('animation:'))
  }
 }
 console.log('30 locales, 32 flag assets, 3240 SVG variants');
 let now=0,n=0;
 const c=new Cache(()=>now),update=()=>c.get('same',60000,async()=>++n);
 await Promise.all(Array.from({length:18},update));assert.equal(n,1);
 now=59999;assert.equal((await update()).value,1);now=60001;assert.equal((await update()).value,2);
 now+=61000;assert((await c.get('same',60,()=>{throw fail(429)})).stale);
 now+=61000;await assert.rejects(c.get('same',60,()=>{throw fail(404)}));
 let requests=0,calendars=0;
 const provider=source({clock:()=>now,calendar:async()=>{calendars++;return {days:data.days,run:data.run,date:data.date}},request:async url=>{
  requests++;return new Response(JSON.stringify({login:'example',type:'User',followers:3,public_repos:1}))
 }});
 await Promise.all(['all','profile','streak','calendar'].map(x=>provider.load('example','',x,false)));
 assert.equal(requests,1);assert.equal(calendars,1);
 now+=3600001;await provider.load('example','','all',false);
 assert.equal(requests,2);assert.equal(calendars,2);
 console.log('Cache hits, concurrency, hourly refresh, stale on failures, 404 invalidation');
 const app=start({load:async()=>data});await new Promise(r=>app.listen(0,'127.0.0.1',r));
 try{
 const root='http://127.0.0.1:'+app.address().port;
 for(const [url,expected] of [['/',200],['/llms.txt',200],['/appearance.js',200],['/guide.html',200],['/guide-en.html',200],['/guide.css',200],['/preview.json',404],['/api/cards?user=octocat',200],['/v1/profile.svg?user=octocat&lang=tr',200],['/v1/languages.svg?user=x&repo=a/b',200],['/v1/streak.svg?user=x&lang=missing',400],['/api/cards?user=../x',400],['/v1/profile.svg?user=x&repo=a/..',400],['/v1/missing.svg?user=x',404],['/v1/funding.svg?user=x&repo=a/b',422]]){
   const r=await fetch(root+url);assert.equal(r.status,expected,url);
    assert.equal(r.headers.get('x-frame-options'),'DENY');
   assert.match(r.headers.get('content-security-policy'),/form-action 'self'/);
  if(url.includes('.svg')&&expected===200)assert.match(await r.text(),/^<svg/)
 }
 }finally{app.close()}
 const local=start({load:async()=>data});await new Promise(r=>local.listen(0,'127.0.0.1',r));
 try{
  const get=k=>fetch('http://127.0.0.1:'+local.address().port+'/v1/'+k+'.svg?user=mrcandev');
  const first=await get('profile');assert.equal(first.headers.get('X-Widget-Cache'),'miss');
  assert((await first.text()).includes('Ömer Can AYDINOĞLU'));
  assert.equal((await get('profile')).headers.get('X-Widget-Cache'),'hit');
  for(const k of ['level','globe','achievements','wrapped'])assert.equal((await get(k)).status,200);
  assert.equal((await get('sponsors')).status,422);
 }finally{local.close()}
 const cal=require('./calendar');
 const today=Date.UTC(2026,0,2),DAY=86400000;
 const days=new Map(Array.from({length:402},(_,i)=>[today-i*DAY,i===0||i===401?0:1]));
 const result=await cal.readCalendar('tester',today,async()=>days);
 assert.equal(result.run,400);assert.equal(result.days.length,365);assert.equal(result.date,'2026-01-01');
 days.delete(today-DAY);await assert.rejects(cal.readCalendar('tester',today,async()=>days));
 const x=card(data,'sponsors',{locale:'tr',theme:'dark',supporters:['<A&B>']},labels);
 assert(x.includes('&lt;A&amp;B&gt;'));assert(!x.includes('<A&B>'));
 console.log('Rendered cache, profile identity, multi-year streak, missing days and escaped names passed');
 const temp=fs.mkdtempSync(path.join(require('os').tmpdir(),'widget-validation-'));
 try{
 await gen(data.login,data.repo,temp,data);
 assert(!fs.existsSync(path.join(temp,'snapshot.json')));
 assert.equal(fs.readdirSync(temp).filter(x=>x.endsWith('.svg')).length,1380);
 console.log('HTTP routes and offline GitHub Actions generator passed')
 }finally{fs.rmSync(temp,{recursive:true})}
}
verify().catch(e=>{console.error(e);process.exitCode=1});
