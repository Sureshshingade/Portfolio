import { useState } from "react";
import { motion, useTransform } from "framer-motion";
import usePrefersReducedMotion from "./usePrefersReducedMotion";
import { FiArrowUpRight, FiCopy, FiDownload, FiGithub, FiMapPin, FiPhone, FiMail } from "react-icons/fi";
import { FaLinkedin } from "react-icons/fa";
import { projects, roles, tools, certifications, email, resume, navigation } from "./content";
import { MissionPath, MissionCard } from "./MissionLog";
import EarthLimb from "./EarthLimb";

export function SectionTitle({ number, label, title, children }) {
  return <div className="blue-title">
    <div className="blue-label"><span>{number}</span> / {label}</div>
    <h2>{title}</h2>{children && <p>{children}</p>}
  </div>;
}

function ProjectLinks({ project }) {
  return <div className="blue-links">
    {project.live && <a href={project.live} target="_blank" rel="noreferrer">Live project <FiArrowUpRight /></a>}
    <a href={project.github} target="_blank" rel="noreferrer"><FiGithub /> GitHub <FiArrowUpRight /></a>
  </div>;
}

function LayerTabs({ layers }) {
  const [active, setActive] = useState(0);
  function handleKey(event, index) {
    let next;
    if (event.key === "ArrowRight") next = (index + 1) % layers.length;
    else if (event.key === "ArrowLeft") next = (index + layers.length - 1) % layers.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = layers.length - 1;
    else return;
    event.preventDefault();
    setActive(next);
    document.getElementById("layer-tab-" + next)?.focus();
  }
  return <div className="layer-box">
    <div className="blue-label">SYSTEM LAYER TABS</div>
    <div className="layer-tabs" role="tablist" aria-label="System layers">
      {layers.map(([name], index) => <button key={name} id={"layer-tab-" + index} type="button" role="tab"
        aria-selected={active === index} aria-controls="layer-panel" tabIndex={active === index ? 0 : -1}
        onKeyDown={(event) => handleKey(event, index)} onClick={() => setActive(index)}>{name}</button>)}
    </div>
    <div id="layer-panel" role="tabpanel" aria-labelledby={"layer-tab-" + active} tabIndex={0}>
      <p>{layers[active][1]}</p>
    </div>
  </div>;
}

const solved = [1, 2, 3, 4, 5, 6, 7, 8, 0];
const start = [1, 2, 3, 4, 0, 6, 7, 5, 8];
function PuzzleDemo() {
  const [board, setBoard] = useState(start);
  const [moves, setMoves] = useState(0);
  const blank = board.indexOf(0);
  const won = board.every((tile, index) => tile === solved[index]);
  function move(index) {
    if (Math.abs(Math.floor(index / 3) - Math.floor(blank / 3)) + Math.abs(index % 3 - blank % 3) !== 1) return;
    const next = [...board];
    [next[index], next[blank]] = [next[blank], next[index]];
    setBoard(next); setMoves((count) => count + 1);
  }
  return <details className="puzzle-demo"><summary>Try the sliding puzzle</summary>
    <div className="puzzle-board">{board.map((tile, index) => tile ? <button key={tile} type="button" onClick={() => move(index)}
      aria-label={"Move tile " + tile} disabled={won || Math.abs(Math.floor(index / 3) - Math.floor(blank / 3)) + Math.abs(index % 3 - blank % 3) !== 1}>{tile}</button> : <span key="blank" />)}</div>
    <div className="puzzle-controls"><span aria-live="polite">{won ? "Solved · " : ""}{moves} moves</span>
      <button type="button" onClick={() => { setBoard(start); setMoves(0); }}>Reset</button></div>
  </details>;
}

export function ProjectsSection() {
  const [flagship, ...others] = projects;
  return <section className="blue-section" id="projects"><div className="n-wrap">
    <SectionTitle number="02" label="PROJECTS" title="Systems in practice">Selected work across web systems, interaction logic and portfolio design.</SectionTitle>
    <article className="flagship-card">
      <div className="flagship-image"><img src={flagship.image} alt={flagship.caption} /><span>FIG 01 / TECH-E20</span></div>
      <div className="flagship-content">
        <div className="blue-label">FLAGSHIP PROJECT</div>
        <h3>{flagship.name}</h3><p className="blue-subtitle">{flagship.subtitle}</p>
        <p>{flagship.overview}</p>
        <div className="blue-tags">{flagship.stack.map((tag) => <span key={tag}>{tag}</span>)}</div>
        <ProjectLinks project={flagship} />
      </div>
      <LayerTabs layers={flagship.layers} />
    </article>
    <div className="project-cards">{others.map((project, index) => <article className="blue-card project-card" key={project.name}>
      <img src={project.image} alt={project.caption} loading="lazy" />
      <div className="project-card-body"><div className="blue-label">PROJECT / 0{index + 2}</div>
        <h3>{project.name}</h3><p>{project.overview}</p>
        <div className="blue-tags">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div>
        <ProjectLinks project={project} />{index === 0 && <PuzzleDemo />}
      </div>
    </article>)}</div>
  </div></section>;
}

export function JourneySection({ paused }) {
  return <section className="blue-section" id="journey"><div className="n-wrap">
    <span id="experience" className="blue-anchor" />
    <SectionTitle number="03" label="EXPERIENCE & JOURNEY" title="From components to systems" />
    <MissionPath paused={paused}>{roles.map((role) => <MissionCard key={role.company} paused={paused}>
      <div className="blue-label">{role.date} · {role.location}</div>
      <h3>{role.role}</h3><strong>{role.company}</strong><p>{role.detail}</p>
    </MissionCard>)}</MissionPath>
    <aside className="blue-callout"><div className="blue-label">ENGINEERING PERSPECTIVE</div>
      <p>Component-level debugging taught me to isolate faults systematically. Aerospace process discipline reinforces careful changes and reliable checks in my backend and frontend work.</p>
    </aside>
  </div></section>;
}

export function ToolkitSection() {
  return <section className="blue-section" id="toolkit"><div className="n-wrap">
    <SectionTitle number="04" label="TOOLKIT" title="Technical toolkit" />
    <div className="tool-grid">{tools.map((group, index) => <article className="blue-card tool-card" key={group.name}>
      <div className="blue-label">LAYER / 0{index + 1}</div><h3>{group.name}</h3>
      <ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
    </article>)}</div>
  </div></section>;
}

const scores = [7.91, 8.91, 8.09, 8.64];
const semesters = ["I", "II", "III", "IV"];
const points = scores.map((score, index) => [24 + index * 104, 100 - (score - 7) * 42]);
export function EducationSection() {
  return <section className="blue-section" id="education"><div className="n-wrap">
    <SectionTitle number="05" label="EDUCATION & CERTIFICATIONS" title="Education and credentials" />
    <div className="education-grid">
      <article className="blue-card education-card"><div className="blue-label">DEGREE / BCA</div>
        <h3>ISB&M College of Pune</h3><p>Bachelor of Computer Applications · Final year · Expected 2027</p>
        <div className="trend-chart">
          <div className="blue-label">SEMESTER SGPA</div>
          <svg viewBox="0 0 360 116" role="img" aria-label="SGPA trend: 7.91, 8.91, 8.09, 8.64">
            {[25, 60, 100].map((y) => <line key={y} x1="12" x2="348" y1={y} y2={y} stroke="#34475b" strokeDasharray="3 5" />)}
            <polyline points={points.map((p) => p.join(",")).join(" ")} fill="none" stroke="#83c8e7" strokeWidth="2" />
            {points.map(([x,y], index) => <circle key={index} cx={x} cy={y} r="4" fill="#a9ddf1" />)}
          </svg>
          <div className="trend-values">{scores.map((score, index) => <span key={score}>Sem {semesters[index]} <b>{score}</b></span>)}</div>
        </div>
        <div className="school-list"><p><strong>12th HSC · Science</strong><br />Shri Shivaji Maratha, Pune</p>
          <p><strong>10th SSC</strong><br />SNBP School, Yerwada</p></div>
      </article>
      <div className="credential-stack">
        <article className="blue-card education-card"><div className="blue-label">CERTIFICATIONS</div>
          {certifications.map(([issuer, title, status]) => <div className="credential" key={issuer}>
            <strong>{issuer}</strong><span>{title}</span><small>{status}</small>
          </div>)}
        </article>
        <article className="blue-card education-card"><div className="blue-label">LANGUAGES</div>
          <p>English · Professional Working<br />Hindi · Fluent<br />Marathi · Native</p>
        </article>
      </div>
    </div>
  </div></section>;
}

export function ContactSection({ onCopy, onNavigate, sectionRef, outroProgress, paused }) {
  const reduced = usePrefersReducedMotion();
  const horizonY = useTransform(outroProgress, [0, 1], [24, 0]);
  return <section className="blue-section contact-outro" id="contact" ref={sectionRef}>
    <motion.div className="earth-limb" aria-hidden="true" style={{ y: paused || reduced ? 0 : horizonY }}>
      <EarthLimb />
    </motion.div>
    <div className="n-wrap outro-content">
    <SectionTitle number="06" label="CONTACT" title="Open to internships">Software Development / Python Backend</SectionTitle>
    <div className="contact-card blue-card">
      <div><div className="blue-label">CONTACT DETAILS</div>
        <p><FiMapPin /> Wakad, Pune, Maharashtra</p>
        <p><FiMail /> <a href={"mailto:" + email}>{email}</a></p>
        <p><FiPhone /> <a href="tel:+919604802746">9604802746</a></p>
      </div>
      <div className="contact-actions">
        <button type="button" className="n-button primary" onClick={onCopy}><FiCopy /> Copy email</button>
        <a className="n-button" href="https://github.com/Sureshshingade" target="_blank" rel="noreferrer"><FiGithub /> GitHub</a>
        <a className="n-button" href="https://www.linkedin.com/in/sureshbajrangshingade" target="_blank" rel="noreferrer"><FaLinkedin /> LinkedIn</a>
        <a className="n-button" href={resume} download><FiDownload /> Resume</a>
      </div>
    </div>
    <footer className="blue-footer">
      <div className="footer-columns">
        <nav aria-label="Footer navigation"><h3>Navigation</h3>
          {navigation.map(([id, label]) => <a key={id} href={"#" + id} onClick={onNavigate}>{label}</a>)}
        </nav>
        <div><h3>Direct Contact</h3><span>Wakad, Pune, Maharashtra</span>
          <a href={"mailto:" + email} onClick={onNavigate}>{email}</a><a href="tel:+919604802746" onClick={onNavigate}>9604802746</a>
        </div>
        <div><h3>Links &amp; Resume</h3>
          <a href="https://github.com/Sureshshingade" target="_blank" rel="noreferrer" onClick={onNavigate}>GitHub <FiArrowUpRight /></a>
          <a href="https://www.linkedin.com/in/sureshbajrangshingade" target="_blank" rel="noreferrer" onClick={onNavigate}>LinkedIn <FiArrowUpRight /></a>
          <a href={resume} download onClick={onNavigate}>Resume <FiDownload /></a>
        </div>
        <a className="footer-back" href="#home" onClick={onNavigate}>Back to home ↑</a>
      </div>
      <div className="footer-wordmark" aria-hidden="true">SURESH SHINGADE</div>
      <div className="footer-status"><span>© {new Date().getFullYear()} SURESH SHINGADE / SYSTEMS BLUEPRINT</span>
        <span>ALTITUDE: ORBIT ACHIEVED · END OF MISSION</span></div>
    </footer>
  </div></section>;
}
