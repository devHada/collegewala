import React,{useEffect,useState} from 'react';
import {Link,NavLink,useNavigate} from 'react-router-dom';
import {useStore} from '../store.jsx';
import {INDIA} from '../data.js';

export default function Header(){
  const [q,setQ]=useState(''),[open,setOpen]=useState(false),[searchOpen,setSearchOpen]=useState(false);
  const nav=useNavigate(),{user,setUser,compare}=useStore();
  useEffect(()=>{document.body.classList.toggle('menu-open',open);return()=>document.body.classList.remove('menu-open')},[open]);
  const go=e=>{e.preventDefault();nav('/colleges?q='+encodeURIComponent(q));setOpen(false)};
  const matches=q.trim().length>1?INDIA.filter(c=>`${c.name} ${c.city} ${c.state} ${c.stream} ${(c.courses||[]).join(' ')}`.toLowerCase().includes(q.trim().toLowerCase())).slice(0,6):[];
  const close=()=>setOpen(false);
  const logout=()=>{if(user?.role==='admin')fetch('/api/admin/logout',{method:'POST'});setUser(null);close();nav('/')};
  return <header className="hd"><div className="row nav-row">
    <Link to="/" className="logo" aria-label="CollegeWalle home" onClick={close}><img src="/collegewalle-logo.svg" alt="CollegeWalle"/></Link>
    <div className="nav-search-wrap"><form onSubmit={go} className="sf nav-search"><span aria-hidden="true">⌕</span><input value={q} onFocus={()=>setSearchOpen(true)} onChange={e=>{setQ(e.target.value);setSearchOpen(true)}} onKeyDown={e=>{if(e.key==='Escape')setSearchOpen(false)}} placeholder="Search colleges, cities, courses" aria-label="Search colleges"/><kbd>↵</kbd></form>{searchOpen&&q.trim().length>1&&<><button className="search-dismiss" aria-label="Close search suggestions" onClick={()=>setSearchOpen(false)}/><div className="nav-results">{matches.length?matches.map(c=><Link to={`/college/${c.id}`} key={c.id} onClick={()=>{setQ('');setSearchOpen(false)}}><span className="nav-result-icon">{c.short?.slice(0,2)||'CW'}</span><span><b>{c.name}</b><small>{c.city}, {c.state} · {c.stream}</small></span><i>↗</i></Link>):<p>No quick matches. <button onClick={go}>Search all colleges</button></p>}<Link className="nav-results-all" to={`/colleges?q=${encodeURIComponent(q)}`} onClick={()=>setSearchOpen(false)}>See all results for “{q}” <span>→</span></Link></div></>}</div>
    <button className={`nav-toggle ${open?'is-open':''}`} aria-label={open?'Close navigation':'Open navigation'} aria-expanded={open} onClick={()=>setOpen(!open)}><span/><span/></button>
    <div className={`nav-panel ${open?'open':''}`}>
      <nav className="main-nav" aria-label="Main navigation">
        <NavLink to="/colleges" onClick={close}>Colleges</NavLink><NavLink to="/exams" onClick={close}>Exams</NavLink><NavLink to="/study-abroad" onClick={close}>Study abroad</NavLink><NavLink to="/gallery" onClick={close}>Gallery</NavLink><NavLink to="/ask-ai" onClick={close}>Ask AI <span className="nav-spark">✳</span></NavLink><NavLink to="/university" onClick={close}>Universities</NavLink>
      </nav>
      <div className="nav-account"><NavLink to="/compare" className="nav-compare" onClick={close}>Compare <span>{compare.length}</span></NavLink>
        {user?.role==='admin'?<NavLink className="nav-login" to="/admin" onClick={close}>Admin panel</NavLink>:<NavLink className="nav-login" to="/login" onClick={close}>{user?'My account':'Log in'} <span aria-hidden="true">↗</span></NavLink>}
        {user&&<button className="nav-logout" onClick={logout}>Log out</button>}
      </div>
      <div className="nav-mobile-search"><form onSubmit={go}><input value={q} onFocus={()=>setSearchOpen(true)} onChange={e=>{setQ(e.target.value);setSearchOpen(true)}} placeholder="Search colleges and courses"/><button aria-label="Search">↗</button></form>{searchOpen&&q.trim().length>1&&<div className="nav-results mobile-results">{matches.slice(0,4).map(c=><Link to={`/college/${c.id}`} key={c.id} onClick={()=>{setQ('');setSearchOpen(false)}}><span className="nav-result-icon">{c.short?.slice(0,2)||'CW'}</span><span><b>{c.name}</b><small>{c.city}, {c.state}</small></span></Link>)}<Link className="nav-results-all" to={`/colleges?q=${encodeURIComponent(q)}`} onClick={close}>See all results →</Link></div>}<NavLink to="/university" onClick={close}>University portal ↗</NavLink></div>
    </div>
  </div></header>
}
