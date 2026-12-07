import React from 'react';
import {Link} from 'react-router-dom';import {motion,AnimatePresence} from 'framer-motion';import {useStore} from '../store.jsx';
export default function CompareBar(){const {compare,clear}=useStore();
  return <AnimatePresence>{compare.length>0&&<motion.div className="cbar" initial={{y:80}} animate={{y:0}} exit={{y:80}}>
    <span>{compare.length}/4 selected</span><span><button className="ghost w" onClick={clear}>Clear</button> <Link className="btn inv" to="/compare">Compare</Link></span></motion.div>}</AnimatePresence>}
