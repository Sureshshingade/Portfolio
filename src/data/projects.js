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
    github: "#",
    image: portfolio
  },


    {
  id: 2,
  title: "MyTube Web",
  description: "...",
  tech: ["HTML","CSS","JavaScript"],
  status: "Completed",
  github: "#",
  image: mytube
},


    {
  id: 3,
  title: "MyTube Android",
  description: "...",
  tech: ["Java","Android Studio"],
  status: "Learning",
  github: "#",
  image: android
}
];

export default projects;