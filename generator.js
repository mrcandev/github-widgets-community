'use strict';
const fs=require('node:fs'),path=require('node:path');
const {keys,card,parse,projectKey}=require('./cards.js'),{source}=require('./github.js');
async function generate(user,repo,folder,existing){
 const data=existing||await source({workflowToken:process.env.GITHUB_ACTIONS==='true'?process.env.WIDGETS_WORKFLOW_TOKEN||'':''}).load(user,repo);
 if(!data.days&&!repo)throw Error('Contribution calendar unavailable');
 const labels=parse(fs.readFileSync(path.join(__dirname,'labels.txt'),'utf8'));
 const put=(file,body)=>fs.writeFileSync(path.join(folder,file),body);
 fs.mkdirSync(folder,{recursive:true});
 for(const locale in labels)for(const theme of ['light','dark'])for(const key of [...keys,'streak-small']){
  if(['seats','funding','checklist','sponsors'].includes(key)||!repo&&projectKey(key))continue;
  const svg=card(data,key,{theme,locale,motion:true,avatars:true,palette:'Orbit',goals:{stars:[0,100]}},labels);
  put(key+'-'+locale+'-'+theme+'.svg',svg)
 }
 put('index.html','<!doctype html><meta charset="utf-8"><title>GitHub widgets</title><h1>GitHub widgets</h1><img width="100%" alt="Streak" src="streak-en-dark.svg"><img width="480" alt="Profile" src="profile-en-light.svg">');
 put('icons-license.txt',fs.readFileSync(path.join(__dirname,'licenses/devicon.txt')))
}
if(require.main===module)generate(process.argv[2],process.argv[3]||'',process.argv[4]||'generated').catch(e=>{console.error('Generation failed',e.status||e.message);process.exitCode=1});
module.exports=generate;
