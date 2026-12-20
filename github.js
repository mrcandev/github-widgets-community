'use strict';
const fs=require('node:fs'),path=require('node:path');
const {readCalendar}=require('./calendar.js');
const {calendarKey,commitBins}=require('./cards.js');
const icons=require('./icons.json');
const HOUR=3600000,fail=(status)=>Object.assign(new Error(String(status)),{status});
const cleanUser=u=>/^[a-z0-9](?:[a-z0-9-]{0,37}[a-z0-9])?$/i.test(u||'')&&!u.includes('--');
const cleanRepo=r=>{let a=r.split('/');return a.length===2&&cleanUser(a[0])&&/^[a-z0-9_.-]{1,100}$/i.test(a[1])&&!['.','..'].includes(a[1])};
class Cache{
 constructor(clock=Date.now){this.clock=clock;this.rows=new Map;this.pending=new Map}
 async get(key,ttl,fn){
  let now=this.clock(),v=this.rows.get(key);
  if(v?.expires>now){if(v.error)throw v.error;return v}
  if(this.pending.has(key))return this.pending.get(key);
  if(this.pending.size>=24)throw fail(429);
  const job=Promise.resolve().then(()=>fn()).then(value=>({value,at:now,expires:now+ttl})).catch(error=>{
   if(v?.value&&now-v.at<24*HOUR&&error.status!==404)return {...v,expires:now+60000,stale:true};
   return {error,expires:now+60000}
  }).then(row=>{
   this.rows.delete(key);this.rows.set(key,row);
   while(this.rows.size>640)this.rows.delete(this.rows.keys().next().value);
   if(row.error)throw row.error;
   return row
  }).finally(()=>this.pending.delete(key));
  this.pending.set(key,job);return job
 }
}
function source({clock=Date.now,request=fetch,calendar=readCalendar,workflowToken='',installation=null,excludedRepo=''}={}){
 const cache=new Cache(clock),hits=[];let pause=0,queue=Promise.resolve();
 const api=async (endpoint,reduce)=>{
   let task=queue.then(async()=>{
    const now=clock();while(hits.length&&hits[0]<=now-HOUR)hits.shift();
    if(hits.length>=(installation?4250:workflowToken?850:55)||pause>now)throw fail(429);
    hits.push(now);
    const token=installation?await installation():workflowToken;
    const res=await request('https://api.github.com/'+endpoint,{redirect:'error',headers:{...(token?{Authorization:'Bearer '+token}:{}),'User-Agent':'mrcan-widgets','Accept':'application/vnd.github+json'},signal:AbortSignal.timeout(8500)});
    if(res.headers.get('x-ratelimit-remaining')==='0'||[429,403].includes(res.status)){
     pause=Math.max(now+(Number(res.headers.get('retry-after'))||60)*1000,res.headers.get('x-ratelimit-remaining')==='0'?Number(res.headers.get('x-ratelimit-reset'))*1000:0);
    }
    if(!res.ok)throw fail(res.status===404?404:res.status===403||res.status===429?429:502);
    return reduce(await res.json())
   });queue=task.catch(()=>{});return task
 };
 async function avatar(id){
  if(!Number.isSafeInteger(id)||id<=0)return null;
  try{return (await cache.get('pic'+id,24*HOUR,async()=>{
   const r=await request('https://avatars.githubusercontent.com/u/'+id+'?s=96&v=4',{redirect:'error',signal:AbortSignal.timeout(5000)});
   const type=r.headers.get('content-type');
   if(!r.ok||!['image/png','image/jpeg'].includes(type)||Number(r.headers.get('content-length'))>90000)return null;
   const data=Buffer.from(await r.arrayBuffer());return data.length<=90000?'data:'+type+';base64,'+data.toString('base64'):null
  })).value}catch{return null}
 }
 async function load(user,repo='',key='all',images=true){
  if(!cleanUser(user)||(repo&&!cleanRepo(repo)))throw fail(400);
  const u=user.toLowerCase(),p=repo.toLowerCase(),base='repos/'+p;
  if(installation&&p===excludedRepo&&p)throw fail(404);
  const d={login:user,repo,counts:[0,0,0,0,0],langs:{},icons:{},missing:[]};
  const rows=[];
  const get=async(id,fn,ttl=HOUR)=>{
   const row=await cache.get(id,ttl,fn);rows.push(row);return row.value
  };
  const needs=x=>key==='all'||key===x;
  if(needs('profile')||!repo){
   let a=await get('user/'+u,()=>api('users/'+u,r=>{
    if(r.login?.toLowerCase()!==u)throw fail(404);
    return {login:r.login,type:r.type,id:r.id,counts:[r.followers,r.public_repos]}
   }));
   d.login=a.login;d.counts.splice(0,2,...a.counts);
   if(images)d.userImg=await avatar(a.id);
   if(a.type==='Organization'&&key!=='profile')d.missing.push('calendar')
  }
  if((key==='all'||calendarKey(key))&&!d.missing.includes('calendar')){
   try{Object.assign(d,await get('cal/'+u,()=>calendar(u)))}catch(e){if(key!=='all')throw fail(503);d.missing.push('calendar')}
  }
  if(repo){
   const proj=await get(base,()=>api(base,r=>{
     if(r.private!==false||r.full_name?.toLowerCase()!==p)throw fail(404);
     return {name:r.full_name,id:r.owner.id,stats:[r.stargazers_count,r.forks_count,r.open_issues_count]}
   }));
   d.repo=proj.name;d.counts.splice(2,3,...proj.stats);if(images&&needs('project'))d.ownerImg=await avatar(proj.id);
   const optional=async(k,suffix,fn,ttl=6*HOUR)=>{
    if(!needs(k))return;
    try{d[k]=await get(base+suffix,()=>api(base+suffix,fn),ttl)}
    catch(e){if(key!=='all')throw e;d.missing.push(k)}
   };
   await optional('rhythm','/commits?per_page=100',commitBins,2*HOUR);
   await optional('languages','/languages',o=>o);d.langs=d.languages||{};delete d.languages;
   for(const lang of Object.keys(d.langs))if(Object.hasOwn(icons,lang))d.icons[lang]='data:image/svg+xml;base64,'+fs.readFileSync(path.join(__dirname,'logos',icons[lang]+'.svg')).toString('base64');
   await optional('issues','/pulls?state=open&per_page=100',a=>a.length,HOUR);
   if(d.issues!=null&&d.issues<=d.counts[4]&&(d.issues<100||d.issues===d.counts[4]))d.prs=d.issues;
   await optional('runs','/actions/runs?per_page=10&status=completed',a=>a.workflow_runs.map(x=>x.conclusion),HOUR);
   await optional('release','/releases?per_page=30',a=>{const x=a.find(r=>!r.prerelease&&!r.draft);return x?[x.tag_name,x.published_at.slice(0,10),x.assets.reduce((s,y)=>s+y.download_count,0)]:null});
   await optional('contributors','/contributors?per_page=5',a=>a.map(x=>[x.login,x.contributions,x.id]));
   if(d.contributors)d.contributors=await Promise.all(d.contributors.map(async([name,v,id])=>[name,v,images?await avatar(id):null]));
   await optional('files','/community/profile',a=>['readme','license','contributing','code_of_conduct','pull_request_template'].map(k=>!!a.files[k]));
   await optional('milestone','/milestones?state=open&sort=due_on&direction=asc&per_page=1',a=>a.length?[a[0].title,a[0].closed_issues,a[0].open_issues]:null)
  }
  d.checked=new Date(Math.min(...rows.map(r=>r.at))).toISOString();d.stale=rows.some(r=>r.stale);return d
 }
 return {load,cache}
}
module.exports={source,cleanUser,cleanRepo,Cache,fail};
