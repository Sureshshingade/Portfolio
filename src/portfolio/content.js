import tech from "../assets/projects/e20.jpg";
import puzzle from "../assets/projects/8puzzel.png";
import portfolio from "../assets/projects/portfolio.png";

export const projects = [
  {
    name: "Tech-E20", subtitle: "Fuel Station Management System", image: tech,
    stack: ["React", "Vite", "FastAPI", "MySQL", "JWT"],
    overview: "A web-based system for fuel-station operations, connecting a React frontend with a FastAPI backend and MySQL database.",
    github: "https://github.com/Sureshshingade/Tech-E20", live: "https://tech-e20.vercel.app",
    caption: "Tech-E20 staff management interface",
    layers: [
      ["Frontend", "React and Vite provide role-specific interfaces for station operations, inventory and sales."],
      ["Backend", "FastAPI connects the interface to application workflows. JWT supports role-based access."],
      ["Database", "MySQL stores the records used for fuel inventory, tanker deliveries, sales and reconciliation."],
      ["Features", "Role-based access, fuel inventory, tanker deliveries, sales and cash reconciliation."],
    ],
  },
  {
    name: "8-Puzzle Game", subtitle: "Interactive sliding puzzle", image: puzzle,
    stack: ["React", "JavaScript", "Vite"],
    overview: "A sliding-puzzle game with a numbered-tile interface and interactive game logic.",
    github: "https://github.com/Sureshshingade/8-puzzel", caption: "8-Puzzle Game project preview",
  },
  {
    name: "Personal Developer Portfolio", subtitle: "Responsive developer portfolio", image: portfolio,
    stack: ["React", "Vite", "JavaScript", "Framer Motion"],
    overview: "A responsive portfolio showcasing projects, technical skills and the developer profile through reusable sections and interactive motion UI.",
    github: "https://github.com/Sureshshingade/Portfolio", live: "https://portfolio-chi-six-67.vercel.app",
    caption: "Personal Developer Portfolio preview",
  },
];

export const roles = [
  { date: "Jan 2024 – Jul 2024", company: "Amphenol Interconnect India Pvt. Ltd.", role: "Store Assistant",
    location: "Bhosari, Pune", detail: "Coordinated material movement between inventory and assembly lines, maintained material tracking records, and worked with production teams in an aerospace manufacturing environment requiring accuracy, quality and process discipline." },
  { date: "Aug 2023 – Dec 2023", company: "ESBEE Electronics LLP", role: "Repair & Soldering Technician",
    location: "Bhosari, Pune", detail: "Performed PCB soldering and component-level repairs using soldering irons, heat guns, rework stations and multimeters. Diagnosed hardware faults through systematic troubleshooting and repaired components to quality standards." },
];

export const tools = [
  { name: "Languages", items: ["Python", "C", "HTML5", "CSS3"] },
  { name: "Web & Backend", items: ["React", "Vite", "FastAPI", "Flask", "REST APIs"] },
  { name: "Databases & Cloud", items: ["SQL", "MySQL", "PostgreSQL", "Aiven Cloud"] },
  { name: "Tools & Concepts", items: ["Android Studio", "Git", "GitHub", "Vercel", "VS Code", "OOP", "DBMS", "SDLC", "Debugging", "Software Testing"] },
];

export const certifications = [
  ["Qualcomm Academy", "AI Upskilling: Technical Foundations", "Completed · Certificate pending"],
  ["Product Faculty", "AI Product Manager Foundations", "Certification"],
  ["freeCodeCamp", "A2 English for Developers", "Certification"],
];
export const email = "sureshshingade38700@gmail.com";
export const resume = (import.meta.env?.BASE_URL || "/") + "resume12.docx";
export const navigation = [["home", "Home"], ["projects", "Projects"], ["journey", "Journey"], ["toolkit", "Toolkit"], ["education", "Education"], ["contact", "Contact"]];
