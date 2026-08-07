import "../styles/Skills.css";
import {
  FaCode,
  FaLaptopCode,
  FaDatabase,
  FaTools,
  FaPalette,
} from "react-icons/fa";

const skillGroups = [
  {
    title: "Programming",
    icon: FaCode,
    skills: [
      { name: "Python", level: "Comfortable with basics" },
      { name: "Java", level: "Learning fundamentals" },
      { name: "JavaScript", level: "Learning & using in projects" },
    ],
  },
  {
    title: "Web Development",
    icon: FaLaptopCode,
    skills: [
      { name: "HTML", level: "Practical working knowledge" },
      { name: "CSS", level: "Practical working knowledge" },
      { name: "React", level: "Currently learning" },
      { name: "Vite", level: "Using in projects" },
    ],
  },
  {
    title: "Database & Backend",
    icon: FaDatabase,
    skills: [
      { name: "MySQL", level: "Learning through projects" },
    ],
  },
  {
    title: "Tools",
    icon: FaTools,
    skills: [
      { name: "Git", level: "Actively using" },
      { name: "GitHub", level: "Actively using" },
      { name: "VS Code", level: "Daily driver" },
      { name: "Android Studio", level: "Learning through MyTube" },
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
        <p>Honest overview of what I know and what I am currently learning.</p>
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
        These labels describe my current level honestly. No fake percentages —
        I share exactly where I am and what I am working on next.
      </p>
    </section>
  );
}

export default Skills;
