import {motion} from 'framer-motion';
const E=[['JEE Main','Engineering'],['JEE Advanced','Engineering'],['GATE','M.Tech'],['CAT','MBA'],['NEET','Medical'],['CLAT','Law'],['CUET','UG'],['BITSAT','Engineering'],['NIFT','Design'],['VITEEE','Engineering']];
export default function Exams(){return <div className="sec"><h2>Entrance exams</h2><div className="grid g3">{E.map(([n,s],i)=>
  <motion.div key={n} className="card" initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:(i%3)*.08}}><h3>{n}</h3><p className="m">{s} · dates, syllabus, counselling</p></motion.div>)}</div></div>}
