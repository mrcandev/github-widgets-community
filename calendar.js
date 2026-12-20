'use strict';
const DAY=86400000;
function parseCalendar(html){
 const rows=new Map(),days=new Map();
 for(const m of html.matchAll(/<td\b[^>]*>/g)){
  const id=m[0].match(/\bid="([^"]+)"/)?.[1], date=m[0].match(/data-date="(\d{4}-\d{2}-\d{2})"/)?.[1];
  if(id&&date)rows.set(id,Date.parse(date))
 }
 for(const m of html.matchAll(/<tool-tip\b[^>]*\bfor="([^"]+)"[^>]*>\s*(No|[0-9,]+) contributions? on /g)){
  if(rows.has(m[1]))days.set(rows.get(m[1]),m[2]==='No'?0:Number(m[2].replaceAll(',','')))
 }
 return days
}
async function year(user,y){
 const r=await fetch('https://github.com/users/'+user+'/contributions?from='+y+'-01-01&to='+y+'-12-31',{headers:{'Accept-Language':'en-US','User-Agent':'mrcan-widgets'},redirect:'error',signal:AbortSignal.timeout(12500)});
 if(!r.ok)throw Error('Calendar unavailable');
 return parseCalendar(await r.text())
}
async function readCalendar(user,now=Date.now(),read=year){
 const today=Math.floor(now/DAY)*DAY,cache=new Map;
 async function get(day){
  let y=new Date(day).getUTCFullYear();
  if(y<2008)return 0;
  if(!cache.has(y))cache.set(y,await read(user,y));
  const v=cache.get(y).get(day);
  if(!Number.isSafeInteger(v)||v<0)throw Error('Incomplete calendar');
  return v
 }
 const end=await get(today)?today:today-DAY,days=[];
 for(let i=364;i>=0;i--)days.push(await get(end-i*DAY));
 let run=0;while(await get(end-run*DAY))run++;
 return {date:new Date(end).toISOString().slice(0,10),days,run}
}
module.exports={readCalendar,parseCalendar};
