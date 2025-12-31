import "./Projects.css";

function Projects() {
  const projects = [
    {
      title: "Quize App",
      description: "A React-based quiz app with dynamic questions and real-time score tracking.",
      link: "https://melodious-pavlova-7f7f46.netlify.app/",
    },
    {
      title: "Travelling App",
      description: "A travel planning app that helps users explore destinations, plan trips, and manage itineraries.",
      link: "https://eclectic-paletas-428a35.netlify.app/",
    },
    {
       title: "Pomodoro App",
      description: "A productivity timer app based on the Pomodoro technique to help users manage time effectively.",
      link: "https://alishba-pomodoro-app.netlify.app/",
    },
  ];

  return (
    <section className="projects" id="projects">
      <h2>My Projects</h2>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <h3>{project.title}</h3>
            <p>{project.description}</p>

            <a
              href={project.link}
              target="_blank"
              rel="noreferrer"
            >
              View Project →
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
