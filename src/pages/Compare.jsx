import React from 'react';
import {Link} from 'react-router-dom';
import {useStore} from '../store.jsx';
import {INDIA} from '../data.js';
import Photo from '../components/Photo.jsx';

const rows=[
  {label:'Location',value:c=>`${c.city||'—'}${c.state&&c.state!==c.city?`, ${c.state}`:''}`},
  {label:'Study area',value:c=>c.stream||'—'},
  {label:'Student rating',value:c=>c.rating?`★ ${c.rating}/5`:'Not listed',best:(c,all)=>c.rating&&c.rating===Math.max(...all.map(x=>+x.rating||0))},
  {label:'Listed fees',value:c=>c.fees?`₹${c.fees} lakh`:'Contact university',best:(c,all)=>c.fees&&c.fees===Math.min(...all.filter(x=>x.fees>0).map(x=>x.fees))},
  {label:'Popular courses',value:c=>(c.courses||[]).slice(0,4).join(', ')||'Check official site'},
  {label:'Scholarships',value:c=>c.scholarship||'Check with the university'}
];
export default function Compare(){
  const {compare,toggle,clear}=useStore();
  const suggestions=INDIA.filter(c=>!compare.some(x=>x.id===c.id)).slice(0,3);
  if(!compare.length)return <main className="compare-page"><div className="compare-empty"><span className="eyebrow">MAKE A CLEARER CHOICE</span><div className="compare-empty-icon">⇄</div><h1>Your comparison starts here.</h1><p>Add up to four colleges to compare location, fees, courses and student ratings side by side.</p><Link to="/colleges" className="btn">Explore colleges <span>→</span></Link></div><section className="compare-suggestions"><div><span className="eyebrow">A FEW PLACES TO START</span><h2>Popular colleges</h2></div><div className="compare-suggestion-grid">{suggestions.map(c=><article key={c.id}><Link to={`/college/${c.id}`} className="compare-suggestion-photo"><Photo c={c} tall/></Link><div><b>{c.name}</b><small>{c.city} · {c.stream}</small><button onClick={()=>toggle(c)}>+ Add to compare</button></div></article>)}</div></section></main>;
  const selected=compare.slice(0,4);
  return <main className="compare-page"><header className="compare-heading"><div><span className="eyebrow">YOUR SHORTLIST, SIDE BY SIDE</span><h1>Compare colleges.</h1><p>Look at the details that matter before choosing your next step.</p></div><div className="compare-heading-actions"><span>{selected.length} of 4 selected</span><Link className="ghost" to="/colleges">+ Add college</Link><button className="ghost" onClick={clear}>Clear all</button></div></header>
    <div className="compare-table-wrap"><table className="compare-table"><thead><tr><th className="compare-label-cell"><span>OVERVIEW</span><b>College details</b></th>{selected.map(c=><th key={c.id}><article className="compare-college"><Link to={`/college/${c.id}`} className="compare-photo"><Photo c={c} tall/></Link><div className="compare-card-content"><span className="eyebrow">{c.stream||'COLLEGE'}</span><h2><Link to={`/college/${c.id}`}>{c.name}</Link></h2><p>{c.city}{c.state&&c.state!==c.city?`, ${c.state}`:''}</p><div><Link className="compare-profile" to={`/college/${c.id}`}>View profile ↗</Link><button className="compare-remove" onClick={()=>toggle(c)}>Remove</button></div></div></article></th>)}</tr></thead><tbody>{rows.map(row=><tr key={row.label}><th scope="row">{row.label}</th>{selected.map(c=><td key={c.id} className={row.best?.(c,selected)?'compare-best':''}>{row.best?.(c,selected)&&<span className="best-tag">Best value</span>}{row.value(c)}</td>)}</tr>)}</tbody></table></div>
    <p className="compare-note">Ratings and listed fees are indicative. Confirm current fees, eligibility and scholarship details with the official institution.</p>
  </main>
}
