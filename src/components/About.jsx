import "../styles/About.css";

function About() {
  return (
    <section className="about" id="about">

      <div className="section-title">
        <h2>About Me</h2>
        <p>Get to know me better.</p>
      </div>

      <div className="about-grid">

        <div className="card">
  <h3>👨‍💻 Who I Am</h3>

<p>
  Hello! I'm <strong>Suresh</strong>, a BCA student passionate about software
  development. I'm currently learning the technologies required to become a
  Java & Python Full Stack Developer by building practical projects and
  continuously improving my programming and problem-solving skills.
</p>
</div>

        <div className="card">
  <h3>🎯 Career Goal</h3>

  <p>
    I'm focused on mastering Java, Python, databases, backend development,
    and modern frontend technologies. My aim is to build software that is
    reliable, scalable, and user-friendly.
  </p>
</div>

<div className="card">
  <h3>📚 Current Learning Journey</h3>

  <ul>
    <li>☕ Java - Learning fundamentals</li>
    <li>🐍 Python - Building confidence through practice</li>
    <li>⚛ React - Building this portfolio</li>
    <li>🌐 HTML & CSS - Creating responsive websites</li>
    <li>🔧 Git & GitHub - Version control</li>
    <li>🎨 Photoshop & Premiere Pro - Personal interest</li>
  </ul>
</div>

      </div>

    </section>
  );
}

export default About;