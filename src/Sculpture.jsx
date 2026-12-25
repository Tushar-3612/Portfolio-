import React,{useEffect,useRef,useState} from 'react'
import * as T from 'three'
export default function Sculpture(){
const el=useRef(),play=useRef(!matchMedia('(prefers-reduced-motion:reduce)').matches),[moving,set]=useState(play.current)
useEffect(()=>{
let r;try{r=new T.WebGLRenderer({canvas:el.current,alpha:true,antialias:true,preserveDrawingBuffer:true})}catch{el.current.hidden=true;return}
let scene=new T.Scene(),cam=new T.PerspectiveCamera(36,1,.1,100);cam.position.z=10
let knot=new T.Group();scene.add(knot)
let point=t=>new T.Vector3(Math.sin(t)+2*Math.sin(2*t),Math.cos(t)-2*Math.cos(2*t),-Math.sin(3*t)).multiplyScalar(.8)
let g=new T.TorusGeometry(.56,.049,10,72),mat=new T.MeshStandardMaterial({color:0x3976ff,roughness:.29,metalness:.48}),mesh=new T.InstancedMesh(g,mat,320)
let dummy=new T.Object3D()
for(let i=0;i<320;i++){let t=i*Math.PI/160;dummy.position.copy(point(t));dummy.lookAt(point(t+.001));dummy.updateMatrix();mesh.setMatrixAt(i,dummy.matrix)}
knot.add(mesh);knot.rotation.set(-.35,.3,.25);knot.position.y=.15
scene.add(new T.HemisphereLight(0x98baff,0x162a82,1.7))
for(let [x,y,z,c,p] of [[4,5,2,0xffffff,4],[-3,1,2,0x789aff,3],[0,-4,-2,0x88ffff,6]]){let l=new T.DirectionalLight(c,p);l.position.set(x,y,z);scene.add(l)}
let canvas=el.current,drag=false,prev,visible=true
function render(){r.render(scene,cam)}
function resize(){r.setPixelRatio(Math.min(2,devicePixelRatio));r.setSize(canvas.clientWidth,canvas.clientWidth,false);render()}
let obs=new ResizeObserver(resize);obs.observe(canvas);resize()
let io=new IntersectionObserver(e=>visible=e[0].isIntersecting);io.observe(canvas)
canvas.onpointerdown=e=>{drag=true;prev=e;canvas.setPointerCapture(e.pointerId)}
canvas.onpointermove=e=>{if(drag){knot.rotation.y+=(e.clientX-prev.clientX)*.01;knot.rotation.x+=(e.clientY-prev.clientY)*.01;prev=e;render()}}
canvas.onlostpointercapture=()=>drag=false
let last=0;r.setAnimationLoop(t=>{if(play.current&&!drag&&visible&&t-last>30){knot.rotation.y+=Math.min(45,t-last)*.00022;last=t;render()}})
return()=>{r.setAnimationLoop(null);obs.disconnect();io.disconnect();g.dispose();mat.dispose();r.dispose()}
},[])
return <div className="art"><canvas ref={el} aria-label="Drag to rotate a three-dimensional trefoil knot"/><button onClick={()=>{play.current=!play.current;set(play.current)}}>{moving?'Ⅱ Pause':'▷ Play'}</button></div>}
