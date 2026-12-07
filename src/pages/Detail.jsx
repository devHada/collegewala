import {useEffect,useState} from 'react';import {useParams,Link} from 'react-router-dom';import {motion,AnimatePresence} from 'framer-motion';import {fetchUnis} from '../api.js';import {useStore} from '../store.jsx';import {useWiki,useGallery} from '../wiki.js';import {details} from '../detail.js';import Photo,{Logo} from '../components/Photo.jsx';
const TABS=['Overview','Courses & Fees','Admission','Placements','Scholarships','Gallery','FAQs'];
export default function Detail(){const {id}=useParams();const [c,setC]=useState();const [tab,setTab]=useState(TABS[0]);const {toggle}=useStore();
  useEffect(()=>{setC();window.scrollTo(0,0);fetchUnis('India',decodeURIComponent(id)).then(d=>setC(d.find(x=>x.id===id)||d[0]))},[id]);
  if(!c)return <div className="sec">Loading…</div>;return <Body c={c} tab={tab} setTab={setTab} toggle={toggle}/>}
function Body({c,tab,setTab,toggle}){const w=useWiki(c.name),g=useGallery(c.name),d=details(c);
  const Row=({k,v})=><tr><td className="m">{k}</td><td><b>{v}</b></td></tr>;
  return <><div className="banner"><Photo c={c} tall/><div className="shade"/></div>
  <div className="dh"><Logo c={c}/><div><h1>{c.name}</h1><div className="m">📍 {c.city}, {c.state} · Est. {c.est} · {c.stream}</div>
    <div className="chips"><span className="badge">★ {c.rating}/5</span>{d.nirf&&<span className="badge">NIRF 2024 {d.nirf}</span>}<span className="badge">{d.exam.split(' / ')[0]}</span></div></div>
    <div className="acts"><Link className="btn" to="/counselling">Apply Now</Link>{c.site&&<a className="ghost" href={c.site} target="_blank" rel="noreferrer">Official website ↗</a>}<button className="ghost" onClick={()=>toggle(c)}>+ Compare</button></div></div>
  <div className="tabs">{TABS.map(t=><button key={t} className={t===tab?'on':''} onClick={()=>setTab(t)}>{t}</button>)}</div>
  <div className="dg"><AnimatePresence mode="wait"><motion.div key={tab} className="stack" initial={{opacity:0,y:14}} animate={{opacity:1,y:0}} exit={{opacity:0}}>
    {tab==='Overview'&&<><div className="card"><h3>About {c.short}</h3><p>{w?.extract||'Loading description…'}</p>{w?.url&&<small className="m">Source: <a href={w.url} target="_blank" rel="noreferrer">Wikipedia</a> (CC BY-SA)</small>}</div>
      <div className="card"><h3>Highlights</h3><table><tbody><Row k="Established" v={c.est}/><Row k="Location" v={`${c.city}, ${c.state}`}/><Row k="Stream" v={c.stream}/><Row k="Rating" v={`★ ${c.rating}/5`}/><Row k="Total fees (from)" v={`₹${c.fees} Lacs`}/><Row k="Entrance exam" v={d.exam}/><Row k="Ranking" v={d.nirf?`NIRF 2024 ${d.nirf}`:'—'}/></tbody></table></div></>}
    {tab==='Courses & Fees'&&<div className="card sc"><h3>Courses & fees</h3><table><thead><tr><th>Course</th><th>Duration</th><th>Eligibility</th><th>Total fees</th></tr></thead><tbody>{d.courses.map(x=><tr key={x.n}><td><b>{x.n}</b></td><td>{x.dur}</td><td>{x.el}</td><td>₹{x.fee} Lacs</td></tr>)}</tbody></table><small className="m">*Indicative fees. Confirm on the official website.</small></div>}
    {tab==='Admission'&&<div className="card"><h3>Admission process</h3><ol className="steps">{d.steps.map(s=><li key={s}>{s}</li>)}</ol><p className="m">Eligibility: {d.elig}. Accepted exam: {d.exam}.</p></div>}
    {tab==='Placements'&&<div className="card"><h3>Placements</h3><div className="kv big"><div><b>{d.avg} LPA</b><small>Average package*</small></div><div><b>{d.high} LPA</b><small>Highest package*</small></div><div><b>{d.rate}%</b><small>Placement rate*</small></div></div><h4>Top recruiters</h4><div className="chips">{d.rec.map(r=><span className="chip" key={r}>{r}</span>)}</div><small className="m">*Indicative estimates, not official figures.</small></div>}
    {tab==='Scholarships'&&<div className="card"><h3>Scholarships</h3><p>🎓 {c.scholarship}</p><Link className="btn sm" to="/counselling">Ask a counsellor</Link></div>}
    {tab==='Gallery'&&<div className="gal">{g.length?g.map(s=><img key={s} src={s} alt="" loading="lazy" onError={e=>e.target.remove()}/>):<p className="m">No photos found.</p>}</div>}
    {tab==='FAQs'&&d.faqs.map(([q,a])=><details key={q} className="card"><summary><b>{q}</b></summary><p>{a}</p></details>)}
  </motion.div></AnimatePresence>
  <aside className="card side2"><h3>Get free counselling</h3><p className="m">Our experts help you with admission, fees and scholarships.</p><Link className="btn" to="/counselling">Talk to a counsellor</Link><a className="ghost" href={c.site} target="_blank" rel="noreferrer">Download brochure ↗</a></aside></div></>}
