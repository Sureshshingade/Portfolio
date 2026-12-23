export default function HeroTelemetry({ paused, OrbitalScene }) {
  return <div className="n-hero-visual">
    <div className="n-hero-scene">
      <div className="scene-halo" />
      <OrbitalScene paused={paused} />
      <div className="scene-label top"><i /> LIVE 3D SCENE</div>
      <div className="scene-label bottom">MOVE CURSOR TO EXPLORE / 01</div>
    </div>
  </div>;
}
