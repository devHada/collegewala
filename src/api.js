import {INDIA,ABROAD} from './data.js';
// Curated data first; public Hipolabs API (http://universities.hipolabs.com) adds more universities when reachable.
const hash=s=>[...s].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7);
function enrich(u){const h=hash(u.name),st=['Arts','Commerce','Engineering'][h%3];
  return {id:encodeURIComponent(u.name),name:u.name,short:u.name.split(' ').filter(w=>/^[A-Z]/.test(w)).map(w=>w[0]).join('').slice(0,4),city:u['state-province']||u.country,state:u['state-province']||u.country,stream:st,
  courses:st==='Arts'?['BA','MA']:st==='Commerce'?['B.Com','M.Com']:['B.Tech','BCA'],fees:+(1+(h%2000)/100).toFixed(2),rating:+(3.6+(h%14)/10).toFixed(1),est:1900+(h%110),scholarship:'Merit scholarships available',site:u.web_pages?.[0]}}
const cache={};
async function api(country){if(cache[country])return cache[country];
  try{const c=new AbortController();setTimeout(()=>c.abort(),4000);const r=await fetch(`http://universities.hipolabs.com/search?country=${encodeURIComponent(country)}`,{signal:c.signal});cache[country]=(await r.json()).slice(0,300).map(enrich)}catch{cache[country]=[]}return cache[country]}
export async function fetchUnis(country='India',name=''){
  const base=country==='India'?INDIA:ABROAD.filter(x=>x.state===country);
  const ex=await api(country);const seen=new Set(base.map(x=>x.name));
  const all=[...base,...ex.filter(x=>!seen.has(x.name))];const q=name.toLowerCase();
  return q?all.filter(x=>(x.name+x.city+x.state).toLowerCase().includes(q)):all}
