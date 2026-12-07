import React from 'react';
import {useEffect,useState,useMemo} from 'react';import {useSearchParams} from 'react-router-dom';import {fetchUnis} from '../api.js';import {useStore} from '../store.jsx';import CollegeCard from '../components/CollegeCard.jsx';
const S=['','Engineering','MBA','Medical','Law','Design','Commerce','Arts'];
export default function Colleges(){const [sp,setSp]=useSearchParams();const {user}=useStore();const [all,setAll]=useState([]);const [load,setLoad]=useState(true);const [n,setN]=useState(24);
  const q=sp.get('q')||'',stream=sp.get('stream')||'',state=sp.get('state')||'',max=+(sp.get('max')||30);
  useEffect(()=>{setLoad(true);fetchUnis('India',q).then(d=>{setAll(d);setLoad(false);setN(24)})},[q]);
  const set=(k,v)=>{const p=new URLSearchParams(sp);v?p.set(k,v):p.delete(k);setSp(p)};
  const states=useMemo(()=>[...new Set(all.map(c=>c.state))].sort(),[all]);
  const score=c=>user?(c.stream===user.stream?2:0)+(user.loc&&c.state.toLowerCase().includes(user.loc.toLowerCase())?1:0)+(user.prog&&c.courses.some(x=>x.toLowerCase().includes(user.prog.toLowerCase()))?2:0):0;
  const list=all.filter(c=>(!stream||c.stream===stream)&&(!state||c.state===state)&&c.fees<=max).sort((a,b)=>score(b)-score(a)||b.rating-a.rating);
  return <div className="layout"><aside className="card side"><h3>Filters</h3>
    <label>Stream<select value={stream} onChange={e=>set('stream',e.target.value)}>{S.map(s=><option key={s} value={s}>{s||'All'}</option>)}</select></label>
    <label>Location<select value={state} onChange={e=>set('state',e.target.value)}><option value="">All</option>{states.map(s=><option key={s}>{s}</option>)}</select></label>
    <label>Max fees: ₹{max} Lacs<input type="range" min="1" max="30" value={max} onChange={e=>set('max',e.target.value)}/></label></aside>
  <div><p className="m">{load?'Loading…':`${list.length} colleges`}</p><div className="stack">{list.slice(0,n).map((c,i)=><CollegeCard key={c.id} c={c} i={i} match={score(c)>=2}/>)}</div>
  {n<list.length&&<button className="btn" style={{margin:'20px auto',display:'block'}} onClick={()=>setN(n+24)}>Load more</button>}</div></div>}
