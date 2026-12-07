import {Canvas,useFrame} from '@react-three/fiber';import {useRef} from 'react';
const dark={color:'#1a1215',metalness:.5,roughness:.3},gold={color:'#F5B800',metalness:.9,roughness:.2};
function Cap(){const g=useRef();useFrame(({pointer,clock:{elapsedTime:t}})=>{g.current.rotation.y=t*.5+pointer.x*.5;g.current.rotation.x=.35-pointer.y*.2;g.current.position.y=Math.sin(t*1.2)*.12});
  return <group ref={g}><mesh position={[0,.5,0]} rotation={[0,Math.PI/4,0]}><boxGeometry args={[2.8,.14,2.8]}/><meshStandardMaterial {...dark}/></mesh>
  <mesh position={[0,.05,0]}><cylinderGeometry args={[.85,1,.8,40]}/><meshStandardMaterial {...dark}/></mesh><mesh position={[0,.58,0]}><sphereGeometry args={[.1,16,16]}/><meshStandardMaterial {...gold}/></mesh>
  <mesh position={[1.3,.2,1.3]}><cylinderGeometry args={[.025,.025,.75]}/><meshStandardMaterial {...gold}/></mesh><mesh position={[1.3,-.25,1.3]}><sphereGeometry args={[.12,16,16]}/><meshStandardMaterial {...gold}/></mesh></group>}
export default function Hero3D(){return <Canvas dpr={[1,2]} camera={{position:[0,0,6.5],fov:38}}><ambientLight intensity={.8}/><directionalLight position={[4,5,5]} intensity={2.4}/><pointLight position={[-4,-2,3]} color="#F5B800" intensity={25}/><Cap/></Canvas>}
