import {useState} from 'react';import {Link,NavLink,useNavigate} from 'react-router-dom';import {useStore} from '../store.jsx';
export default function Header(){const [q,setQ]=useState('');const [open,setOpen]=useState(false);const nav=useNavigate();const {user,setUser,compare}=useStore();
  const go=e=>{e.preventDefault();nav('/colleges?q='+encodeURIComponent(q));setOpen(false)};
  return <header className="hd"><div className="row">
    <Link to="/" className="logo">Collegewala</Link>
    <form onSubmit={go} className="sf"><input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search colleges, cities…"/></form>
    <button className="ghost burger" onClick={()=>setOpen(!open)}>☰</button>
    <nav className={open?'open':''} onClick={()=>setOpen(false)}>
      <NavLink to="/colleges" className="apply">Explore</NavLink><NavLink to="/exams">Exams</NavLink><NavLink to="/study-abroad">Study Abroad</NavLink><NavLink to="/counselling">Counselling</NavLink><NavLink to="/counselling" className="outl">Apply Now</NavLink><NavLink to="/compare">Compare ({compare.length})</NavLink>
      {user&&<button className="ghost" onClick={()=>setUser(null)}>Logout</button>}
    </nav></div></header>}
