import "../styles/Contact.css";
import { FaEnvelope, FaGithub, FaLinkedin, FaMapMarkerAlt } from "react-icons/fa";

function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="section-title">
        <h2>Let's Connect</h2>

        <p>
          I'm currently building my skills in Java, Python, web development,
          and software development. I'm open to opportunities where I can
          learn, contribute, and grow.
        </p>
      </div>

      <div className="contact-grid">
        <a
          href="mailto:sureshshingade38700@gmail.com"
          className="contact-card"
        >
          <FaEnvelope className="contact-icon" />
          <h3>Email</h3>
          <p>sureshshingade38700@gmail.com</p>
        </a>

        <a
          href="https://github.com/Sureshshingade"
          target="_blank"
          rel="noopener noreferrer"
          className="contact-card"
        >
          <FaGithub className="contact-icon" />
          <h3>GitHub</h3>
          <p>Sureshshingade</p>
        </a>

        <a
          href="https://www.linkedin.com/in/sureshbajrangshingade"
          target="_blank"
          rel="noopener noreferrer"
          className="contact-card"
        >
          <FaLinkedin className="contact-icon" />
          <h3>LinkedIn</h3>
          <p>Connect with me</p>
        </a>

        <div className="contact-card">
          <FaMapMarkerAlt className="contact-icon" />
          <h3>Location</h3>
          <p>Pune, Maharashtra</p>
        </div>
      </div>
    </section>
  );
}

export default Contact;