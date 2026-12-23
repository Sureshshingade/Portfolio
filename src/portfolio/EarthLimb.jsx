import { useId } from "react";

const limb = "M-10 188 Q600 -65 1210 188 L1210 380 L-10 380 Z";
const rim = "M-10 188 Q600 -65 1210 188";
const edgeY = (x) => 61.5 + 126.5 * Math.pow((x - 600) / 610, 2);

function makeTerrain() {
  let seed = 1873;
  const random = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  const clouds = Array.from({ length: 95 }, () => {
    const x = random() * 1240 - 20;
    const y = edgeY(x) + 12 + random() * 175;
    const length = 12 + random() * 75;
    const slope = (x - 600) * 0.00068;
    return { d: `M ${x} ${y} q ${length * .45} ${slope * length * .45 - 3 - random() * 5} ${length} ${slope * length}`,
      opacity: .035 + random() * .095, width: 1 + random() * 3 };
  });
  const lights = [];
  for (let cluster = 0; cluster < 24; cluster++) {
    const x = 30 + random() * 1140;
    const y = edgeY(x) + 30 + random() * 125;
    for (let point = 0; point < 22; point++) {
      const dx = (random() + random() - 1) * 24;
      const dy = (random() + random() - 1) * 11;
      lights.push({ x: x + dx, y: y + dy + dx * (x - 600) * .00065,
        r: .35 + random() * .65, opacity: .18 + random() * .42 });
    }
  }
  return { clouds, lights };
}
const terrain = makeTerrain();

export default function EarthLimb() {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const ref = (name) => `url(#${id}-${name})`;
  return <svg viewBox="0 0 1200 380" preserveAspectRatio="none" aria-hidden="true" className="earth-art">
    <defs>
      <clipPath id={id + "-clip"}><path d={limb} /></clipPath>
      <radialGradient id={id + "-body"} cx="50%" cy="0%" r="95%">
        <stop offset="0" stopColor="#143664" /><stop offset=".26" stopColor="#0b2043" />
        <stop offset=".62" stopColor="#050e24" /><stop offset="1" stopColor="#01030b" />
      </radialGradient>
      <linearGradient id={id + "-rim"} x1="0" x2="1">
        <stop offset="0" stopColor="#1d4ed8" stopOpacity=".3" />
        <stop offset=".5" stopColor="#9bdfff" /><stop offset="1" stopColor="#1d4ed8" stopOpacity=".35" />
      </linearGradient>
      <filter id={id + "-glow"} x="-20%" y="-100%" width="140%" height="300%"><feGaussianBlur stdDeviation="8" /></filter>
      <filter id={id + "-soft"} x="-10%" y="-30%" width="120%" height="160%"><feGaussianBlur stdDeviation="1.6" /></filter>
    </defs>
    <path d={rim} stroke="#38bdf8" strokeWidth="18" opacity=".36" fill="none" filter={ref("glow")} />
    <path d={limb} fill={ref("body")} />
    <g clipPath={ref("clip")}>
      <g fill="none" stroke="#91b8d4" filter={ref("soft")}>
        {terrain.clouds.map((cloud, index) => <path key={index} d={cloud.d} opacity={cloud.opacity} strokeWidth={cloud.width} />)}
      </g>
      <g fill="#f6ce92">
        {terrain.lights.map((light, index) => <circle key={index} cx={light.x} cy={light.y} r={light.r} opacity={light.opacity} />)}
      </g>
      <path d={rim} fill="none" stroke="#38bdf8" strokeWidth="12" opacity=".35" filter={ref("soft")} />
    </g>
    <path d={rim} fill="none" stroke={ref("rim")} strokeWidth="1.8" />
  </svg>;
}
