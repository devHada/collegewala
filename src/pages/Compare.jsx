import React from 'react';
import {Link} from 'react-router-dom';import {useStore} from '../store.jsx';
const R=[['State',c=>c.state],['Stream',c=>c.stream],['Rating',c=>'★ '+c.rating],['Fees',c=>'₹'+c.fees+' Lacs'],['Courses',c=>c.courses.join(', ')],['Scholarship',c=>c.scholarship]];
export default function Compare(){const {compare,toggle,user}=useStore();
  if(!compare.length)return <div className="sec"><h2>Compare colleges</h2><p>Select up to 4 colleges first. <Link to="/colleges">Browse colleges</Link></p></div>;
  const sorted=[...compare].sort((a,b)=>(b.stream===user?.stream)-(a.stream===user?.stream));
  return <div className="sec"><h2>Compare colleges</h2><div className="sc"><table><thead><tr><th/>{sorted.map(c=><th key={c.id}>{c.name}<br/><button className="ghost" onClick={()=>toggle(c)}>Remove</button></th>)}</tr></thead>
  <tbody>{R.map(([k,f])=><tr key={k}><td><b>{k}</b></td>{sorted.map(c=><td key={c.id}>{f(c)}</td>)}</tr>)}</tbody></table></div></div>}
