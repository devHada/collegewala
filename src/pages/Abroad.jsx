import {useEffect,useState} from 'react';import {fetchUnis} from '../api.js';import CollegeCard from '../components/CollegeCard.jsx';
const C=[['United States','34.2K'],['United Kingdom','22.8K'],['Canada','25.2K'],['Australia','28K'],['Germany','6K']];
export default function Abroad(){const [c,setC]=useState(C[0][0]);const [l,setL]=useState([]);useEffect(()=>{fetchUnis(c).then(d=>setL(d.slice(0,18)))},[c]);
  return <div className="sec"><h2>Study abroad</h2><div className="chips">{C.map(([n,f])=><button key={n} className={n===c?'btn':'ghost'} onClick={()=>setC(n)}>{n} · ~${f}/yr</button>)}</div>
  <div className="grid g3">{l.map((x,i)=><CollegeCard key={x.id} c={x} i={i}/>)}</div></div>}
