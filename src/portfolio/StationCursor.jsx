import { useEffect } from "react";

const desktop = "(min-width: 901px) and (hover: hover) and (pointer: fine)";
const icon = `<svg viewBox="0 0 48 36" aria-hidden="true" fill="none">
  <g stroke="#8edcff" stroke-width="1.2" stroke-linejoin="round">
    <path d="M13 17h22v3H13z" fill="#416a88"/>
    <path d="M21 12h6v12h-6z" fill="#b7d4e7"/>
    <path d="M22 10h4v16h-4z" fill="#769bb4"/>
    <path d="M9 5h5v11H9zM9 21h5v11H9zM34 5h5v11h-5zM34 21h5v11h-5z" fill="#165784"/>
    <path d="M9 9h5m-5 4h5m-5 12h5m-5 4h5M34 9h5m-5 4h5m-5 12h5m-5 4h5M11.5 5v11m0 5v11M36.5 5v11m0 5v11"/>
    <circle cx="24" cy="18" r="1.5" fill="#e3f8ff"/>
  </g>
</svg>`;

export default function StationCursor({ paused }) {
  useEffect(() => {
    const media = window.matchMedia(desktop);
    const cursor = document.createElement("div");
    cursor.className = "station-cursor";
    cursor.setAttribute("aria-hidden", "true");
    cursor.innerHTML = icon;
    let frame = 0, active = false;
    let x = 0, y = 0, targetX = 0, targetY = 0, angle = 0, targetAngle = 0;
    const root = document.documentElement;
    const place = () => {
      frame = 0;
      const follow = paused ? 1 : 0.48;
      x += (targetX - x) * follow;
      y += (targetY - y) * follow;
      angle += (targetAngle - angle) * (paused ? 1 : 0.22);
      cursor.style.transform = `translate3d(${x}px,${y}px,0) translate(-50%,-50%) rotate(${angle}deg)`;
      targetAngle *= 0.72;
      if (active && (Math.abs(targetX - x) + Math.abs(targetY - y) + Math.abs(angle) + Math.abs(targetAngle) > 0.15)) {
        frame = requestAnimationFrame(place);
      }
    };
    const hide = () => {
      active = false;
      cancelAnimationFrame(frame);
      frame = 0;
      root.classList.remove("iss-cursor-active");
      cursor.remove();
    };
    const move = (event) => {
      if (!media.matches) return;
      const dialog = document.querySelector("dialog[open]");
      const parent = dialog || document.body;
      if (cursor.parentNode !== parent) parent.appendChild(cursor);
      if (!active) {
        x = event.clientX; y = event.clientY;
        targetX = x; targetY = y;
        active = true;
        root.classList.add("iss-cursor-active");
      }
      const dx = event.clientX - targetX, dy = event.clientY - targetY;
      targetX = event.clientX; targetY = event.clientY;
      targetAngle = paused ? 0 : Math.max(-18, Math.min(18, dx * 0.55 + dy * 0.2));
      cursor.classList.toggle("is-interactive", Boolean(event.target.closest?.("a[href], button:not(:disabled), input, select, textarea, summary, [role='button']")));
      if (!frame) frame = requestAnimationFrame(place);
    };
    const syncDialog = () => {
      if (!active) return;
      const parent = document.querySelector("dialog[open]") || document.body;
      if (cursor.parentNode !== parent) parent.appendChild(cursor);
    };
    const observer = new MutationObserver(syncDialog);
    observer.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["open"] });
    const onMedia = () => { if (!media.matches) hide(); };
    window.addEventListener("mousemove", move, { passive: true });
    root.addEventListener("mouseleave", hide);
    window.addEventListener("blur", hide);
    media.addEventListener("change", onMedia);
    return () => {
      hide();
      observer.disconnect();
      window.removeEventListener("mousemove", move);
      root.removeEventListener("mouseleave", hide);
      window.removeEventListener("blur", hide);
      media.removeEventListener("change", onMedia);
    };
  }, [paused]);
  return null;
}
