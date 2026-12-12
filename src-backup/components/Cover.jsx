import React from 'react';
const P=[['#183566','#C2410C'],['#1e3a5f','#183566'],['#11264b','#d86c0e'],['#142b53','#183566'],['#312e81','#224b92'],['#7c2d12','#11264b']];
export default function Cover({c,tall}){const h=[...c.name].reduce((a,x)=>a+x.charCodeAt(0),0),[a,b]=P[h%P.length];
  return <div className={'cover'+(tall?' tall':'')} style={{background:`linear-gradient(135deg,${a},${b})`}}>
    <svg viewBox="0 0 400 160" preserveAspectRatio="xMidYMax slice"><g fill="#fff" opacity=".13"><path d="M200 20l90 40H110z"/><rect x="120" y="64" width="160" height="10"/>{[0,1,2,3,4,5].map(i=><rect key={i} x={128+i*26} y="78" width="12" height="62"/>)}<rect x="100" y="140" width="200" height="20"/><rect x="0" y="120" width="80" height="40"/><rect x="320" y="110" width="80" height="50"/></g></svg>
    <b className="mono">{c.short}</b><span className="est">Est. {c.est}</span></div>}
