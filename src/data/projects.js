import portfolio from "../assets/projects/portfolio.png";
import mytube from "../assets/projects/mytube.png";
import android from "../assets/projects/android.png";



const projects = [
  {
    id: 1,
    title: "Personal Portfolio",
    description:
      "A responsive personal portfolio built with React to showcase my projects, technical skills, and development journey.",
    tech: ["React", "Vite", "HTML", "CSS", "JavaScript"],
    status: "In Progress",
    github: "https://github.com/Sureshshingade/Portfolio",
    image: portfolio
  },


    {
  id: 2,
  title: "MyTube Web",
  description:
    "A YouTube-inspired full-stack web application currently under development using HTML, CSS, JavaScript, Python, and Flask.",
  tech: ["HTML", "CSS", "JavaScript", "Python", "Flask"],
  status: "In Progress",
  github: "https://github.com/Sureshshingade/mytube-flask",
  image: mytube
},


{
  id: 3,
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