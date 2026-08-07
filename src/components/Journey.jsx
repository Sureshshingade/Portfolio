import "../styles/Journey.css";

const journey = [
  {
    period: "2024",
    title: "Started BCA",
    text: "Began my degree and started exploring software development.",
  },
  {
    title: "Learned HTML & CSS",
    text: "Started building my first web pages.",
  },
  {
    title: "Started Java Programming",
    text: "Learned fundamentals like syntax, variables, conditions, loops, and methods.",
  },
  {
    title: "Built MyTube",
    text: "Built a YouTube-inspired web app to practice frontend development.",
  },
  {
    title: "Started React",
    text: "Started learning React by building this portfolio.",
  },
  {
    title: "Built Personal Portfolio",
    text: "Applied React and CSS skills to create this site.",
  },
  {
    title: "Started Python Development",
    text: "Building confidence in Python basics through practice.",
  },
  {
    title: "Started Android Development",
    text: "Learning Java and Android Studio through the MyTube Android project.",
  },
];

function Journey() {
  return (
    <section className="journey" id="journey">
      <div className="section-title">
        <h2>Development Journey</h2>
        <p>My path so far, and where I am heading next.</p>
      </div>

      <div className="timeline">
        {journey.map((step, index) => (
          <div className="timeline-item" key={index}>
            <div className="timeline-dot"></div>
            {step.period && <span className="timeline-period">{step.period}</span>}
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </div>
        ))}

        <div className="timeline-item current">
          <div className="timeline-dot"></div>
          <span className="timeline-period">Current</span>
          <h3>Building Practical Projects</h3>
          <p>
            Improving Java and Python while learning full-stack development.
          </p>
        </div>

        <div className="timeline-item future">
          <div className="timeline-dot"></div>
          <span className="timeline-period">Future Goals</span>
          <h3>Full-Stack Development</h3>
          <p>
            Spring Boot, REST APIs, MySQL, Python backend frameworks, and
            complete full-stack applications.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Journey;
