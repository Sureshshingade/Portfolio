import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { FiArrowDown, FiArrowUpRight, FiDownload, FiMenu, FiPause, FiPlay, FiSearch, FiVolume2, FiVolumeX, FiX } from "react-icons/fi";
import NightSky from "./NightSky";
import StationCursor from "./StationCursor";
import HeroTelemetry from "./HeroTelemetry";
import CommandPalette from "./CommandPalette";
import BootGate from "./BootGate";
import { ProjectsSection, JourneySection, ToolkitSection, EducationSection, ContactSection } from "./BlueprintSections";
import { email, resume, navigation } from "./content";
import { unlockAndPlayLaunch, unlockAudio, playUiClick, setSoundEnabled, isSoundEnabled, getVolume, setVolume,
  startAmbientMusic, setAmbientPaused, disposeAudio } from "./sound";
import usePrefersReducedMotion from "./usePrefersReducedMotion";
import "./portfolio.css";
import "./blueprint.css";

const OrbitalScene = lazy(() => import("./OrbitalScene"));
function uiClick() {
  try { playUiClick(); } catch { /* Sound must not interrupt navigation. */ }
}
function initialSound() {
  try { return isSoundEnabled(); } catch { return false; }
}

function SoundControl({ soundOn, volume, onSoundToggle, onVolumeChange }) {
  const [open, setOpen] = useState(false);
  const container = useRef(null);
  const button = useRef(null);
  useEffect(() => {
    if (!open) return;
    const outside = (event) => { if (!container.current?.contains(event.target)) setOpen(false); };
    const escape = (event) => {
      if (event.key === "Escape") { button.current?.focus(); setOpen(false); }
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);
  return <div className="sound-control" ref={container}
    onMouseEnter={() => setOpen(true)}
    onMouseLeave={() => { if (!container.current?.contains(document.activeElement)) setOpen(false); }}
    onFocusCapture={() => setOpen(true)}
    onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false); }}>
    <button ref={button} className="motion-toggle" type="button" aria-label={soundOn ? "Mute sound" : "Enable sound"}
      aria-pressed={soundOn} aria-expanded={open} aria-controls="volume-popover"
      title={soundOn ? "Mute sound" : "Enable sound"} onClick={() => { onSoundToggle(); setOpen(true); }}>
      {soundOn ? <FiVolume2 /> : <FiVolumeX />}</button>
    {open && <div className="volume-popover" id="volume-popover">
      <div className="volume-panel">
        <div className="volume-heading"><span>Volume</span><span>{soundOn ? "" : "MUTED · "}{Math.round(volume * 100)}%</span></div>
        <input type="range" min="0" max="100" step="1" aria-label="Volume" value={Math.round(volume * 100)}
          onChange={(event) => onVolumeChange(Number(event.target.value) / 100)} />
      </div>
    </div>}
  </div>;
}

function Header({ paused, reduced, onMotionToggle, onOpenCommands, missionProgress, soundOn, volume, onSoundToggle, onVolumeChange }) {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState("home");
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) if (entry.isIntersecting) setCurrent(entry.target.id);
    }, { rootMargin: "-15% 0px -70% 0px" });
    navigation.forEach(([id]) => { const section = document.getElementById(id); if (section) observer.observe(section); });
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!open) return;
    const close = (event) => { if (event.key === "Escape") setOpen(false); };
    const desktop = window.matchMedia("(min-width: 901px)");
    const resize = () => { if (desktop.matches) setOpen(false); };
    window.addEventListener("keydown", close);
    desktop.addEventListener("change", resize);
    return () => { window.removeEventListener("keydown", close); desktop.removeEventListener("change", resize); };
  }, [open]);
  const links = navigation.map(([id, label]) => <a key={id} href={"#" + id} onClick={() => { uiClick(); setOpen(false); }}
    aria-current={current === id ? "location" : undefined}>{label}</a>);
  return <header className="n-header">
    <div className="n-header-inner">
      <a href="#home" className="n-brand" onClick={() => setOpen(false)}>SURESH SHINGADE</a>
      <nav className="n-main-nav" aria-label="Main navigation">{links}</nav>
      <div className="header-controls">
        <button className="motion-toggle" type="button" aria-label="Open command palette" title="Search commands (Ctrl or Cmd + K)" onClick={onOpenCommands}><FiSearch /></button>
        <button className="motion-toggle" type="button" onClick={onMotionToggle} onTouchStart={(event) => event.stopPropagation()}
          aria-label={paused ? "Enable animation" : "Pause animation"} title={reduced && paused ? "Enable animation for this session" : paused ? "Enable animation" : "Pause animation"}>
          {paused ? <FiPlay /> : <FiPause />}</button>
        <SoundControl soundOn={soundOn} volume={volume} onSoundToggle={onSoundToggle} onVolumeChange={onVolumeChange} />
        <button className="n-index-button" type="button" aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open} aria-controls="section-menu" onClick={() => setOpen(!open)}>
          {open ? <FiX /> : <FiMenu />} <span>Menu</span></button>
      </div>
    </div>
    {open && <nav id="section-menu" className="n-index" aria-label="Mobile navigation">{links}</nav>}
    <motion.div className="n-progress" style={{ scaleX: missionProgress }} />
  </header>;
}

function Intro({ paused }) {
  const reduced = usePrefersReducedMotion();
  return <section className="n-hero" id="home">
    <div className="n-hero-grid n-wrap">
      <motion.div className="n-hero-copy" initial={reduced || paused ? false : { opacity: 0.85, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <div className="n-kicker"><span className="n-line" /> 01 / SYSTEMS BLUEPRINT</div>
        <h1>Suresh<br /><span>Shingade</span></h1>
        <p className="n-role">Aspiring Software Developer · BCA Final-Year Student</p>
        <p className="n-intro">Building web apps and APIs with practical debugging discipline with electronics repair as side hobby.</p>
        <div className="n-actions">
          <a className="n-button primary" href="#projects" onClick={uiClick}>Explore Projects <FiArrowUpRight /></a>
          <a className="n-button" href={resume} download><FiDownload /> Download Resume</a>
        </div>
      </motion.div>
      <Suspense fallback={<div className="n-hero-scene"><div className="scene-fallback"><i /><i /><i /></div></div>}>
        <HeroTelemetry paused={paused} OrbitalScene={OrbitalScene} />
      </Suspense>
    </div>
    <div className="n-hero-bottom n-wrap"><a href="#projects" onClick={uiClick}><span className="down-ring"><FiArrowDown /></span> Scroll to explore</a>
      <span>SOFTWARE ENGINEERING <b> / </b> PUNE, INDIA</span></div>
  </section>;
}

const launchKey = "systems-blueprint-launched";
function hasLaunched() {
  try { return window.sessionStorage.getItem(launchKey) === "yes"; } catch { return false; }
}

export default function Portfolio() {
  const reduced = usePrefersReducedMotion();
  const [launched, setLaunched] = useState(hasLaunched);
  const [soundOn, setSoundOn] = useState(initialSound);
  const [volume, updateVolume] = useState(getVolume);
  const [playback, setPlayback] = useState(() => launched ? "playing" : "locked");
  const [motionOptIn, setMotionOptIn] = useState(() => launched && reduced);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [toast, setToast] = useState("");
  const timer = useRef(null);
  const contactRef = useRef(null);
  const [inOutro, setInOutro] = useState(false);
  const { scrollYProgress: outroProgress } = useScroll({
    target: contactRef, offset: ["start end", "end end"],
  });
  const paused = playback !== "playing" || (reduced && !motionOptIn);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 65, damping: 24, restDelta: 0.001 });
  const missionProgress = paused || reduced ? scrollYProgress : smoothProgress;
  function launch() {
    try { unlockAndPlayLaunch(); } catch { /* Launch works without audio. */ }
    setAmbientPaused(document.hidden);
    startAmbientMusic();
    try { window.sessionStorage.setItem(launchKey, "yes"); } catch { /* Session storage can be unavailable. */ }
    setLaunched(true);
    setMotionOptIn(reduced);
    setPlayback("playing");
  }
  function toggleSound() {
    const next = !soundOn;
    try { setSoundEnabled(next); } catch { /* Sound is optional. */ }
    setSoundOn(next);
    updateVolume(getVolume());
    if (next) uiClick();
  }
  function changeVolume(next) {
    const wasMuted = !isSoundEnabled();
    setVolume(next);
    const enabled = isSoundEnabled();
    setSoundOn(enabled);
    updateVolume(getVolume());
    if (wasMuted && enabled) uiClick();
  }
  useEffect(() => {
    if (!launched) return;
    const syncVisibility = () => setAmbientPaused(paused || document.hidden);
    syncVisibility();
    startAmbientMusic();
    document.addEventListener("visibilitychange", syncVisibility);
    // Restored sessions need a fresh browser gesture before audio can run.
    const unlock = () => unlockAudio();
    document.addEventListener("pointerdown", unlock, { once: true });
    document.addEventListener("keydown", unlock, { once: true });
    return () => {
      document.removeEventListener("visibilitychange", syncVisibility);
      document.removeEventListener("pointerdown", unlock);
      document.removeEventListener("keydown", unlock);
    };
  }, [launched, paused]);
  useEffect(() => () => disposeAudio(), []);
  useEffect(() => {
    const element = contactRef.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => setInOutro(entry.isIntersecting));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    const onKey = (event) => {
      const target = event.target;
      const editing = target instanceof HTMLElement && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName));
      const shortcut = (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k";
      const slash = event.key === "/" && !editing && !event.ctrlKey && !event.metaKey && !event.altKey;
      if ((!shortcut && !slash) || event.repeat || event.defaultPrevented) return;
      if (document.querySelector("dialog[open]")) return;
      event.preventDefault(); uiClick(); setPaletteOpen(true);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  function notify(message) {
    setToast(message); window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setToast(""), 2800);
  }
  async function copyEmail() {
    uiClick();
    try { await navigator.clipboard.writeText(email); notify("Email copied to clipboard"); }
    catch {
      const field = document.createElement("textarea");
      field.value = email; field.style.position = "fixed"; field.style.opacity = "0";
      document.body.appendChild(field); field.select();
      let copied;
      try { copied = document.execCommand("copy"); } catch { copied = false; } finally { field.remove(); }
      notify(copied ? "Email copied to clipboard" : "Could not copy email");
    }
  }
  function executeCommand(command) {
    if (command.id !== "email") uiClick();
    setPaletteOpen(false);
    if (command.kind === "section") window.location.hash = command.id;
    else if (command.id === "email") void copyEmail();
    else if (command.id === "resume") {
      const link = document.createElement("a"); link.href = resume; link.download = ""; link.click();
    } else if (command.url) window.open(command.url, "_blank", "noopener,noreferrer");
  }
  return <div className="portfolio-root">
    <NightSky paused={paused} inOutro={inOutro} outroProgress={outroProgress} missionProgress={missionProgress} />
    <StationCursor paused={paused} /><a className="n-skip" href="#main-content">Skip to content</a>
    <Header paused={paused} reduced={reduced} missionProgress={missionProgress} soundOn={soundOn} volume={volume}
      onSoundToggle={toggleSound} onVolumeChange={changeVolume}
      onMotionToggle={() => { if (!launched) return; setMotionOptIn(reduced && paused); setPlayback(paused ? "playing" : "paused"); }}
      onOpenCommands={() => { uiClick(); setPaletteOpen(true); }} />
    <main id="main-content"><Intro paused={paused} /><ProjectsSection /><JourneySection paused={paused} /><ToolkitSection /><EducationSection />
      <ContactSection onCopy={copyEmail} onNavigate={uiClick} sectionRef={contactRef} outroProgress={outroProgress} paused={paused} /></main>
    {paletteOpen && <CommandPalette onClose={() => setPaletteOpen(false)} onExecute={executeCommand} />}
    {!launched && <BootGate onLaunch={launch} />}
    <div className={"command-toast" + (toast ? " visible" : "")} role="status">{toast}</div>
  </div>;
}
