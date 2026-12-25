import React,{useEffect,useRef,useState} from 'react'
import {createRoot} from 'react-dom/client'
import {motion,useReducedMotion} from 'framer-motion'
import {projects} from './data/projects'
import Sculpture from './Sculpture'
import './studio.css'
const work=[
['PrepHire','AI interview platform','I built a mock interview platform where students practise technical and HR rounds, run code against test cases and review feedback on each answer.','React · Node.js · MongoDB · AI APIs','home.png','https://ai-interview-platform-pearl-five.vercel.app/',0],
['Balvirt IT Solutions','Client website','I designed and deployed a site for an IT services company. I connected the enquiry form to PHP and PHPMailer so the team can follow up by email.','JavaScript · PHP · PHPMailer','home 2.png','https://balvirt.com/',1],
['Smart Ventilation','IoT & research','I connected air quality sensors to an ESP32 to switch ventilation on when readings cross a threshold. The dashboard shows trends and Telegram delivers alerts.','ESP32 · MQ-135 · ThingSpeak','iot.jpg',null,2],
['NPTEL study portals','Learning tools','I built two study sites that organise weekly notes and practice questions for E-Business and English for Thesis Writing. Students can check their answers as they revise.','JavaScript · CSS · Netlify','E-business.png',projects[4].liveUrl,4]]
const milestones=[
['2021','Secondary school','I completed Class 10 at P.M.V. Zarekathi.'],
['2023','Higher secondary','I completed Class 12 at B.S.K. Patil Junior College in Satral.'],
['2023–27','Computer engineering','I joined the B.Tech programme at Sanjivani College of Engineering, Kopargaon. I expect to graduate in 2027.'],
['2025','From sensors to research','My work on ventilation and indoor air quality led to a research paper and a software copyright registration.'],
['2026','Backend development','I earned my SAP certification in ABAP Cloud and built interview practice tools with the MERN stack.']]
const creds=[
['SAP Certified Associate','Back-End Developer – ABAP Cloud','2026'],
['NPTEL · Gold','English for Thesis Writing','Gold'],
['NPTEL · Silver','E-Business · Top 1%','Silver'],
['IoT Smart Ventilation & Air Quality Monitoring','Journal of Computer Based Parallel Programming · MAT Journals','2025'],
['IoT Smart Ventilation System','Copyright Office, Government of India','28 Mar 2025'],
['Dynamic Lexical Analyzer','Copyright Office, Government of India','17 Oct 2025'],
['Cyber Threat Management','Cisco','2026'],['Cyber Threat Hunting','Infosys Springboard','2026'],['Full-Stack Web Development Bootcamp','Udemy','2025'],['Data Visualization with Python','Udemy','2026'],['ACES Felicitation','Event coordination','2025']]
const mail='tusharnagare2006@gmail.com',git='https://github.com/Tushar-3612'
function Journey(){
 const [step,set]=useState(0),track=useRef()
 useEffect(()=>{function scroll(){let r=track.current.getBoundingClientRect();set(Math.max(0,Math.min(4,Math.round(-4*r.top/Math.max(1,r.height-innerHeight)))))}
 scroll();window.addEventListener('scroll',scroll);return()=>window.removeEventListener('scroll',scroll)},[])
 return <section id="journey" ref={track}><div className="sticky"><small>Education & milestones</small><h2>My journey.</h2><div className="rail">{milestones.map(([year,title,body],i)=><button key={title} aria-current={i===step?'step':undefined} onClick={()=>window.scrollTo({top:track.current.offsetTop+(track.current.offsetHeight-innerHeight)*i/4,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'})}>{year}</button>)}<i style={{width:step*25+'%'}}/></div>
 <div className="chapters">{milestones.map(([year,title,body],i)=><article key={title} className={step===i?'active':''}><b>{year}</b><div><h3>{title}</h3><p>{body}</p></div></article>)}</div></div></section>}
function Project({row}){
 let [title,label,description,stack,img,url,id]=row
 let gallery=projects[id].gallery||[ {src:'/media/'+img},...(id===1?[1,2,3,4].map(i=>({src:'/projects/Balvirt/sample '+i+'.png'})):[{src:'/media/English.png'}])]
 let [current,set]=useState(0)
 return <article><div className="screen"><img src={gallery[current].src} alt={title+' '+(gallery[current].label||'preview')}/><button aria-label={'Next image for '+title} onClick={()=>set((current+1)%gallery.length)}>{current+1} / {gallery.length} →</button></div><small>{label}</small><h3>{title}</h3><p>{description}</p><div className="stack">{stack}</div>{url&&<a href={url}>Visit {id===4?'E-Business':'site'}</a>} {id===4&&<a href={projects[5].liveUrl}>English</a>}</article>}
function App(){
const reduce=useReducedMotion()
return <main>
<div className="cover" id="home"><header><a className="brand" href="#home">TN<span>.</span></a><nav><a href="#work">Work</a><a href="#journey">Journey</a><a href="#awards">Credentials</a></nav><a href="#contact">Contact</a></header>
<div className="hero"><motion.div initial={reduce?false:{opacity:0,y:18}} animate={{opacity:1,y:0}} transition={{duration:.65}}><small className="status">Open to full-stack internships</small><h1>Tushar<br/><span>Nagare.</span></h1><h3>Full-Stack Developer</h3><p>I build web apps for students and businesses, from AI interview practice to client websites.</p><div className="actions"><a className="primary" href="#work">Explore work ↓</a><a href="Tushar_Nagare.pdf" download>Portfolio PDF</a></div></motion.div><Sculpture/></div>
<div className="bio"><img src="/media/tushar.png" alt="Tushar Nagare"/><div><small>Kopargaon, Maharashtra</small><p>Computer Engineering · Sanjivani College of Engineering · Class of 2027</p></div><a href={git}>GitHub</a></div></div>
<section id="work"><small>Selected projects</small><h2>What I’ve built.</h2><div className="grid">{work.map(row=><Project key={row[0]} row={row}/>)}</div></section>
<Journey/>
<section id="awards"><small>Certifications, research & recognition</small><h2>Credentials.</h2>{creds.map(([name,desc,date])=><div className="record" key={name}><strong>{name}</strong><span>{desc}</span><em>{date}</em></div>)}<footer id="contact"><small>Get in touch</small><h3><a href={'mailto:'+mail}>{mail}</a></h3><a href={git}>github.com/Tushar-3612</a></footer></section></main>}
createRoot(document.getElementById('root')).render(<App/>)
