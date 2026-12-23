import { useEffect, useState } from "react";
import { motion, useReducedMotion, useScroll } from "framer-motion";
import { FiArrowDown, FiArrowRight, FiArrowUpRight, FiCode, FiCpu, FiDownload, FiMenu, FiTerminal, FiX } from "react-icons/fi";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import puzzleImage from "../assets/projects/8puzzel.png";
import portfolioImage from "../assets/projects/portfolio.png";
import "../styles/Lab.css";

const sections = [
  ["home", "Home"], ["about", "Journey"], ["skills", "Toolkit"], ["projects", "Projects"],
  ["hardware", "Hardware"], ["experience", "Experience"], ["education", "Education"], ["contact", "Contact"],
];
const resume = "/resume_sureshbs.docx";
const journey = [
  ["01", "Hands-on electronics", "Started with PCB soldering, component repair and multimeter testing at ESBEE Electronics."],
  ["02", "Industrial experience", "Worked at Amphenol Interconnect India as a Store Assistant, supporting store operations."],
  ["03", "Computer applications", "BCA studies at Savitribai Phule Pune University connected practical problem-solving with programming."],
  ["04", "Software development", "Built projects with Python, React, SQL and APIs. Exploring backend development and AI/ML fundamentals."],
];
const toolGroups = [
  { name: "Software", code: "SW", items: ["Python", "FastAPI", "Flask", "React", "JavaScript", "REST APIs", "SQL", "MySQL"], note: "From interface to API and database." },
  { name: "Tools", code: "TL", items: ["Git", "GitHub", "VS Code", "Postman"], note: "Tools for writing, tracking and testing applications." },
  { name: "Electronics", code: "HW", items: ["PCB soldering", "Multimeter testing", "Component troubleshooting", "Circuit repair"], note: "Practical work with boards and components." },
];
const hardware = [
  ["PCB soldering", "Soldering and replacing components on circuit boards."],
  ["Multimeter testing", "Checking electrical readings to help locate faults."],
  ["Component troubleshooting", "Inspecting components and tracing likely causes of faults."],
  ["Rework workstation", "Using a heat gun and rework station during repair work."],
  ["Hardware diagnostics", "Combining visual inspection and electrical testing to identify repair needs."],
];
const experience = [
  ["Aug 2023 – Dec 2023", "ESBEE Electronics LLP", "Repair & Soldering Technician", "Performed PCB soldering, component testing and practical electronics repair."],
  ["Jan 2024 – Jul 2024", "Amphenol Interconnect India", "Store Assistant", "Supported store operations in an industrial workplace."],
];

function Reveal({ children, className = "" }) {
  const reduced = useReducedMotion();
  return <motion.div className={className} initial={reduced ? false : { opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.08 }} transition={{ duration: 0.5, ease: "easeOut" }}>{children}</motion.div>;
}

function Heading({ number, label, title, children }) {
  return <Reveal className="section-heading">
    <div className="section-index"><span>{number}</span><i />{label}</div>
    <h2>{title}</h2>
    {children && <p>{children}</p>}
  </Reveal>;
}

function LabMark() {
  return <svg viewBox="0 0 44 44" aria-hidden="true"><path d="M12 12h20v20H12zM17 6v6m5-6v6m5-6v6m-10 20v6m5-6v6m5-6v6M6 17h6m-6 5h6m-6 5h6m20-10h6m-6 5h6m-6 5h6" fill="none" stroke="currentColor" strokeWidth="2"/><path d="M27 17h-8l-2 5h9l-2 5h-8" fill="none" stroke="currentColor" strokeWidth="2"/></svg>;
}

function Navigation() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  useEffect(() => {
    let frame = 0;
    const update = () => {
      let current = "home";
      for (const [id] of sections) {
        const element = document.getElementById(id);
        if (element && element.getBoundingClientRect().top <= window.innerHeight * 0.36) current = id;
      }
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 3) current = "contact";
      setActive(current);
      frame = 0;
    };
    const onScroll = () => { if (!frame) frame = window.requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); window.cancelAnimationFrame(frame); };
  }, []);
  useEffect(() => {
    if (!open) return;
    const close = (event) => { if (event.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);
  return <header className="lab-header">
    <div className="header-inner">
      <a className="brand" href="#home" onClick={() => setOpen(false)}><LabMark /><span>Engineering<span>Lab</span><small>SURESH SHINGADE</small></span></a>
      <button className="menu-toggle" type="button" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} aria-controls="lab-navigation" onClick={() => setOpen(!open)}>{open ? <FiX /> : <FiMenu />}</button>
      <nav id="lab-navigation" className={open ? "lab-nav is-open" : "lab-nav"} aria-label="Portfolio sections">
        {sections.map(([id, label]) => <a key={id} href={"#" + id} aria-current={active === id ? "location" : undefined} onClick={() => setOpen(false)}>{label}</a>)}
      </nav>
    </div>
    <motion.div className="scroll-progress" style={{ scaleX: scrollYProgress }} />
  </header>;
}

function CircuitVisual() {
  const [probe, setProbe] = useState(0);
  const labels = ["CORE PROCESSOR", "DATA PATH", "I/O INTERFACE"];
  const paths = [
    "M260 178 V113 L214 67 H132", "M290 178 V91 L324 57 H398",
    "M332 220 H391 L431 180 H482", "M332 250 H420 L455 285 H505",
    "M290 292 V363 L338 411 H428", "M260 292 V388 L227 421 H152",
    "M218 250 H145 L108 287 H55", "M218 220 H132 L96 184 H44",
    "M238 178 V137 L185 84 V43", "M310 292 V333 L370 393 V455",
    "M332 235 H410 L450 195 V117", "M218 235 H162 L122 275 V354",
  ];
  return <div className="circuit-panel">
    <div className="panel-top"><span><i className="status-dot" /> LIVE SCHEMATIC</span><span>FIG. 01</span></div>
    <svg className="circuit-art" viewBox="0 0 550 470" role="img" aria-label="Interactive conceptual circuit schematic with a central processor and connected paths">
      <defs>
        <pattern id="board-grid" width="22" height="22" patternUnits="userSpaceOnUse"><path d="M22 0H0V22" fill="none" stroke="#333f43" strokeWidth=".65"/></pattern>
        <radialGradient id="chip-light"><stop stopColor="#244d5b"/><stop offset="1" stopColor="#172327"/></radialGradient>
      </defs>
      <rect width="550" height="470" fill="url(#board-grid)" opacity=".6"/>
      <g fill="none" stroke="#46565b" strokeWidth="1" strokeDasharray="3 6"><circle cx="275" cy="235" r="154"/><circle cx="275" cy="235" r="190"/><path d="M275 16v438M32 235h486"/></g>
      <g className="trace-lines" fill="none" strokeWidth="2">
        {paths.map((path, index) => <path key={path} d={path} stroke={index % 3 === probe ? "#74cbe8" : "#405359"} />)}
      </g>
      <g className="trace-pulse" fill="none" stroke="#a5edff" strokeWidth="3" aria-hidden="true">
        {paths.filter((_, index) => index % 3 === probe).map((path) => <path key={path} d={path} />)}
      </g>
      <g fill="#101719" stroke="#70bcd5" strokeWidth="2">
        {[[132,67],[398,57],[482,180],[505,285],[428,411],[152,421],[55,287],[44,184],[185,43],[370,455],[450,117],[122,354]].map(([x,y], index) => <circle key={x + "-" + y} cx={x} cy={y} r={index % 3 === probe ? 5 : 3} />)}
      </g>
      <g stroke="#62a6bd" strokeWidth="4">
        {Array.from({length: 7}, (_, index) => <path key={index} d={"M" + (235 + index * 13) + " 181v-13 M" + (235 + index * 13) + " 289v13 M219 " + (195 + index * 13) + "h-13 M331 " + (195 + index * 13) + "h13"} />)}
      </g>
      <rect x="218" y="178" width="114" height="114" rx="5" fill="url(#chip-light)" stroke="#75cbe8" strokeWidth="2"/>
      <rect x="227" y="187" width="96" height="96" rx="2" fill="none" stroke="#4a7988"/>
      <path d="M292 213h-28l-7 22h34l-8 22h-29" fill="none" stroke="#80d4f0" strokeWidth="5" strokeLinejoin="round"/>
      <g fill="#87a4ae" fontSize="9" fontFamily="monospace"><text x="235" y="319">U01 / CORE</text><text x="36" y="155">A.01</text><text x="447" y="94">B.04</text><text x="389" y="442">C.02</text></g>
    </svg>
    <div className="panel-bottom"><span>{labels[probe]}</span><div className="probe-controls" aria-label="Schematic paths">{labels.map((label, index) => <button key={label} type="button" aria-label={"Highlight " + label.toLowerCase()} aria-pressed={probe === index} onClick={() => setProbe(index)}>{String(index + 1).padStart(2, "0")}</button>)}</div></div>
  </div>;
}

function Hero() {
  const reduced = useReducedMotion();
  return <section id="home" className="hero-lab">
    <div className="hero-inner wrap">
      <div className="hero-copy">
        <motion.div className="eyebrow" initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }}><i className="status-dot" /> SYSTEM ONLINE <span className="eyebrow-rule" /> PORTFOLIO / 01</motion.div>
        <motion.h1 aria-label="Suresh Shingade" initial={reduced ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>Suresh<br/><span>Shingade.</span></motion.h1>
        <p className="hero-role">Aspiring Software Developer</p>
        <p className="hero-stack">Python / FastAPI / SQL / React</p>
        <p className="hero-summary">Bridging software engineering with real-world hardware experience.</p>
        <div className="hero-actions">
          <a className="button primary" href="#projects">View projects <FiArrowUpRight /></a>
          <a className="button secondary" href={resume} download>Download resume <FiDownload /></a>
        </div>
      </div>
      <CircuitVisual />
    </div>
    <div className="hero-rail wrap">
      <a href="#about" className="scroll-link"><span className="scroll-icon"><FiArrowDown /></span> Scroll to explore</a>
      <div className="hero-rail-tech"><span><FiCode /> SOFTWARE</span><b /> <span><FiCpu /> ELECTRONICS</span></div>
      <span className="rail-location">PUNE, INDIA</span>
    </div>
  </section>;
}

function Journey() {
  const [selected, setSelected] = useState(0);
  return <section className="lab-section" id="about"><div className="wrap">
    <Heading number="02" label="My engineering journey" title="From circuits to code.">A path shaped by hands-on repair, industrial work and computer applications.</Heading>
    <div className="journey-layout">
      <Reveal className="journey-intro"><FiTerminal /><p>My focus today</p><h3>Backend development, with a hardware mindset.</h3><span>Python · FastAPI · SQL · React</span></Reveal>
      <div className="journey-list">{journey.map(([number, title, text], index) => <div className={"journey-step " + (selected === index ? "selected" : "")} key={number}>
        <button type="button" aria-expanded={selected === index} onClick={() => setSelected(index)}><span>{number}</span><strong>{title}</strong><i>{selected === index ? "−" : "+"}</i></button>
        {selected === index && <p>{text}</p>}
      </div>)}</div>
    </div>
  </div></section>;
}

function Toolkit() {
  const [group, setGroup] = useState(0);
  const current = toolGroups[group];
  return <section className="lab-section alternate" id="skills"><div className="wrap">
    <Heading number="03" label="Technical arsenal" title="The working toolkit.">Explore the technologies and practical skills behind my work.</Heading>
    <Reveal className="tool-console">
      <div className="tool-switch" aria-label="Skill categories">{toolGroups.map((item, index) => <button type="button" key={item.name} aria-pressed={group === index} onClick={() => setGroup(index)}><span>{item.code}</span>{item.name}<FiArrowRight /></button>)}</div>
      <div className="tool-content"><div className="console-label">TOOL INDEX / {current.code}</div><h3>{current.name}</h3><p>{current.note}</p>
        <div className="tool-tags">{current.items.map((item) => <span key={item}><i />{item}</span>)}</div>
      </div>
    </Reveal>
  </div></section>;
}

function Architecture() {
  return <div className="architecture" role="img" aria-label="Tech-E20 architecture: React and Vite interface sends requests to FastAPI, which connects to MySQL">
    <div className="diagram-grid" />
    <div className="diagram-header"><span><i className="status-dot" /> TECH-E20</span><span>ARCHITECTURE / 01</span></div>
    <div className="diagram-flow">
      <div><FiCode /><strong>React</strong><small>Vite interface</small></div>
      <FiArrowRight className="flow-arrow" />
      <div><FiTerminal /><strong>FastAPI</strong><small>Python API</small></div>
      <FiArrowRight className="flow-arrow" />
      <div><span className="db-symbol">▤</span><strong>MySQL</strong><small>Data storage</small></div>
    </div>
    <div className="diagram-footer">FUEL STATION MANAGEMENT <span>CONCEPT DIAGRAM</span></div>
  </div>;
}

const solved = [1, 2, 3, 4, 5, 6, 7, 8, 0];
const start = [1, 2, 3, 4, 0, 6, 7, 5, 8];

function PuzzleDemo() {
  const [tiles, setTiles] = useState(start);
  const [moves, setMoves] = useState(0);
  const won = tiles.every((tile, index) => tile === solved[index]);
  function move(index) {
    const blank = tiles.indexOf(0);
    const distance = Math.abs(Math.floor(index / 3) - Math.floor(blank / 3)) + Math.abs(index % 3 - blank % 3);
    if (distance !== 1 || won) return;
    const next = [...tiles];
    [next[index], next[blank]] = [next[blank], next[index]];
    setTiles(next);
    setMoves(moves + 1);
  }
  return <div className="puzzle-demo">
    <div className="diagram-header"><span><i className="status-dot" /> 8-PUZZLE</span><span>INTERACTIVE SAMPLE</span></div>
    <div className="puzzle-board">{tiles.map((tile, index) => tile === 0
      ? <span className="blank-tile" key="blank" />
      : <button type="button" key={tile} disabled={won || Math.abs(Math.floor(index / 3) - Math.floor(tiles.indexOf(0) / 3)) + Math.abs(index % 3 - tiles.indexOf(0) % 3) !== 1} onClick={() => move(index)} aria-label={"Move tile " + tile}>{tile}</button>)}</div>
    <div className="puzzle-controls"><span aria-live="polite">{won ? "Solved" : "Moves"} · {moves}</span><button type="button" onClick={() => { setTiles(start); setMoves(0); }}>Reset</button></div>
  </div>;
}

function Projects() {
  return <section className="lab-section" id="projects"><div className="wrap">
    <Heading number="04" label="Featured projects" title="Selected work.">Three projects exploring practical applications, problem-solving and the web.</Heading>
    <Reveal className="featured-project">
      <div className="project-visual"><Architecture /></div>
      <div className="project-copy"><div className="console-label">01 / MAJOR ACADEMIC PROJECT</div>
        <h3>TECH-E20</h3><p className="project-subtitle">Fuel Station Management System</p>
        <p>A single-station application that brings fuel inventory, tanker deliveries, staff operations and attendance into one place.</p>
        <div className="tool-tags">{["React", "Vite", "FastAPI", "MySQL"].map((item) => <span key={item}>{item}</span>)}</div>
        <details><summary>Project details</summary><p>My work connects a React interface to a FastAPI backend and MySQL storage. The application organizes inventory updates, delivery records and attendance workflows.</p></details>
        <div className="project-links"><a href="https://tech-e20.vercel.app/" target="_blank" rel="noreferrer">Live demo <FiArrowUpRight /></a><a href="https://github.com/Sureshshingade/Tech-E20" target="_blank" rel="noreferrer">GitHub <FiArrowUpRight /></a></div>
      </div>
    </Reveal>
    <div className="project-pair">
      <Reveal className="project-study">
        <PuzzleDemo />
        <div className="project-copy"><div className="console-label">02 / INTERACTIVE PROJECT</div><h3>8-Puzzle Game</h3>
          <p>A sliding tile game that explores legal moves, board state and win detection. Try the sample board above.</p>
          <div className="tool-tags"><span>HTML</span><span>CSS</span><span>JavaScript</span></div>
          <details><summary>Project preview</summary><img className="project-attachment" src={puzzleImage} alt="8-Puzzle project presentation" loading="lazy" /></details>
          <div className="project-links"><a href="https://github.com/Sureshshingade/8-puzzel" target="_blank" rel="noreferrer">GitHub <FiArrowUpRight /></a></div>
        </div>
      </Reveal>
      <Reveal className="project-study">
        <div className="portfolio-preview"><div className="diagram-header"><span><i className="status-dot" /> PORTFOLIO</span><span>PREVIOUS VERSION</span></div><img src={portfolioImage} alt="Earlier version of the personal portfolio" loading="lazy" /></div>
        <div className="project-copy"><div className="console-label">03 / PERSONAL PROJECT</div><h3>Personal Portfolio</h3>
          <p>A responsive site presenting my projects, skills and engineering journey. This lab is its latest iteration.</p>
          <div className="tool-tags"><span>React</span><span>Vite</span><span>CSS</span></div>
          <div className="project-links"><a href="https://github.com/Sureshshingade/Portfolio" target="_blank" rel="noreferrer">GitHub <FiArrowUpRight /></a></div>
        </div>
      </Reveal>
    </div>
  </div></section>;
}

function HardwareLab() {
  const [selected, setSelected] = useState(0);
  return <section className="lab-section alternate" id="hardware"><div className="wrap">
    <Heading number="05" label="Hardware lab" title="Hands-on electronics.">Practical repair experience informs how I approach troubleshooting.</Heading>
    <Reveal className="hardware-layout">
      <div className="hardware-drawing">
        <div className="diagram-header"><span><i className="status-dot" /> WORKBENCH</span><span>FIG. 02</span></div>
        <svg viewBox="0 0 440 280" role="img" aria-label="Conceptual circuit board schematic">
          <defs><pattern id="hardware-grid" width="18" height="18" patternUnits="userSpaceOnUse"><path d="M18 0H0V18" fill="none" stroke="#344247" strokeWidth=".7"/></pattern></defs>
          <rect width="440" height="280" fill="url(#hardware-grid)"/>
          <g fill="none" stroke="#5a7178" strokeWidth="2">
            <rect x="30" y="25" width="380" height="230" rx="9"/>
            <path d="M175 100H115L84 69H53M175 125H95L60 160H43M265 100h44l35-35h45M265 155h45l38 38h42M194 175v38l-22 22h-52M240 175v33l30 30h42"/>
            <rect x="175" y="85" width="90" height="90" rx="3"/>
            <rect x="60" y="185" width="50" height="36"/><rect x="325" y="95" width="55" height="35"/>
          </g>
          <g fill="none" stroke="#77cae6" strokeWidth="3">
            {Array.from({length: 5}, (_, index) => <path key={index} d={"M" + (185 + index * 16) + " 85v-10 M" + (185 + index * 16) + " 175v10 M175 " + (95 + index * 16) + "h-10 M265 " + (95 + index * 16) + "h10"}/>)}
          </g>
          <g fill="#182529" stroke="#78c5df" strokeWidth="2">
            {[[53,69],[43,160],[389,65],[390,193],[120,235],[312,238]].map(([x,y]) => <circle key={x} cx={x} cy={y} r="4"/>)}
          </g>
          <rect x="185" y="95" width="70" height="70" fill="#213339" stroke="#70bdd6"/>
          <text x="220" y="136" textAnchor="middle" fill="#a9deef" fontFamily="monospace" fontSize="16">U01</text>
        </svg>
        <div className="diagram-footer">{hardware[selected][0].toUpperCase()} <span>SCHEMATIC</span></div>
      </div>
      <div className="hardware-list">{hardware.map(([title, description], index) => <div className={selected === index ? "hardware-item selected" : "hardware-item"} key={title}>
        <button type="button" aria-pressed={selected === index} onClick={() => setSelected(index)}><span>0{index + 1}</span>{title}<FiArrowRight /></button>
        {selected === index && <p>{description}</p>}
      </div>)}</div>
    </Reveal>
  </div></section>;
}

function Experience() {
  return <section className="lab-section" id="experience"><div className="wrap">
    <Heading number="06" label="Professional experience" title="Industry experience.">Two roles that shaped my practical approach to engineering.</Heading>
    <div className="experience-list">{experience.map(([date, company, role, description]) => <Reveal className="experience-row" key={company}>
      <div className="experience-date"><i />{date}</div><div><h3>{company}</h3><p className="role-label">{role}</p><p>{description}</p></div>
    </Reveal>)}</div>
  </div></section>;
}

function Education() {
  return <section className="lab-section alternate" id="education"><div className="wrap">
    <Heading number="07" label="Education" title="Academic foundation." />
    <Reveal className="education-panel"><div className="education-icon"><FiCode /></div><div><div className="console-label">DEGREE / COMPUTER APPLICATIONS</div><h3>Bachelor of Computer Applications</h3><p>Savitribai Phule Pune University</p></div><span className="education-code">BCA</span></Reveal>
  </div></section>;
}

function Contact() {
  return <section className="lab-section contact-lab" id="contact"><div className="wrap">
    <Heading number="08" label="Connection established" title="Let’s connect.">For software opportunities, project conversations or a quick hello.</Heading>
    <Reveal className="contact-panel">
      <div className="contact-message"><i className="status-dot" /> CONNECTION OPEN</div>
      <a className="email-link" href="mailto:sureshshingade38700@gmail.com">Email Suresh <FiArrowUpRight /></a>
      <div className="contact-links">
        <a href="https://github.com/Sureshshingade" target="_blank" rel="noreferrer"><FaGithub /> GitHub <FiArrowUpRight /></a>
        <a href="https://www.linkedin.com/in/sureshbajrangshingade" target="_blank" rel="noreferrer"><FaLinkedin /> LinkedIn <FiArrowUpRight /></a>
        <a href={resume} download><FiDownload /> Resume</a>
      </div>
    </Reveal>
    <footer className="lab-footer"><span>ENGINEERING LAB / SURESH SHINGADE</span><a href="#home">Back to top ↑</a></footer>
  </div></section>;
}

export default function LabExperience() {
  return <><a className="skip-link" href="#main-content">Skip to content</a><Navigation /><main id="main-content">
    <Hero /><Journey /><Toolkit /><Projects /><HardwareLab /><Experience /><Education /><Contact />
  </main></>;
}
