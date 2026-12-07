import React, { useLayoutEffect } from 'react';
import {Routes,Route,useLocation} from 'react-router-dom';import {AnimatePresence,motion} from 'framer-motion';
import Header from './components/Header.jsx';import Footer from './components/Footer.jsx';import Gate from './components/Gate.jsx';import CompareBar from './components/CompareBar.jsx';
import {Cursor,Progress,Preloader} from './components/Fx.jsx';import Home from './pages/Home.jsx';import Colleges from './pages/Colleges.jsx';import Detail from './pages/Detail.jsx';import Compare from './pages/Compare.jsx';import Exams from './pages/Exams.jsx';import Abroad from './pages/Abroad.jsx';import Counselling from './pages/Counselling.jsx';import Gallery from './pages/Gallery.jsx';import Portals from './pages/Portals.jsx';
export default function App(){const l=useLocation();useLayoutEffect(()=>{window.scrollTo({top:0,left:0,behavior:'instant'})},[l.pathname,l.search]);return <>
  <Preloader/><Cursor/><Progress/><Gate/><Header/>
  <AnimatePresence mode="wait"><motion.div key={l.pathname} initial={{opacity:0,y:14}} animate={{opacity:1,y:0}} exit={{opacity:0}} transition={{duration:.25}}>
    <Routes location={l}><Route path="/" element={<Home/>}/><Route path="/colleges" element={<Colleges/>}/><Route path="/college/:id" element={<Detail/>}/>
    <Route path="/compare" element={<Compare/>}/><Route path="/exams" element={<Exams/>}/><Route path="/study-abroad" element={<Abroad/>}/><Route path="/counselling" element={<Counselling/>}/><Route path="/gallery" element={<Gallery/>}/><Route path="/ask-ai" element={<Portals mode="ai"/>}/><Route path="/login" element={<Portals mode="login"/>}/><Route path="/admin" element={<Portals mode="admin"/>}/><Route path="/university" element={<Portals mode="university"/>}/></Routes>
  </motion.div></AnimatePresence><Footer/><CompareBar/></>}
