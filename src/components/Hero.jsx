import "../styles/Hero.css";
import profile from "../assets/images/profile.png";

function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-top">
        <span>PORTFOLIO / 2026</span>
        <span>PUNE, INDIA</span>
      </div>

      <div className="hero-main">

        <div className="hero-content">

          <p className="hero-eyebrow">
            BCA STUDENT · FULL STACK DEVELOPER
          </p>

          <h1>
            <span className="hero-title-solid">SURESH</span>
            <span className="hero-title-outline">SHINGADE</span>
          </h1>

          <div className="hero-bottom">

            <p className="hero-description">
              I build web and software experiences with
              <strong> Python, React , FastApi and SQL.</strong>
              Currently learning, building and turning ideas into real projects.
            </p>

            <div className="hero-actions">
              <a href="#projects" className="hero-link primary-link">
                <span>Explore my work</span>
                <span className="arrow">↗</span>
              </a>

              <a
                href="/resume_sureshbs.docx"
                download
                className="hero-link secondary-link"
              >
                <span>Resume</span>
                <span className="arrow">↓</span>
              </a>
            </div>

          </div>

        </div>

        <div className="hero-visual">

          <div className="image-frame">

            <div className="image-label">
              <span>01</span>
              <span>DEVELOPER</span>
            </div>

            <img src={profile} alt="Suresh" />

            <div className="image-caption">
              <span>BUILD</span>
              <span>CREATE</span>
              <span>LEARN</span>
            </div>

          </div>

          <div className="hero-orbit">
            SCROLL TO EXPLORE ↓
          </div>

        </div>

      </div>

      <div className="hero-footer">
        <span>JAVA × PYTHON × REACT</span>
        <span>SCROLL ↓</span>
      </div>

    </section>
  );
}

export default Hero;