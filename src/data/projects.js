import puzzle from "../assets/projects/8puzzel.png";
import portfolio from "../assets/projects/portfolio.png";
import mytube from "../assets/projects/mytube.png";
import android from "../assets/projects/android.png";

const projects = [
  {
    id: 1,
    title: "8-Puzzle Game",
    description:
      "An interactive 8-Puzzle brain trainer built with React, featuring solvable random puzzles, custom puzzle creation, move tracking, timer-based gameplay, and win detection.",
    tech: ["React", "JavaScript", "CSS", "Vite"],
    status: "Completed",
    github: "https://github.com/Sureshshingade/8-puzzel",
    image: puzzle
  },

  {
    id: 2,
    title: "Personal Portfolio",
    description:
      "A responsive personal portfolio built with React to showcase my projects, technical skills, and development journey.",
    tech: ["React", "Vite", "HTML", "CSS", "JavaScript"],
    status: "In Progress",
    github: "https://github.com/Sureshshingade/Portfolio",
    image: portfolio
  },

  {
    id: 3,
    title: "MyTube Web",
    description:
      "A YouTube-inspired full-stack web application currently under development using HTML, CSS, JavaScript, Python, and Flask.",
    tech: ["HTML", "CSS", "JavaScript", "Python", "Flask"],
    status: "In Progress",
    github: "https://github.com/Sureshshingade/mytube-flask",
    image: mytube
  },

  {
    id: 4,
    title: "MyTube Android",
    description:
      "An Android application being developed with Java and Android Studio to build practical Android development skills.",
    tech: ["Java", "XML", "Android Studio"],
    status: "Learning",
    github: "https://github.com/Sureshshingade/mytube-android",
    image: android
  }
];

export default projects;