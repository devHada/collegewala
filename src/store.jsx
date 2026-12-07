import React,{createContext,useContext,useState,useEffect} from 'react';
const Ctx=createContext();export const useStore=()=>useContext(Ctx);
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}};
export function StoreProvider({children}){
  const [user,setUser]=useState(()=>load('user',null));
  const [gate,setGate]=useState(false);const [compare,setCompare]=useState([]);
  useEffect(()=>{try{localStorage.setItem('user',JSON.stringify(user))}catch{}},[user]);
  const toggle=c=>setCompare(p=>p.find(x=>x.id===c.id)?p.filter(x=>x.id!==c.id):p.length>=4?(alert('Max 4 colleges'),p):[...p,c]);
  return <Ctx.Provider value={{user,setUser,gate,setGate,compare,toggle,clear:()=>setCompare([])}}>{children}</Ctx.Provider>;
}
