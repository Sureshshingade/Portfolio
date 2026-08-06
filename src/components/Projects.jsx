import "../styles/Projects.css";
import projects from "../data/projects";
import { FaGithub } from "react-icons/fa";

function Projects() {
  return (
    <section className="projects" id="projects">

      <div className="section-title">
        <h2>Featured Projects</h2>

<p>
  A collection of projects showcasing my learning journey in
  web development, Java, and Android application development.
</p>
      </div>

      <div className="project-grid">

        {projects.map((project) => (

          <div className="project-card" key={project.id}>

            <div className="project-image">

    <img
        src={project.image}
        alt={project.title}
    />

</div>

            <div className="project-content">

              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <div className="tech-stack">

                {project.tech.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}

                <div className="project-status">
  {project.status}
</div>

              </div>

              <a
  className="github-btn"
  href={project.github}
  target="_blank"
  rel="noopener noreferrer"
>
  <FaGithub />
  <span>View on GitHub</span>
</a>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Projects;