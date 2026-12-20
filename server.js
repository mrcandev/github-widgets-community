'use strict';
const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const {source,fail,cleanUser,cleanRepo}=require('./github.js');
const {keys,card,palettes,parse,projectKey}=require('./cards.js');
const read=p=>fs.readFileSync(path.join(__dirname,p));
const labels=parse(read('labels.txt').toString());
const files=new Map();
for(const f of fs.readdirSync(path.join(__dirname,'public'))){
 if(!['actions-kit.zip','appearance.js','browser.js','bundle.js','client.js','editor.js',
  'guide-en.html','guide.css','guide.html','index.html','llms-full.txt','llms.txt','mark.svg',
  'monogram.png','robots.txt','site-data.js','sitemap.xml','style.css','ui.txt'].includes(f))continue;
 files.set('/'+f,read('public/'+f))
}
for(const f of fs.readdirSync(path.join(__dirname,'public/flags')))if(f.endsWith('.svg'))files.set('/flags/'+f,read('public/flags/'+f));
files.set('/cards.js',read('cards.js'));files.set('/labels.txt',read('labels.txt'));
files.set('/flags-license.txt',read('licenses/flags.txt'));
files.set('/agpl.txt',read('LICENSE'));
files.set('/notice.txt',read('NOTICE'));
files.set('/icons-license.txt',read('licenses/devicon.txt'));
const types={'.png':'image/png','.zip':'application/zip','.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.txt':'text/plain','.json':'application/json','.xml':'application/xml'};
function options(q){
 let locale=q.get('lang')||'en',theme=q.get('theme')||'light',palette=q.get('palette')||'Orbit',color=q.get('color')||'';
 if(!Object.hasOwn(labels,locale)||!['light','dark'].includes(theme)||!Object.hasOwn(palettes,palette)||color&&!/^[a-f0-9]{6}$/i.test(color))throw fail(400);
 const target=Number(q.get('target')||100);
 if(!Number.isSafeInteger(target)||target<1||target>1e9)throw fail(400);
 return {locale,theme,palette,logo:q.get('logo')==='owner'?'owner':'auto',mono:q.get('mono')==='1',color:color?'#'+color:null,avatars:q.get('avatar')!=='0',motion:q.get('motion')!=='0',square:q.get('square')==='1',hideIcons:q.get('icons')==='0',hideUser:q.get('hideUser')==='1',hideRepo:q.get('hideRepo')==='1',goals:{stars:[0,target]}}
}
function start(provider=source()){
 const clients=new Map, rendered=new Map;
 return http.createServer(async(req,res)=>{
  const send=(status,body,type='application/json',ttl=0)=>{
   res.writeHead(status,{'Content-Type':type+'; charset=utf-8','X-Content-Type-Options':'nosniff','X-Frame-Options':'DENY','Permissions-Policy':'camera=(), microphone=(), geolocation=(), payment=()','Referrer-Policy':'no-referrer','Cache-Control':ttl?'public, max-age='+ttl+', stale-while-revalidate=60':'no-store','Content-Security-Policy':"default-src 'self'; img-src 'self' data: blob:; script-src 'self'; style-src 'self' 'unsafe-inline'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'; worker-src 'none'"});res.end(req.method==='HEAD'?undefined:body)
  };
  try{
   if(!['GET','HEAD'].includes(req.method)||req.url.length>1350)throw fail(400);
   const url=new URL(req.url,'http://localhost'),q=url.searchParams,f=url.pathname==='/'?'/index.html':url.pathname;
   if(f==='/healthz')return send(200,'{"ok":true}');
   if(f==='/api/stats')return send(200,JSON.stringify({enabled:false}),'application/json',30);
   if(files.has(f))return send(200,files.get(f),types[path.extname(f)],f.startsWith('/flags/')?86400:0);
   const match=f.match(/^\/v1\/([a-z-]+)\.svg$/),k=match?.[1]||'all';
   if(f!=='/api/cards'&&(!match||![...keys,'streak-small'].includes(k)))throw fail(404);
   const addr=req.headers['x-real-ip'];
   const ip=process.env.TRUST_PROXY==='1'&&require('node:net').isIP(addr)?addr:req.socket.remoteAddress,now=Date.now();
   let counter=clients.get(ip);
   if(!counter||now-counter.time>=60000){clients.set(ip,counter={time:now,n:0});if(clients.size>1000)clients.delete(clients.keys().next().value)}
   if(++counter.n>120)throw fail(429);
   const opt=options(q),user=q.get('user'),repo=q.get('repo')||'';
   if(!cleanUser(user)||repo&&!cleanRepo(repo)||projectKey(k)&&!repo)throw fail(400);
   if(['seats','funding','checklist','sponsors'].includes(k))throw fail(422);
   const id=JSON.stringify([k,user,repo,opt]);
   function svg(entry,hit){
    res.setHeader('X-Data-Checked',entry.checked);
    res.setHeader('X-Data-Stale',entry.stale?'1':'0');
    res.setHeader('X-Widget-Cache',hit?'hit':'miss');
    return send(200,entry.svg,'image/svg+xml',Math.max(1,Math.ceil((entry.until-Date.now())/1000)))
   }
   const saved=rendered.get(id);
   if(saved?.until>now)return svg(saved,true);
   const d=await provider.load(user,k==='all'||projectKey(k)?repo:'',k,opt.avatars);
   if(k==='all')return send(200,JSON.stringify(d));
   if(d.missing.length)throw fail(503);
   const item={svg:Buffer.from(card(d,k,opt,labels)),checked:d.checked,stale:d.stale,until:Date.now()+(d.stale?60000:300000)};
   if(item.svg.length<=160000){
    rendered.delete(id);rendered.set(id,item);
    if(rendered.size>128)rendered.delete(rendered.keys().next().value)
   }
   return svg(item,false)
  }catch(e){let code=e.status||502;if(code===429)res.setHeader('Retry-After','60');return send(code,JSON.stringify({error:code}))}
 })
}
if(require.main===module)start().listen(+(process.env.PORT||18931),process.env.CONTAINER==='1'?'0.0.0.0':'127.0.0.1',()=>console.log('Local widget studio ready'));
module.exports={start,options};
