import React from 'react';
import {useState} from 'react';import {Link,NavLink,useNavigate} from 'react-router-dom';import {useStore} from '../store.jsx';
export default function Header(){const [q,setQ]=useState('');const [open,setOpen]=useState(false);const nav=useNavigate();const {user,setUser,compare}=useStore();
  const go=e=>{e.preventDefault();nav('/colleges?q='+encodeURIComponent(q));setOpen(false)};
  return <header className="hd"><div className="row">
    <Link to="/" className="logo" aria-label="CollegeWalle home"><img src="/collegewalle-logo.svg" alt="CollegeWalle logo"/></Link>
    <form onSubmit={go} className="sf"><input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search colleges, cities, or courses..."/></form>
    <button className="ghost burger" aria-label={open?"Close menu":"Open menu"} aria-expanded={open} onClick={()=>setOpen(!open)}>&#9776;</button>
    <nav className={open?'open':''} onClick={()=>setOpen(false)}>
      <NavLink to="/colleges" className="apply">Explore</NavLink><NavLink to="/exams">Exams</NavLink><NavLink to="/gallery">Gallery</NavLink><NavLink to="/study-abroad">Study Abroad</NavLink><NavLink to="/ask-ai">Ask AI</NavLink><NavLink to="/compare">Compare ({compare.length})</NavLink>
      <NavLink to="/university">For universities</NavLink>{user?.role==='admin'?<NavLink to="/admin">Admin panel</NavLink>:<NavLink to="/login" className="outl">{user?'My account':'Login'}</NavLink>}{user&&<button className="ghost" onClick={()=>{if(user.role==='admin')fetch('/api/admin/logout',{method:'POST'});setUser(null)}}>Logout</button>}
    </nav></div></header>}
