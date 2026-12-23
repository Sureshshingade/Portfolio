import { useEffect, useRef } from "react";
import { FiPlay } from "react-icons/fi";

export default function BootGate({ onLaunch }) {
  const dialog = useRef(null);
  const launch = useRef(null);
  useEffect(() => {
    const element = dialog.current;
    if (!element.open) element.showModal();
    launch.current?.focus();
  }, []);
  return <dialog className="boot-gate" ref={dialog} aria-labelledby="boot-title"
    onCancel={(event) => event.preventDefault()}>
    <div className="boot-head"><span className="boot-indicator" /> MISSION CONTROL / BOOT</div>
    <h2 id="boot-title">Systems blueprint</h2>
    <div className="boot-log" aria-label="Boot status">
      <p><span>01</span> Suresh Shingade · BCA Final Year</p>
      <p><span>02</span> Tech-E20 · FastAPI/MySQL</p>
      <p><span>03</span> Orbital telemetry: STANDBY</p>
    </div>
    <button ref={launch} className="n-button primary boot-launch" type="button" onClick={onLaunch}>
      <FiPlay /> Launch Portfolio
    </button>
  </dialog>;
}
