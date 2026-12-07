import React from 'react';
import {useEffect,useState,useRef} from 'react';import {motion,useMotionValue,useSpring,useScroll,AnimatePresence,useInView,animate} from 'framer-motion';
export function Cursor(){const x=useMotionValue(-50),y=useMotionValue(-50),sx=useSpring(x,{damping:25,stiffness:300}),sy=useSpring(y,{damping:25,stiffness:300});
  useEffect(()=>{const f=e=>{x.set(e.clientX-14);y.set(e.clientY-14)};addEventListener('mousemove',f);return()=>removeEventListener('mousemove',f)},[]);
  return <motion.div className="cur" style={{x:sx,y:sy}}/>}
export function Progress(){const {scrollYProgress}=useScroll();return <motion.div className="prog" style={{scaleX:scrollYProgress}}/>}
export function Preloader(){const [n,setN]=useState(0);const [d,setD]=useState(false);
  useEffect(()=>{const t=setInterval(()=>setN(v=>v>=100?(clearInterval(t),setTimeout(()=>setD(true),250),100):v+4),35);return()=>clearInterval(t)},[]);
  return <AnimatePresence>{!d&&<motion.div className="pre" exit={{y:'-100%'}} transition={{duration:.8,ease:[.76,0,.24,1]}}><img className="pre-brand" src="/collegewalle-logo-white.svg" alt="CollegeWalle"/><span>{n}%</span></motion.div>}</AnimatePresence>}
export function Count({to,suffix=''}){const r=useRef(),v=useInView(r,{once:true}),[n,setN]=useState(0);
  useEffect(()=>{if(v)animate(0,to,{duration:1.6,onUpdate:x=>setN(Math.round(x))})},[v]);return <span ref={r}>{n.toLocaleString()}{suffix}</span>}
