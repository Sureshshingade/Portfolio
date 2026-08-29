import "../styles/Projects.css";
import projects from "../data/projects";
import { FaGithub, FaArrowUpRightFromSquare } from "react-icons/fa6";

function Projects() {
  return (
    <section className="projects" id="projects">

      <div className="projects-heading">

        <div className="projects-heading-top">
          <span>02 / SELECTED WORK</span>
          <span>{projects.length} PROJECTS</span>
        </div>

        <div className="projects-heading-main">
          <h2>
            Things I've
            <br />
            <span>built.</span>
          </h2>

          <p>
            A collection of experiments, applications and projects
            documenting my journey through software development.
          </p>
        </div>

      </div>


      <div className="project-list">

        {projects.map((project, index) => (

          <article className="project-showcase" key={project.id}>

            <div className="project-number">
              0{index + 1}
            </div>


            <div className="project-preview">

              <div className="preview-top">
                <span>{project.status}</span>

                <span>
                  {project.tech.slice(0, 2).join(" · ")}
                </span>
              </div>


              <div className="project-image-wrap">

                <img
                  src={project.image}
                  alt={project.title}
                />

                <div className="image-overlay">
                  <span>VIEW PROJECT</span>
                  <span className="overlay-arrow">↗</span>
                </div>

              </div>

            </div>


            <div className="project-info">

              <div className="project-title-area">

                <h3>{project.title}</h3>

                <span className="project-type">
                  PROJECT / 0{index + 1}
                </span>

              </div>


              <p className="project-description">
                {project.description}
              </p>


              <div className="project-bottom">

                <div className="tech-stack">

                  {project.tech.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}

                </div>


                <div className="project-actions">

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-action"
                  >
                    <FaGithub />
                    GitHub
                  </a>

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-action project-action-primary"
                  >
                    View
                    <FaArrowUpRightFromSquare />
                  </a>

                </div>

              </div>

            </div>

          </article>

        ))}

      </div>

    </section>
  );
}

export default Projects;