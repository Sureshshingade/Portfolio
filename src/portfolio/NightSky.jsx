import { useEffect, useRef } from "react";
import { motion, useTransform } from "framer-motion";

function randomSource(seed) {
  return () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

const wrap = (value, size) => ((value % size) + size) % size;
const fragments = ["Python", "SQL", "API", "{ }", "</>", "0101", "=>", "[]"];

export default function NightSky({ paused, inOutro, outroProgress, missionProgress }) {
  const skyRef = useRef(null);
  const trailRef = useRef(null);
  const pausedRef = useRef(paused);
  const outroRef = useRef(inOutro);
  const restartRef = useRef(null);
  const darkness = useTransform(missionProgress, [0, 0.25, 0.55, 0.8, 1], [0, 0.06, 0.22, 0.55, 1]);
  const haze = useTransform(missionProgress, [0, 0.35, 0.75, 1], [0, 0.12, 0.2, 0]);
  useEffect(() => {
    const sky = skyRef.current;
    const trail = trailRef.current;
    const ctx = sky.getContext("2d");
    const ink = trail.getContext("2d");
    if (!ctx || !ink) return;
    let width = 0, height = 0, ratio = 1, frame = 0, previous = 0, elapsed = 0;
    let normalDrift = 0, outroDrift = 0, outroMix = 0;
    let layers = [], dust = [], meteors = [], particles = [];
    let nextMeteor = 2.5, nextShower = 38, lastEmit = 0, lastPointer = null;
    let targetX = 0, targetY = 0, pointerX = 0, pointerY = 0, scroll = 0;
    const coarse = window.matchMedia("(pointer: coarse)");
    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      ratio = Math.min(window.devicePixelRatio || 1, 1.35);
      for (const canvas of [sky, trail]) {
        canvas.width = Math.round(width * ratio);
        canvas.height = Math.round(height * ratio);
      }
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ink.setTransform(ratio, 0, 0, ratio, 0, 0);
      const random = randomSource(4187);
      layers = [0, 1, 2].map((depth) => {
        const tile = document.createElement("canvas");
        tile.width = Math.round(width * ratio);
        tile.height = Math.round(height * ratio);
        const paint = tile.getContext("2d");
        paint.scale(ratio, ratio);
        const twinkles = [];
        const count = Math.round(width * height / [590, 1600, 5500][depth]);
        for (let i = 0; i < count; i++) {
          const x = random() * width;
          let y = random() * height;
          if (depth === 0 && i % 3 === 0) {
            y = wrap(height * (0.75 - 0.48 * x / width) + (random() + random() - 1) * height * 0.25, height);
          }
          const radius = [0.25 + random() * 0.4, 0.55 + random() * 0.55, 0.9 + random() * 0.65][depth];
          const alpha = [0.12 + random() * 0.20, 0.20 + random() * 0.25, 0.38 + random() * 0.28][depth];
          paint.fillStyle = "rgba(190,211,232," + alpha + ")";
          paint.beginPath(); paint.arc(x, y, radius, 0, Math.PI * 2); paint.fill();
          if (depth === 2 && i % 2 === 0) twinkles.push({ x, y, radius: radius * 2.4, phase: random() * 6.28 });
        }
        return { tile, twinkles, speed: [0.65, 1.7, 3.2][depth], parallax: [2, 6, 13][depth] };
      });
      dust = Array.from({ length: coarse.matches ? 22 : 42 }, () => ({
        x: random() * width, y: random() * height, phase: random() * 6.28, size: 0.6 + random() * 1.1,
      }));
    };
    const spawn = (direction = Math.random() > 0.25 ? 1 : -1, offset = 0) => {
      const speed = (width < 700 ? 290 : 510) + Math.random() * (width < 700 ? 160 : 320);
      const angle = 0.24 + Math.random() * 0.38;
      meteors.push({
        x: direction > 0 ? -90 + Math.random() * width * 0.35 : width + 90 - Math.random() * width * 0.35,
        y: height * (0.02 + Math.random() * 0.55),
        vx: direction * Math.cos(angle) * speed, vy: Math.sin(angle) * speed,
        length: 100 + Math.random() * 150, start: elapsed + offset, life: 1.5 + Math.random() * 1.1,
      });
    };
    const move = (event) => {
      if (pausedRef.current || event.pointerType === "touch") return;
      targetX = (event.clientX / width - 0.5) * 2;
      targetY = (event.clientY / height - 0.5) * 2;
      const now = performance.now();
      if (!lastPointer) { lastPointer = { x: event.clientX, y: event.clientY }; return; }
      const dx = event.clientX - lastPointer.x, dy = event.clientY - lastPointer.y;
      const distance = Math.hypot(dx, dy);
      if (distance < 3 || now - lastEmit < 28) return;
      lastEmit = now;
      lastPointer = { x: event.clientX, y: event.clientY };
      const count = Math.min(3, 1 + Math.floor(distance / 28));
      for (let i = 0; i < count; i++) {
        const fraction = (i + 1) / count;
        particles.push({
          x: event.clientX - dx * fraction + (Math.random() - 0.5) * 8,
          y: event.clientY - dy * fraction + (Math.random() - 0.5) * 8,
          vx: -dx * 0.45 + (Math.random() - 0.5) * 14,
          vy: -dy * 0.45 + (Math.random() - 0.5) * 14,
          start: elapsed, life: 0.65 + Math.random() * 0.45,
          text: fragments[Math.floor(Math.random() * fragments.length)], size: 10 + Math.random() * 3,
        });
      }
      if (particles.length > 55) particles = particles.slice(-55);
    };
    const leave = (event) => {
      if (!event.relatedTarget) { lastPointer = null; targetX = 0; targetY = 0; }
    };
    const draw = (time) => {
      frame = 0;
      if (document.hidden) return;
      if (!previous || time - previous >= 32) {
        const dt = previous ? Math.min((time - previous) / 1000, 0.08) : 0;
        previous = time;
        const targetMix = outroRef.current ? (pausedRef.current ? 1 : Math.min(1, 0.2 + outroProgress.get() * 1.5)) : 0;
        outroMix = pausedRef.current ? targetMix : outroMix + (targetMix - outroMix) * (1 - Math.exp(-dt * 3));
        if (!pausedRef.current) {
          elapsed += dt;
          normalDrift += dt * (1 - outroMix);
          outroDrift += dt * outroMix;
          pointerX += (targetX - pointerX) * 0.06;
          pointerY += (targetY - pointerY) * 0.06;
          scroll = Math.sin(window.scrollY * 0.0008);
        }
        ctx.clearRect(0, 0, width, height);
        layers.forEach(({ tile, twinkles, speed, parallax }) => {
          const ox = wrap(normalDrift * speed + (pointerX + scroll) * parallax * (1 - outroMix), width);
          // Canvas tiles move opposite their offset, so subtracting produces downward travel.
          const oy = wrap(normalDrift * speed * 0.36 - outroDrift * (2 + speed * 2)
            + (pointerY + scroll) * parallax * (1 - outroMix), height);
          for (const x of [-ox, width - ox]) for (const y of [-oy, height - oy]) {
            ctx.drawImage(tile, x, y, width, height);
          }
          for (const star of twinkles) {
            const x = wrap(star.x - ox, width), y = wrap(star.y - oy, height);
            const alpha = 0.025 + (Math.sin(elapsed * 1.1 + star.phase) + 1) * 0.045;
            const glow = ctx.createRadialGradient(x, y, 0, x, y, star.radius * 2);
            glow.addColorStop(0, "rgba(190,218,245," + alpha + ")");
            glow.addColorStop(1, "rgba(190,218,245,0)");
            ctx.fillStyle = glow; ctx.fillRect(x - star.radius * 2, y - star.radius * 2, star.radius * 4, star.radius * 4);
          }
        });
        for (const mote of dust) {
          const x = wrap(mote.x + normalDrift * 1.9 + Math.sin(elapsed * 0.2 + mote.phase) * 12 + pointerX * 18, width);
          const y = wrap(mote.y + normalDrift * 0.7 + outroDrift * 7 + Math.cos(elapsed * 0.18 + mote.phase) * 9 + pointerY * 18, height);
          ctx.fillStyle = "rgba(161,190,219," + (0.06 + (Math.sin(elapsed * 0.6 + mote.phase) + 1) * 0.045) + ")";
          ctx.beginPath(); ctx.arc(x, y, mote.size, 0, Math.PI * 2); ctx.fill();
        }
        if (!pausedRef.current && elapsed >= nextMeteor) { spawn(); nextMeteor = elapsed + 2 + Math.random() * 4; }
        if (!pausedRef.current && elapsed >= nextShower) {
          const direction = Math.random() > 0.3 ? 1 : -1;
          for (let i = 0; i < 4; i++) spawn(direction, i * 0.24 + Math.random() * 0.2);
          nextShower = elapsed + 40 + Math.random() * 40;
        }
        meteors = meteors.filter((meteor) => elapsed - meteor.start < meteor.life);
        for (const meteor of meteors) {
          const age = elapsed - meteor.start;
          if (age < 0) continue;
          const x = meteor.x + meteor.vx * age, y = meteor.y + meteor.vy * age;
          const speed = Math.hypot(meteor.vx, meteor.vy);
          const tx = x - meteor.vx / speed * meteor.length, ty = y - meteor.vy / speed * meteor.length;
          const alpha = Math.min(1, age * 8, (meteor.life - age) * 2) * 0.85 * (1 - outroMix);
          const tail = ctx.createLinearGradient(tx, ty, x, y);
          tail.addColorStop(0, "rgba(139,179,218,0)");
          tail.addColorStop(0.75, "rgba(171,202,229," + alpha * 0.42 + ")");
          tail.addColorStop(1, "rgba(237,246,255," + alpha + ")");
          ctx.strokeStyle = tail; ctx.lineWidth = 1.5;
          ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(x, y); ctx.stroke();
          const head = ctx.createRadialGradient(x, y, 0, x, y, 5);
          head.addColorStop(0, "rgba(238,248,255," + alpha * 0.7 + ")");
          head.addColorStop(1, "rgba(145,195,240,0)");
          ctx.fillStyle = head; ctx.fillRect(x - 5, y - 5, 10, 10);
        }
        ink.clearRect(0, 0, width, height);
        particles = particles.filter((particle) => elapsed - particle.start < particle.life);
        for (const particle of particles) {
          const age = elapsed - particle.start;
          if (!pausedRef.current) {
            particle.x += particle.vx * dt; particle.y += particle.vy * dt;
            particle.vx *= Math.exp(-dt * 2); particle.vy *= Math.exp(-dt * 2);
          }
          ink.font = particle.size + "px monospace";
          ink.fillStyle = "rgba(181,218,238," + (1 - age / particle.life) * 0.7 + ")";
          ink.fillText(particle.text, particle.x, particle.y);
        }
      }
      if (!pausedRef.current) frame = requestAnimationFrame(draw);
    };
    const restart = () => {
      cancelAnimationFrame(frame); previous = 0; frame = 0;
      if (!document.hidden) frame = requestAnimationFrame(draw);
    };
    restartRef.current = restart;
    const onResize = () => { resize(); meteors = []; particles = []; restart(); };
    resize(); restart();
    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerout", leave);
    document.addEventListener("visibilitychange", restart);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerout", leave);
      document.removeEventListener("visibilitychange", restart);
      restartRef.current = null;
    };
  }, [outroProgress]);
  useEffect(() => {
    pausedRef.current = paused;
    restartRef.current?.();
  }, [paused]);
  useEffect(() => {
    outroRef.current = inOutro;
    restartRef.current?.();
  }, [inOutro]);
  return <>
    <div className="sky-atmosphere" aria-hidden="true" />
    <motion.div className="sky-mission-haze" aria-hidden="true" style={{ opacity: haze }} />
    <motion.div className="sky-deep-space" aria-hidden="true" style={{ opacity: darkness }} />
    <canvas ref={skyRef} className="night-sky" aria-hidden="true" />
    <canvas ref={trailRef} className="code-trail" aria-hidden="true" />
  </>;
}
