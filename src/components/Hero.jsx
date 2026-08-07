import "../styles/Hero.css";
import profile from "../assets/images/profile.png";

function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-left">

        <p className="subtitle">
  BCA Student | Full Stack Development Journey
</p>

        <h1>
          Hi, I'm <span>Suresh</span>
        </h1>

       <h2>
  Aspiring Full Stack Developer
</h2>

        <p className="description">
  I'm a BCA student focused on becoming a
  <strong> Java & Python Full Stack Developer</strong>.
  I'm building real-world projects while strengthening my
  programming and problem-solving skills.
  Creative editing with
  <strong> Photoshop, Premiere Pro, and After Effects</strong>
  is one of my hobbies.
</p>

        <div className="hero-buttons">
          <a href="#projects" className="primary-btn">
  View Projects
</a>

          <a
  href="/clSuresh_Shingade_Resume.docx"
  download
  className="secondary-btn"
>
  Download Resume
</a>
        </div>

      </div>

      <div className="hero-right">

        <div className="image-circle">

          <img src={profile} alt="Suresh" />

        </div>

      </div>

    </section>
  );
}

export default Hero;