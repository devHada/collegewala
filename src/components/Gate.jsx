import React from 'react';
import {useState} from 'react';import {motion,AnimatePresence} from 'framer-motion';import {useStore} from '../store.jsx';
const STREAMS=['Engineering','MBA','Medical','Law','Design','Commerce','Arts'];
export default function Gate(){const {user,setUser,gate,setGate}=useStore();const [step,setStep]=useState(1);const [f,setF]=useState({mobile:'',stream:'Engineering',prog:'',mode:'Full-time',loc:'',tc:false,otp:''});
  const set=k=>e=>setF({...f,[k]:e.target.type==='checkbox'?e.target.checked:e.target.value});
  const finish=()=>{setUser({stream:f.stream,prog:f.prog,mode:f.mode,loc:f.loc});setGate(false)};
  if(user||!gate)return null;
  return <div className="ov"><motion.div className="box" initial={{scale:.92,opacity:0}} animate={{scale:1,opacity:1}}><button className="ghost x" onClick={()=>setGate(false)}>✕</button>
    <AnimatePresence mode="wait"><motion.div key={step} initial={{x:30,opacity:0}} animate={{x:0,opacity:1}} exit={{x:-30,opacity:0}} className="stack">
    {step===1&&<><h2>Welcome 👋</h2><p className="m">Login is required to explore colleges.</p>
      <input placeholder="Mobile number" maxLength={10} value={f.mobile} onChange={set('mobile')}/>
      <button className="btn" onClick={()=>/^\d{10}$/.test(f.mobile)?setStep(2):alert('Enter 10-digit number')}>Continue with mobile</button>
      <button className="ghost" onClick={()=>{setF({...f,google:1});setStep(2)}}>Continue with Google</button></>}
    {step===2&&<><h2>What are you looking for?</h2>
      <select value={f.stream} onChange={set('stream')}>{STREAMS.map(s=><option key={s}>{s}</option>)}</select>
      <input placeholder="Programme (e.g. B.Tech, MBA)" value={f.prog} onChange={set('prog')}/>
      <select value={f.mode} onChange={set('mode')}>{['Full-time','Part-time','Online','Distance'].map(s=><option key={s}>{s}</option>)}</select>
      <input placeholder="Preferred state / city" value={f.loc} onChange={set('loc')}/>
      <label className="m"><input type="checkbox" checked={f.tc} onChange={set('tc')}/> I accept the Terms & Conditions</label>
      <button className="btn" onClick={()=>!f.tc?alert('Accept T&C'):f.google?finish():setStep(3)}>Submit</button></>}
    {step===3&&<><h2>Verify OTP</h2><p className="m">Sent to {f.mobile}. Demo OTP: 1234</p>
      <input placeholder="Enter OTP" maxLength={4} value={f.otp} onChange={set('otp')}/>
      <button className="btn" onClick={()=>f.otp==='1234'?finish():alert('Wrong OTP')}>Verify & open account</button></>}
    </motion.div></AnimatePresence></motion.div></div>}
