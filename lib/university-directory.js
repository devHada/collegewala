const COUNTRIES={
  India:['india'],
  'United States':['united states','united states of america','usa'],
  'United Kingdom':['united kingdom','uk','great britain'],
  Canada:['canada'],
  Australia:['australia'],
  Germany:['germany']
};
const HIPO_API='http://universities.hipolabs.com/search';
const HIPO_DATA='https://raw.githubusercontent.com/Hipo/university-domains-list/master/world_universities_and_domains.json';
const cache=new Map(),pending=new Map();
let worldRows,worldExpires=0,worldPending;

export const isSupportedUniversityCountry=country=>Object.hasOwn(COUNTRIES,country);
const cleanRows=value=>{
  if(!Array.isArray(value))throw new Error('University source returned an invalid response.');
  return value.filter(item=>item&&typeof item.name==='string'&&item.name.trim());
};
async function readRows(url,timeout=3500){
  const response=await fetch(url,{headers:{accept:'application/json'},signal:AbortSignal.timeout(timeout)});
  if(!response.ok)throw new Error(`University source returned HTTP ${response.status}.`);
  const raw=await response.text();
  let parsed;
  try{parsed=JSON.parse(raw)}catch{throw new Error('University source returned invalid JSON.')}
  return cleanRows(parsed);
}
async function readWorldRows(){
  if(worldRows&&worldExpires>Date.now())return worldRows;
  if(worldPending)return worldPending;
  worldPending=readRows(HIPO_DATA,5000).then(rows=>{
    worldRows=rows;worldExpires=Date.now()+6*60*60*1000;return rows;
  }).finally(()=>{worldPending=null});
  return worldPending;
}
function canonicalRows(rows,country){
  return rows.map(item=>({
    ...item,
    country:item.country||country,
    'state-province':item['state-province']||null,
    web_pages:Array.isArray(item.web_pages)?item.web_pages:item.web_page?[item.web_page]:[],
    domains:Array.isArray(item.domains)?item.domains:item.domain?[item.domain]:[]
  }));
}
function matchesCountry(item,country){
  const accepted=COUNTRIES[country].map(x=>x.toLowerCase());
  return accepted.includes(String(item.country||'').trim().toLowerCase());
}
async function loadCountry(country){
  let dataError;
  try{
    const rows=await readWorldRows();
    const filtered=rows.filter(item=>matchesCountry(item,country));
    if(filtered.length)return canonicalRows(filtered,country);
    throw new Error(`The university list has no entries for ${country}.`);
  }catch(error){dataError=error}
  try{
    const url=`${HIPO_API}?country=${encodeURIComponent(country)}`;
    const rows=(await readRows(url)).filter(item=>matchesCountry(item,country));
    if(rows.length)return canonicalRows(rows,country);
    throw new Error(`The university API has no entries for ${country}.`);
  }catch(error){
    throw new Error(`Could not load the university list for ${country}. ${dataError?.message||error.message||''}`.trim());
  }
}
export async function getUniversityDirectory(country){
  if(!isSupportedUniversityCountry(country))throw new Error('Unsupported country.');
  const cached=cache.get(country);
  if(cached&&cached.expires>Date.now())return cached.rows;
  if(pending.has(country))return pending.get(country);
  const request=loadCountry(country).then(rows=>{
    cache.set(country,{rows,expires:Date.now()+6*60*60*1000});
    return rows;
  }).finally(()=>pending.delete(country));
  pending.set(country,request);
  return request;
}
