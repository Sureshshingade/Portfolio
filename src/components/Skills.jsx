import "../styles/Skills.css";
import {
  FaCode,
  FaLaptopCode,
  FaDatabase,
  FaTools,
  FaPalette,
  FaWrench,
} from "react-icons/fa";

const skillGroups = [
  {
    title: "Programming",
    icon: FaCode,
    skills: [
      { name: "Python", level: "Basic / actively improving" },
      { name: "Java", level: "Learning fundamentals" },
      { name: "JavaScript", level: "Basic / using in projects" },
      { name: "C", level: "Basic" },
    ],
  },

  {
    title: "Web Development",
    icon: FaLaptopCode,
    skills: [
      { name: "HTML5", level: "Practical working knowledge" },
      { name: "CSS", level: "Practical working knowledge" },
      { name: "React", level: "Currently learning" },
      { name: "Vite", level: "Using in projects" },
      { name: "Flask", level: "Learning through MyTube" },
      { name: "Fetch API", level: "Used in MyTube" },
    ],
  },

  {
    title: "Database",
    icon: FaDatabase,
    skills: [
      { name: "SQL", level: "Basic" },
      { name: "MySQL", level: "Learning / practicing" },
      { name: "DBMS", level: "Academic knowledge" },
    ],
  },

  {
    title: "Tools & Development",
    icon: FaTools,
    skills: [
      { name: "Git", level: "Actively using" },
      { name: "GitHub", level: "Actively using" },
      { name: "VS Code", level: "Regularly using" },
      { name: "Android Studio", level: "Learning through projects" },
      { name: "XML", level: "Basic Android development" },
    ],
  },

  {
    title: "Technical Skills",
    icon: FaWrench,
    skills: [
      { name: "Technical Troubleshooting", level: "Practical experience" },
      { name: "Hardware Diagnostics", level: "Practical experience" },
      { name: "Electronics Repair", level: "Practical experience" },
      { name: "PCB Soldering", level: "Practical experience" },
      { name: "Mobile Repair", level: "Practical experience" },
    ],
  },

  {
    title: "Creative (Hobby)",
    icon: FaPalette,
    skills: [
      { name: "Photoshop", level: "Currently learning" },
      { name: "Premiere Pro", level: "Currently learning" },
      { name: "After Effects", level: "Currently learning" },
    ],
  },
];

function Skills() {
  return (
    <section className="skills" id="skills">
      <div className="section-title">
        <h2>Skills</h2>
        <p>
          An honest overview of my current technical skills and learning
          journey.
        </p>
      </div>

      <div className="skills-grid">
        {skillGroups.map((group) => {
          const Icon = group.icon;

          return (
            <div className="skill-card" key={group.title}>
              <div className="skill-card-header">
                <Icon className="skill-icon" />
                <h3>{group.title}</h3>
              </div>

              <ul className="skill-list">
                {group.skills.map((skill) => (
                  <li key={skill.name}>
                    <span className="skill-name">{skill.name}</span>
                    <span className="skill-level">{skill.level}</span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>

      <p className="skills-note">
        My skills are continuously developing through coursework, self-learning,
        and practical projects. The labels reflect my current level rather than
        artificial percentage scores.
      </p>
    </section>
  );
}

export default Skills;