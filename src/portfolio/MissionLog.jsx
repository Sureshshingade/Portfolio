import { useRef } from "react";
import { motion, useScroll } from "framer-motion";
import usePrefersReducedMotion from "./usePrefersReducedMotion";

export function MissionPath({ children, paused }) {
  const ref = useRef(null);
  const reduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 30%"] });
  return <div className="mission-path" ref={ref}>
    <div className="mission-track" aria-hidden="true">
      <motion.div className="mission-fill" style={{ scaleY: reduced || paused ? 1 : scrollYProgress }} />
    </div>
    {children}
  </div>;
}

export function MissionCard({ children, paused }) {
  const reduced = usePrefersReducedMotion();
  return <motion.article className="mission-card"
    initial={reduced || paused ? false : { opacity: 0.75, y: 12 }}
    whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }}
    transition={{ duration: reduced || paused ? 0 : 0.45 }}>
    {children}
  </motion.article>;
}

export function MissionDetails({ note }) {
  return <dl className="mission-details">
    {["Stack / focus", "Example challenge", "Approach"].map((label, index) =>
      <div key={label}><dt>{label}</dt><dd>{note[index]}</dd></div>)}
  </dl>;
}
