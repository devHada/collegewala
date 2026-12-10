import React from 'react';
import {Canvas,useFrame} from '@react-three/fiber';import {useRef} from 'react';
const wall={color:'#f0e9d8',roughness:.85},roof={color:'#102446',roughness:.72},glass={color:'#768296',metalness:.25,roughness:.28},trim={color:'#f18627',metalness:.18,roughness:.55};
function Window({position}){return <mesh position={position}><boxGeometry args={[.22,.36,.035]}/><meshStandardMaterial {...glass}/></mesh>}
function Campus(){const g=useRef();useFrame(({pointer,clock})=>{g.current.rotation.y=Math.sin(clock.elapsedTime*.24)*.11+pointer.x*.08;g.current.rotation.x=-.04-pointer.y*.035});const windows=[];for(let x=-1.35;x<=1.36;x+=.45)for(let y=.12;y<=1.06;y+=.46)if(Math.abs(x)>.18)windows.push(<Window key={`${x}-${y}`} position={[x,y,.49]}/>);
 return <group ref={g} rotation={[0,-.24,0]}>
  <mesh position={[0,-.36,0]} receiveShadow><boxGeometry args={[3.45,.16,1.55]}/><meshStandardMaterial color="#bfc6d1"/></mesh>
  <mesh position={[0,.13,0]} castShadow receiveShadow><boxGeometry args={[3.05,1.35,1.2]}/><meshStandardMaterial {...wall}/></mesh>
  <mesh position={[0,.95,0]} castShadow><boxGeometry args={[3.3,.16,1.37]}/><meshStandardMaterial {...trim}/></mesh>
  {windows.map(w=><group key={w.key} position={[w.props.position[0],w.props.position[1],.63]}><Window position={[0,0,0]}/></group>)}
  <mesh position={[0,.13,.62]}><boxGeometry args={[.45,.9,.06]}/><meshStandardMaterial color="#c5a078"/></mesh>
  <mesh position={[0,.85,.69]}><boxGeometry args={[.17,.17,.06]}/><meshStandardMaterial {...glass}/></mesh>
  <mesh position={[-.68,1.43,0]} rotation={[0,0,-.37]} castShadow><boxGeometry args={[1.72,.16,1.42]}/><meshStandardMaterial {...roof}/></mesh><mesh position={[.68,1.43,0]} rotation={[0,0,.37]} castShadow><boxGeometry args={[1.72,.16,1.42]}/><meshStandardMaterial {...roof}/></mesh>
  <mesh position={[0,1.72,0]} castShadow><boxGeometry args={[.65,.15,1.45]}/><meshStandardMaterial {...trim}/></mesh>
  <mesh position={[0,1.97,0]} castShadow><cylinderGeometry args={[.12,.14,.34,16]}/><meshStandardMaterial {...roof}/></mesh>
  <mesh position={[0,2.18,0]} castShadow><sphereGeometry args={[.105,20,20]}/><meshStandardMaterial {...trim}/></mesh>
  {[-2.05,2.05].map((x,i)=><group key={x} position={[x,-.12,-.08]}><mesh castShadow><cylinderGeometry args={[.12,.21,.8,12]}/><meshStandardMaterial color={i?'#7d8798':'#8b97ad'}/></mesh><mesh position={[0,.56,0]} castShadow><icosahedronGeometry args={[.48,1]}/><meshStandardMaterial color={i?'#21498f':'#596476'} roughness={1}/></mesh></group>)}
  <mesh position={[0,-.24,.2]}><boxGeometry args={[1.06,.055,.46]}/><meshStandardMaterial color="#768091"/></mesh>
 </group>}
export default function Hero3D(){return <Canvas dpr={[1,1.4]} camera={{position:[4,3.1,6],fov:35}} gl={{alpha:true,antialias:true}} shadows><ambientLight intensity={1.6}/><hemisphereLight args={['#fff4da','#525a68',1.35]}/><directionalLight position={[4,6,5]} intensity={2.7} castShadow/><pointLight position={[-4,1,3]} color="#f18627" intensity={13}/><Campus/></Canvas>}
