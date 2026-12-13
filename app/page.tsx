import {
  ArrowRight,
  ArrowUpRight,
  Boxes,
  BrainCircuit,
  CalendarDays,
  CheckCircle2,
  Code2,
  Database,
  ExternalLink,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  ShieldCheck,
  Workflow,
} from "lucide-react";

type Project = {
  number: string;
  title: string;
  category: string;
  summary: string;
  details: string[];
  stack: string[];
  href?: string;
  linkLabel?: string;
  status: string;
  visual: "helix" | "nexora" | "scheduler" | "inventory";
};

const projects: Project[] = [
  {
    number: "01",
    title: "Helix AI",
    category: "APPLIED AI · DATA SCIENCE",
    summary:
      "A data-science workspace that takes a dataset from upload and profiling through explainable analysis, signal discovery, and model building.",
    details: [
      "Pairs a Next.js product interface with a Python and FastAPI data service.",
      "Automates dataset profiling and exploratory analysis, then explains findings and their business relevance.",
      "Includes a signal-discovery scan that compares candidate targets and flags derived-column leakage before model training.",
      "Keeps the AI provider replaceable: deterministic mock mode is the default, with an optional OpenAI adapter.",
    ],
    stack: ["Python", "FastAPI", "Pandas", "scikit-learn", "Next.js", "SQLite / PostgreSQL"],
    href: "https://github.com/varshan054685/AI-Data-Science",
    linkLabel: "View source",
    status: "Active build",
    visual: "helix",
  },
  {
    number: "02",
    title: "NEXORA",
    category: "AGENTIC SYSTEMS · PLATFORM ENGINEERING",
    summary:
      "A provider-neutral AI agent platform built around one controlled runtime instead of a collection of disconnected chatbots.",
    details: [
      "Defines a shared execution lifecycle for planning, agent and tool selection, permission checks, model calls, verification, and trace persistence.",
      "Designed for bounded runs, scoped tools, human approval gates, asynchronous jobs, and cost-aware observability.",
      "Separates model providers behind a gateway and keeps retrieved content inside an untrusted-data boundary.",
      "The Phase 1 foundation is implemented; advanced capabilities remain on the roadmap.",
    ],
    stack: ["TypeScript", "Node.js", "Zod", "Fastify", "PostgreSQL", "Drizzle", "OpenTelemetry"],
    linkLabel: "Private repository",
    status: "Phase 1 foundation complete",
    visual: "nexora",
  },
  {
    number: "03",
    title: "Automatic Timetable Scheduler",
    category: "CONSTRAINT OPTIMIZATION · DESKTOP",
    summary:
      "An offline-first scheduling application that generates and reviews academic timetables using constraint programming.",
    details: [
      "Uses Google OR-Tools CP-SAT to model teacher availability, workload limits, rooms, sections, and time slots.",
      "Stages generated schedules for review before replacing the current version; accepted schedules remain restorable.",
      "Includes conflict diagnostics, Excel import with row-level validation, local SQLite storage, and versioned migrations.",
      "Uses a sandboxed Electron renderer with a narrow, validated IPC boundary and a local FastAPI solver process.",
    ],
    stack: ["Python", "OR-Tools CP-SAT", "FastAPI", "Electron", "React", "SQLite"],
    href: "https://github.com/varshan054685/Automatic_Time-Table_scheduler",
    linkLabel: "View source",
    status: "Desktop application",
    visual: "scheduler",
  },
  {
    number: "04",
    title: "Inventory Management System",
    category: "BUSINESS SOFTWARE · DATA WORKFLOWS",
    summary:
      "An offline-first operations tool for a manufacturing workflow, from raw-material purchases to production, dispatch, and reporting.",
    details: [
      "Models stock as movements across purchasing, bill-of-material consumption, production, adjustments, and dispatch.",
      "Connects attendance and overtime records to wage calculations and payroll finalization.",
      "Includes dashboard reporting, more than 20 PDF, Excel, and CSV reports, plus validated backup and restore flows.",
      "Stores business data locally in SQLite through an Electron main-process service layer.",
    ],
    stack: ["TypeScript", "React", "Electron", "SQLite", "Recharts", "SheetJS"],
    href: "https://github.com/varshan054685/Inventory_Management",
    linkLabel: "View source",
    status: "Desktop application",
    visual: "inventory",
  },
];

const capabilityGroups = [
  {
    title: "AI & intelligent systems",
    description: "Applied machine learning, explainable analysis, agent runtime design, tool policies, and evaluation-minded workflows.",
    tags: ["scikit-learn", "Pandas", "NumPy", "Agent runtimes", "Tool permissions"],
    icon: BrainCircuit,
  },
  {
    title: "Backend & data",
    description: "Python services, API boundaries, relational data models, local-first storage, and reliable data workflows.",
    tags: ["Python", "FastAPI", "Node.js", "PostgreSQL", "SQLite", "SQL"],
    icon: Database,
  },
  {
    title: "Product engineering",
    description: "Turning technical workflows into usable software with typed, responsive interfaces and maintainable architecture.",
    tags: ["TypeScript", "React", "Next.js", "Electron", "Tailwind CSS"],
    icon: Code2,
  },
  {
    title: "Engineering foundations",
    description: "Building for predictable behavior with validation, access boundaries, tests, diagnostics, and observability.",
    tags: ["Zod", "Drizzle ORM", "Git", "OpenTelemetry", "OR-Tools"],
    icon: ShieldCheck,
  },
];

function ProjectVisual({ kind }: { kind: Project["visual"] }) {
  if (kind === "helix") {
    return (
      <div className="visual visual-helix" aria-hidden="true">
        <div className="visual-topline"><span>HELIX / ANALYSIS FLOW</span><span>01—04</span></div>
        <div className="helix-flow">
          <div className="helix-node"><span className="node-mark">↳</span><b>Dataset</b><small>ingest</small></div>
          <i />
          <div className="helix-node"><span className="node-mark">⌁</span><b>Profile</b><small>explore</small></div>
          <i />
          <div className="helix-node"><span className="node-mark">◎</span><b>Signals</b><small>validate</small></div>
        </div>
        <div className="helix-chart">
          <span className="chart-label">FEATURE IMPORTANCE · PREVIEW</span>
          <div className="chart-row"><span>customer_age</span><i style={{ width: "82%" }} /></div>
          <div className="chart-row"><span>purchase_gap</span><i style={{ width: "61%" }} /></div>
          <div className="chart-row"><span>order_count</span><i style={{ width: "45%" }} /></div>
        </div>
      </div>
    );
  }

  if (kind === "nexora") {
    return (
      <div className="visual visual-nexora" aria-hidden="true">
        <div className="visual-topline"><span>NEXORA / RUNTIME TRACE</span><span>RUN 0007</span></div>
        <div className="runtime-flow">
          <div className="runtime-step"><span>01</span><b>Understand</b><small>intent + context</small></div>
          <div className="runtime-step"><span>02</span><b>Plan</b><small>bounded steps</small></div>
          <div className="runtime-step runtime-step-active"><span>03</span><b>Execute</b><small>scoped tools</small></div>
          <div className="runtime-step"><span>04</span><b>Verify</b><small>trace + result</small></div>
        </div>
        <div className="runtime-foot"><span className="runtime-dot" /> PERMISSION CHECK PASSED <span>·</span> TRACE RECORDED</div>
      </div>
    );
  }

  if (kind === "scheduler") {
    return (
      <div className="visual visual-scheduler" aria-hidden="true">
        <div className="visual-topline"><span>SCHEDULE / WEEK VIEW</span><span>CP-SAT</span></div>
        <div className="timetable-grid">
          <span /><span>MON</span><span>TUE</span><span>WED</span><span>THU</span>
          <b>09:00</b><i className="slot slot-green">Maths</i><i className="slot slot-blue">Physics</i><i className="slot slot-green">Maths</i><i className="slot slot-cream">Lab</i>
          <b>10:00</b><i className="slot slot-blue">Physics</i><i className="slot slot-cream">Lab</i><i className="slot slot-blue">Physics</i><i className="slot slot-green">Maths</i>
          <b>11:00</b><i className="slot slot-cream">Lab</i><i className="slot slot-green">Maths</i><i className="slot slot-cream">Lab</i><i className="slot slot-blue">Physics</i>
        </div>
        <div className="visual-note"><CheckCircle2 size={13} /> CONSTRAINTS SATISFIED</div>
      </div>
    );
  }

  return (
    <div className="visual visual-inventory" aria-hidden="true">
      <div className="visual-topline"><span>OPERATIONS / STOCK LEDGER</span><span>LOCAL DB</span></div>
      <div className="inventory-summary">
        <div><small>RAW MATERIALS</small><b>Movement-based</b><span>Purchases · BOM · Adjustments</span></div>
        <div><small>PRODUCTION</small><b>Recipe-driven</b><span>Consume → produce → stock</span></div>
      </div>
      <div className="ledger">
        <div className="ledger-row ledger-head"><span>TRANSACTION</span><span>TYPE</span><span>STATUS</span></div>
        <div className="ledger-row"><span>Purchase entry</span><span>IN</span><em>Recorded</em></div>
        <div className="ledger-row"><span>BOM consumption</span><span>OUT</span><em>Recorded</em></div>
        <div className="ledger-row"><span>Finished goods</span><span>IN</span><em>Recorded</em></div>
      </div>
    </div>
  );
}

function SectionLabel({ index, label }: { index: string; label: string }) {
  return (
    <div className="section-label">
      <span>{index}</span>
      <span>{label}</span>
      <i />
    </div>
  );
}

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Varshan K, home">
          <span className="wordmark-mark">VK</span>
          <span>VARSHAN K<small>AI ENGINEER</small></span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#work">Work</a>
          <a href="#approach">Approach</a>
          <a href="#about">About</a>
          <a className="nav-contact" href="#contact">Let&apos;s talk <ArrowUpRight size={14} /></a>
        </nav>
      </header>

      <section className="hero page-grid" id="top">
        <div className="hero-copy">
          <p className="eyebrow"><span className="availability-dot" /> AVAILABLE FOR ENTRY-LEVEL OPPORTUNITIES <span className="eyebrow-divider">/</span> COIMBATORE, INDIA</p>
          <h1>I build AI systems that make <em>complex work</em> feel simple.</h1>
          <p className="hero-intro">
            I&apos;m Varshan — an AI-focused software engineer building intelligent products, agent workflows, and data-driven applications with Python, TypeScript, and a full-stack mindset.
          </p>
          <div className="hero-actions">
            <a className="button button-dark" href="#work">Explore selected work <ArrowUpRight size={17} /></a>
            <a className="text-link" href="mailto:varshanrio05@gmail.com?subject=Resume%20request">Request my resume <ArrowRight size={16} /></a>
          </div>
          <div className="hero-footnote">
            <span><MapPin size={14} /> Coimbatore, Tamil Nadu</span>
            <span className="footnote-separator">·</span>
            <span>Open to AI / ML and software roles</span>
          </div>
        </div>

        <div className="hero-visual-wrap">
          <div className="hero-visual-heading"><span>HOW I APPROACH AI PRODUCTS</span><span>MODEL / DATA / SOFTWARE</span></div>
          <div className="hero-visual">
            <div className="hero-visual-orbit orbit-one" />
            <div className="hero-visual-orbit orbit-two" />
            <div className="core-node"><BrainCircuit size={28} /><b>AI SYSTEM</b><small>DESIGNED TO BE USEFUL</small></div>
            <div className="orbit-node orbit-data"><Database size={16} /><span>DATA</span></div>
            <div className="orbit-node orbit-model"><Workflow size={16} /><span>MODELS</span></div>
            <div className="orbit-node orbit-product"><Boxes size={16} /><span>PRODUCT</span></div>
            <div className="visual-coordinate coordinate-a">01 / INPUT</div>
            <div className="visual-coordinate coordinate-b">02 / REASON</div>
            <div className="visual-coordinate coordinate-c">03 / DELIVER</div>
          </div>
          <div className="hero-visual-caption"><span>FROM A REAL PROBLEM</span><span>TO A RELIABLE PRODUCT <ArrowUpRight size={13} /></span></div>
        </div>
      </section>

      <div className="proof-strip">
        <div><span className="proof-index">01</span><b>Applied AI</b><small>Data analysis & model workflows</small></div>
        <div><span className="proof-index">02</span><b>Agent systems</b><small>Runtime, tools & permissions</small></div>
        <div><span className="proof-index">03</span><b>Product engineering</b><small>End-to-end software delivery</small></div>
        <div><span className="proof-index">04</span><b>Data foundations</b><small>APIs, SQL & local-first systems</small></div>
      </div>

      <section className="work-section content-section" id="work">
        <SectionLabel index="01" label="SELECTED WORK" />
        <div className="section-intro">
          <div><p className="eyebrow">THINGS I&apos;VE DESIGNED AND BUILT</p><h2>Work with a point<br />of <em>view.</em></h2></div>
          <p>Projects that show how I think about intelligent systems: the data underneath, the decisions in the middle, and the product people actually use.</p>
        </div>

        <div className="project-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.number}>
              <ProjectVisual kind={project.visual} />
              <div className="project-content">
                <div className="project-meta"><span>{project.number} / {project.category}</span><span>{project.status}</span></div>
                <h3>{project.title}</h3>
                <p className="project-summary">{project.summary}</p>
                <details className="project-details">
                  <summary>What I built <span>+</span></summary>
                  <ul>{project.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
                </details>
                <div className="tag-list">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
                {project.href ? (
                  <a className="project-link" href={project.href} target="_blank" rel="noreferrer">{project.linkLabel} <ExternalLink size={14} /></a>
                ) : (
                  <span className="project-private">{project.linkLabel} · details available on request</span>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="approach-section content-section" id="approach">
        <SectionLabel index="02" label="ENGINEERING APPROACH" />
        <div className="approach-heading">
          <div><p className="eyebrow">BEYOND A PROMPT AND A RESPONSE</p><h2>Useful AI needs<br /><em>good engineering.</em></h2></div>
          <p>I care about what happens around the model: how a task is understood, what tools it can use, how results are checked, and whether the system can explain what happened.</p>
        </div>
        <div className="pipeline" aria-label="An AI execution workflow">
          <div className="pipeline-step"><span>01</span><b>Understand</b><small>Intent & context</small></div>
          <div className="pipeline-arrow"><ArrowRight size={18} /></div>
          <div className="pipeline-step"><span>02</span><b>Plan</b><small>Bounded workflow</small></div>
          <div className="pipeline-arrow"><ArrowRight size={18} /></div>
          <div className="pipeline-step"><span>03</span><b>Execute</b><small>Models & scoped tools</small></div>
          <div className="pipeline-arrow"><ArrowRight size={18} /></div>
          <div className="pipeline-step"><span>04</span><b>Verify</b><small>Checks & trace</small></div>
        </div>
        <p className="pipeline-caption"><span /> PRINCIPLES EXPLORED IN NEXORA: PROVIDER NEUTRALITY · PERMISSIONED TOOLS · HUMAN APPROVAL · OBSERVABILITY</p>
      </section>

      <section className="capabilities-section content-section">
        <SectionLabel index="03" label="CAPABILITIES & TOOLS" />
        <div className="section-intro compact-intro">
          <div><p className="eyebrow">A PRACTICAL TOOLBOX</p><h2>Build across<br /><em>the stack.</em></h2></div>
          <p>I work across AI, data, backend, and frontend layers — connecting them into complete applications rather than treating each as a separate skill.</p>
        </div>
        <div className="capability-grid">
          {capabilityGroups.map((group, index) => {
            const Icon = group.icon;
            return (
              <article className="capability-card" key={group.title}>
                <div className="capability-card-top"><span>0{index + 1}</span><Icon size={20} strokeWidth={1.6} /></div>
                <h3>{group.title}</h3>
                <p>{group.description}</p>
                <div className="tag-list">{group.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="about-section content-section" id="about">
        <SectionLabel index="04" label="A LITTLE ABOUT ME" />
        <div className="about-grid">
          <div className="about-heading"><p className="eyebrow">THE PERSON BEHIND THE BUILDS</p><h2>Curious by nature.<br /><em>Engineer by practice.</em></h2></div>
          <div className="about-copy">
            <p>I&apos;m Varshan K, an early-career developer with a background in Information Technology. I enjoy taking a problem from its first sketch to a working system — understanding the data, shaping the architecture, building the interface, and making the whole thing dependable.</p>
            <p>My recent work has moved toward applied AI and agentic software. I&apos;m especially interested in systems that are explainable, carefully scoped, and genuinely useful outside a demo.</p>
            <div className="education-card">
              <GraduationCap size={20} />
              <div><b>B.Com — Information Technology</b><span>KPR College of Arts, Science and Research · Coimbatore</span><small>2023 — 2026</small></div>
            </div>
          </div>
        </div>
        <div className="milestones">
          <div className="milestone-heading"><CalendarDays size={17} /><span>SELECTED MILESTONES</span></div>
          <div className="milestone-row"><b>2025</b><span>1st Prize — Internal Hackathon</span><small>Recognised for a chatbot-based solution at KPR College.</small></div>
          <div className="milestone-row"><b>2026</b><span>EVOLVE26 — Singapore</span><small>Technology event participation.</small></div>
          <div className="milestone-row"><b>—</b><span>Smart India Hackathon</span><small>Participant in a national-level innovation challenge.</small></div>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-inner">
          <p className="eyebrow"><span className="availability-dot" /> OPEN TO THE NEXT CHALLENGE</p>
          <h2>Have a problem<br />worth <em>building for?</em></h2>
          <p>I&apos;m looking for an opportunity to contribute to AI products, intelligent workflows, and thoughtful software engineering.</p>
          <a className="button button-light" href="mailto:varshanrio05@gmail.com?subject=Let%27s%20connect">Start a conversation <ArrowUpRight size={17} /></a>
          <div className="contact-links">
            <a href="mailto:varshanrio05@gmail.com"><Mail size={15} /> Email</a>
            <a href="https://linkedin.com/in/varshan-k-v005" target="_blank" rel="noreferrer"><Linkedin size={15} /> LinkedIn</a>
            <a href="https://github.com/varshan054685" target="_blank" rel="noreferrer"><Github size={15} /> GitHub</a>
          </div>
        </div>
        <div className="contact-coordinate">VARSHAN K · AI ENGINEER · COIMBATORE, INDIA</div>
      </section>

      <footer className="site-footer">
        <a className="footer-mark" href="#top">VK<span>.</span></a>
        <span>Designed and built with care.</span>
        <a href="#top">Back to top ↑</a>
        <small>© {new Date().getFullYear()} Varshan K</small>
      </footer>
    </main>
  );
}
