'use client';
import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, BrainCircuit, Github, Linkedin, Mail, Network, Workflow, Cpu, Database, FileText } from 'lucide-react';

const projects = [
  { n:'01', title:'DataMind AI', type:'AI / DATA SCIENCE PLATFORM', desc:'A local-first data science workspace focused on dataset profiling, signal discovery, leakage detection and machine-learning workflows.', tags:['Python','FastAPI','Machine Learning','Next.js'], href:'https://github.com/varshan05446/AI-Data-Science' },
  { n:'02', title:'NEXORA', type:'AGENTIC AI / DEVELOPER SYSTEMS', desc:'An engineering project exploring reliable AI workflows, tool orchestration, approvals, observability and background execution.', tags:['TypeScript','LLM Systems','Tool Calling','Observability'], href:'https://github.com/varshan054685/NEXORA' },
  { n:'03', title:'AI Conversational Assistant', type:'GENERATIVE AI / HACKATHON', desc:'A conversational assistant prototype built with a Python backend and web interface during a college hackathon. The team received first prize at the internal hackathon.', tags:['Python','Flask','REST APIs','JavaScript'], href:'https://github.com/varshan054685' },
  { n:'04', title:'Automatic Timetable Scheduler', type:'INTELLIGENT OPTIMIZATION', desc:'A timetable generation system using constraint programming to create conflict-aware schedules while considering faculty, rooms and availability.', tags:['Python','Google OR-Tools','FastAPI','SQLite'], href:'https://github.com/varshan054685/Automatic_Time-Table_scheduler' },
];
const focus = [
  { icon:BrainCircuit, title:'LLM Applications', desc:'Building useful applications around large language models, structured outputs and model APIs.' },
  { icon:Network, title:'RAG & Knowledge Systems', desc:'Exploring retrieval pipelines, embeddings, vector search and grounded responses.' },
  { icon:Workflow, title:'AI Agents', desc:'Designing tool-using workflows, orchestration, state and human approval patterns.' },
  { icon:Cpu, title:'Applied Machine Learning', desc:'Connecting data preparation, model development, evaluation and usable interfaces.' },
];
const stack = [
  ['Core','Python','TypeScript','SQL','Git'],
  ['AI engineering focus','LLM applications','RAG','AI agents','Prompt & tool design'],
  ['Backend & data','FastAPI','Flask','PostgreSQL','Pandas'],
  ['Application development','Next.js','React','REST APIs','Docker — learning'],
];
function Label({n,children}:{n:string;children:React.ReactNode}) { return <div className="section-label"><span>{n}</span><i />{children}</div>; }

export default function Home() {
 return <main className="site-shell">
  <header className="site-header">
   <a className="wordmark" href="#home">VK<span>.</span></a>
   <nav><a href="#about">About</a><a href="#focus">Focus</a><a href="#work">Projects</a><a href="#stack">Stack</a><a href="#contact">Contact</a></nav>
   <a className="header-cta" href="mailto:varshanrio05@gmail.com">Let’s talk <ArrowUpRight size={15}/></a>
  </header>

  <section className="hero section-wrap" id="home">
   <div className="hero-copy">
    <div className="eyebrow"><b/> AI ENGINEER · COIMBATORE, INDIA</div>
    <motion.h1 initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{duration:.6}}>I build software<br/>that makes <span>AI useful.</span></motion.h1>
    <motion.p className="hero-description" initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:.12}}>I’m Varshan — an aspiring AI Engineer focused on LLM applications, retrieval-augmented generation and agentic systems. I enjoy turning emerging AI capabilities into practical, thoughtfully engineered products.</motion.p>
    <div className="hero-actions"><a className="button button-dark" href="#work">Explore my work <ArrowUpRight size={17}/></a><a className="button button-light" href="/Varshan_Resume.pdf" target="_blank" rel="noreferrer"><FileText size={16}/> View résumé</a></div>
    <div className="social-links"><a href="https://github.com/varshan054685" target="_blank" rel="noreferrer"><Github size={17}/> GitHub</a><a href="https://linkedin.com/in/varshan-k-v005" target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn</a><a href="mailto:varshanrio05@gmail.com"><Mail size={17}/> Email</a></div>
   </div>
   <aside className="hero-visual">
    <div className="visual-topline"><span>BUILDING INTELLIGENT SYSTEMS</span><span>01 / 04</span></div>
    <div className="orbit-scene"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="orbit orbit-three"/><div className="orbit-core"><BrainCircuit size={42}/></div><span className="orbit-node node-a"><Network size={18}/></span><span className="orbit-node node-b"><Database size={18}/></span><span className="orbit-node node-c"><Workflow size={18}/></span><span className="orbit-node node-d"><Cpu size={18}/></span></div>
    <div className="visual-caption"><div><small>CURRENT INTERESTS</small><strong>LLMs / RAG / Agents</strong></div><span>✳</span></div>
   </aside>
   <a className="scroll-cue" href="#about">SCROLL TO EXPLORE <ArrowDownRight size={16}/></a>
  </section>

  <section className="intro-band"><div className="section-wrap intro-inner"><small>MY APPROACH</small><p>Good AI engineering is more than a model call. It’s the data, retrieval, orchestration, evaluation and product experience working together.</p></div></section>

  <section className="content-section section-wrap" id="about">
   <Label n="01">A LITTLE ABOUT ME</Label>
   <div className="about-grid"><h2>Curious by nature.<br/><em>Engineer by practice.</em></h2><div className="about-copy"><p>I’m a B.Com Information Technology graduate from KPR College of Arts, Science and Research. My development journey began with building web applications and backend systems, and has increasingly moved toward artificial intelligence.</p><p>That foundation helps me think beyond isolated models: I care about APIs, data pipelines, system design, reliability and the interface that makes an intelligent feature genuinely useful.</p><p className="about-note">↳ Currently deepening my practical skills in LLM-powered applications, RAG architectures and agent workflows.</p></div></div>
  </section>

  <section className="content-section focus-section" id="focus"><div className="section-wrap">
   <Label n="02">WHAT I’M FOCUSED ON</Label><div className="section-heading-row"><h2>Areas I’m <span>exploring.</span></h2><p>My learning and project work are centered on the building blocks of modern AI products.</p></div>
   <div className="focus-grid">{focus.map((f,i)=>{const Icon=f.icon;return <motion.article className="focus-card" key={f.title} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.07}}><div className="focus-card-top"><small>0{i+1}</small><Icon size={22}/></div><h3>{f.title}</h3><p>{f.desc}</p><i/></motion.article>})}</div>
  </div></section>

  <section className="content-section section-wrap work-section" id="work">
   <Label n="03">SELECTED WORK</Label><div className="section-heading-row"><h2>Projects with a <span>purpose.</span></h2><p>A selection of systems and experiments that show how I approach engineering problems.</p></div>
   <div className="projects-list">{projects.map(p=><article className="project-row" key={p.n}><small>{p.n}</small><div><label>{p.type}</label><h3>{p.title}</h3><p>{p.desc}</p><div className="tag-list">{p.tags.map(t=><span key={t}>{t}</span>)}</div></div><a href={p.href} target="_blank" rel="noreferrer">View repository <ArrowUpRight size={18}/></a></article>)}</div>
   <p className="project-footnote">Project descriptions reflect current implementation and learning work. I’m continuously improving these systems and documenting the engineering decisions behind them.</p>
  </section>

  <section className="content-section stack-section" id="stack"><div className="section-wrap">
   <Label n="04">TOOLS & TECHNOLOGIES</Label><div className="section-heading-row"><h2>The tools behind<br/><em>the thinking.</em></h2><p>A growing toolkit. I distinguish the technologies I use from the areas I’m actively learning and exploring.</p></div>
   <div className="stack-grid">{stack.map((g,i)=><div className="stack-group" key={g[0]}><small>0{i+1}</small><h3>{g[0]}</h3><div>{g.slice(1).map(t=><span key={t}>{t}</span>)}</div></div>)}</div>
  </div></section>

  <section className="content-section section-wrap journey-section"><Label n="05">EDUCATION & RECOGNITION</Label><div className="journey-grid"><article><small>EDUCATION</small><h3>B.Com — Information Technology</h3><p>KPR College of Arts, Science and Research</p><label>2023 — 2026 · Coimbatore, India</label></article><article><small>HIGHLIGHT</small><h3>1st Prize — Internal Hackathon</h3><p>Recognized for a chatbot-based solution at KPR College of Arts, Science and Research.</p><label>2025</label></article></div></section>

  <footer className="contact-section" id="contact"><div className="section-wrap"><Label n="06">GET IN TOUCH</Label><div className="contact-content"><small>HAVE A PROJECT OR OPPORTUNITY?</small><h2>Let’s build something<br/><span>intelligent.</span></h2><p>I’m open to entry-level AI Engineer opportunities, collaborative projects and conversations about applied AI.</p><a className="button button-dark" href="mailto:varshanrio05@gmail.com">Start a conversation <ArrowUpRight size={18}/></a></div><div className="footer-bottom"><a className="wordmark" href="#home">VK<span>.</span></a><span>© {new Date().getFullYear()} Varshan K. Built with curiosity.</span><div><a href="https://github.com/varshan054685">GitHub</a><a href="https://linkedin.com/in/varshan-k-v005">LinkedIn</a></div></div></div></footer>
 </main>;
}
