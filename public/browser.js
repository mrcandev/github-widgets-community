'use strict';
// A GitHub Pages visitor uses their browser's anonymous GitHub API allowance.
const browserCache=new Map();
async function fromBrowser(user,repo){
 const read=async p=>{
  const hit=browserCache.get(p);if(hit&&Date.now()-hit.at<3600000)return hit.item;
  const r=await fetch('https://api.github.com/'+p,{credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(10000)});
  if(!r.ok)throw r.status;
  const item=await r.json();if(browserCache.size>=24)browserCache.delete(browserCache.keys().next().value);
  browserCache.set(p,{at:Date.now(),item});return item
 };
 const avatar=async id=>{
  if(!Number.isInteger(id))return null;
  try{
   let r=await fetch('https://avatars.githubusercontent.com/u/'+id+'?s=96&v=4',{credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(4000)});
   let b=await r.blob();if(!r.ok||!['image/jpeg','image/png'].includes(b.type)||b.size>90000)return null;
   return new Promise(resolve=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=()=>resolve(null);reader.readAsDataURL(b)})
  }catch{return null}
 };
 const u=await read('users/'+user),d={checked:new Date(browserCache.get('users/'+user).at).toISOString(),login:u.login,repo,counts:[u.followers,u.public_repos,0,0,0],langs:{},icons:{},missing:['calendar'],userImg:await avatar(u.id)};
 if(!repo)return d;
 const root='repos/'+repo,p=await read(root);
 if(p.private!==false)throw 404;
 d.ownerImg=await avatar(p.owner.id);d.repo=p.full_name;d.counts.splice(2,3,p.stargazers_count,p.forks_count,p.open_issues_count);
 for(const [k,part,reduce] of [
 ['rhythm','commits?per_page=100',commitBins],
 ['langs','languages',r=>r],
 ['contributors','contributors?per_page=5',r=>r.map(x=>[x.login,x.contributions,x.id])],
 ['runs','actions/runs?status=completed&per_page=10',r=>r.workflow_runs.map(w=>w.conclusion)],
 ['prs','pulls?state=open&per_page=100',r=>r.length<=p.open_issues_count&&r.length<100?r.length:null],
 ['release','releases?per_page=30',r=>{const x=r.find(z=>!z.prerelease&&!z.draft);return x?[x.tag_name,x.published_at.slice(0,10),x.assets.reduce((a,b)=>a+b.download_count,0)]:null}],
 ['files','community/profile',r=>['readme','license','contributing','code_of_conduct','pull_request_template'].map(k=>!!r.files[k])],
 ['milestone','milestones?sort=due_on&direction=asc&state=open&per_page=1',r=>r.length?[r[0].title,r[0].closed_issues,r[0].open_issues]:null]
 ]){
  try{d[k]=reduce(await read(root+'/'+part))}catch(code){d.missing.push(k);if(code===403||code===429)break}
 }
 for(const v of d.contributors||[])v[2]=await avatar(v[2]);
 for(const k of Object.keys(d.langs))if(Object.hasOwn(SITE.icons,k))d.icons[k]=SITE.icons[k];
 return d
}
