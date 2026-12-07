import React from 'react';
import {useState} from 'react';import {useStore} from '../store.jsx';
export default function Counselling(){const [ok,setOk]=useState(false);const {user,setGate}=useStore();
  if(!user)return <div className="sec" style={{maxWidth:520}}><h2>Free counselling</h2><div className="card"><p>Login is needed only for counselling, the rest of the site is open for everyone.</p><button className="btn" onClick={()=>setGate(true)}>Login to continue</button></div></div>;
  return <div className="sec" style={{maxWidth:520}}><h2>Free counselling</h2>{ok?<div className="card">Thanks! Our counsellor will contact you soon.</div>:
  <form className="stack" onSubmit={e=>{e.preventDefault();setOk(true)}}><input required placeholder="Your name"/><input required placeholder="Mobile number" pattern="\d{10}"/><textarea placeholder="What do you need help with?" rows={4}/><button className="btn">Request a call</button></form>}</div>}
