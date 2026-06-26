// import "../css/Projects.css";

// function Projects() {
//   return (
//     <section id="projects">
//       <h2>My Projects</h2>
//       <p>Projects will be displayed here.</p>
//     </section>
//   );
// }

// export default Projects;
import "../css/Projects.css";

const projects = [
  {
    title: "Personal Portfolio",
    description:
      "A modern responsive portfolio website built using React and CSS.",
    tech: "React • CSS • JavaScript",
    image: "https://via.placeholder.com/400x220",
    github: "#",
    live: "#",
  },
  {
    title: "Shopping Website",
    description:
      "E-commerce website with Add to Cart, Stock Management and Search.",
    tech: "React • Bootstrap",
    image: "https://via.placeholder.com/400x220",
    github: "#",
    live: "#",
  },
  {
    title: "Student Registration",
    description:
      "Student Registration Form with complete React validations.",
    tech: "React • JavaScript",
    image: "https://via.placeholder.com/400x220",
    github: "#",
    live: "#",
  },
  {
    title: "Weather App",
    description:
      "Weather application using API integration with live temperature updates.",
    tech: "React • API",
    image: "https://via.placeholder.com/400x220",
    github: "#",
    live: "#",
  },
];

function Projects() {
  return (
    <section className="projects" id="projects">
      <h2>My Projects</h2>

      <div className="project-grid">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <img src={project.image} alt={project.title} />

            <div className="project-content">
              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <span>{project.tech}</span>

              <div className="buttons">
                <a href={project.github} target="_blank" rel="noreferrer">
                  GitHub
                </a>

                <a href={project.live} target="_blank" rel="noreferrer">
                  Live Demo
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;