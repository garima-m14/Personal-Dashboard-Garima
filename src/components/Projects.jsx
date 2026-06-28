// // import "../css/Projects.css";

// // function Projects() {
// //   return (
// //     <section id="projects">
// //       <h2>My Projects</h2>
// //       <p>Projects will be displayed here.</p>
// //     </section>
// //   );
// // }

// // export default Projects;
// import "../css/Projects.css";

// const projects = [
//   {
//     title: "Personal Portfolio",
//     description:
//       "A modern responsive portfolio website built using React and CSS.",
//     tech: "React • CSS • JavaScript",
//     image: "https://via.placeholder.com/400x220",
//     github: "#",
//     live: "#",
//   },
//   {
//     title: "Shopping Website",
//     description:
//       "E-commerce website with Add to Cart, Stock Management and Search.",
//     tech: "React • Bootstrap",
//     image: "https://via.placeholder.com/400x220",
//     github: "#",
//     live: "#",
//   },
//   {
//     title: "Student Registration",
//     description:
//       "Student Registration Form with complete React validations.",
//     tech: "React • JavaScript",
//     image: "https://via.placeholder.com/400x220",
//     github: "#",
//     live: "#",
//   },
//   {
//     title: "Weather App",
//     description:
//       "Weather application using API integration with live temperature updates.",
//     tech: "React • API",
//     image: "https://via.placeholder.com/400x220",
//     github: "#",
//     live: "#",
//   },
// ];

// function Projects() {
//   return (
//     <section className="projects" id="projects">
//       <h2>My Projects</h2>

//       <div className="project-grid">
//         {projects.map((project, index) => (
//           <div className="project-card" key={index}>
//             <img src={project.image} alt={project.title} />

//             <div className="project-content">
//               <h3>{project.title}</h3>

//               <p>{project.description}</p>

//               <span>{project.tech}</span>

//               <div className="buttons">
//                 <a href={project.github} target="_blank" rel="noreferrer">
//                   GitHub
//                 </a>

//                 <a href={project.live} target="_blank" rel="noreferrer">
//                   Live Demo
//                 </a>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// }

// export default Projects;
// import React from "react";
// import "../css/Projects.css";
// import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
// import { motion } from "framer-motion";

// import portfolio from "../assets/portfolio.png";
// import shopping from "../assets/shopping.png";
// import student from "../assets/student.png";
// import weather from "../assets/weather.png";

// const projects = [
//   {
//     title: "Personal Portfolio",
//     image: portfolio,
//     description:
//       "A modern responsive portfolio website built with React, featuring animations, dark theme, and smooth scrolling.",
//     tech: ["React", "CSS", "Framer Motion"],
//     github: "https://github.com/garima-m14/My-Portfolio",
//     live: "#",
//   },
//   {
//     title: "Shopping Website",
//     image: shopping,
//     description:
//       "React shopping application with Add to Cart, Stock Management, Responsive UI and Product Cards.",
//     tech: ["React", "JavaScript", "CSS"],
//     github: "#",
//     live: "#",
//   },
//   {
//     title: "Student Registration Form",
//     image: student,
//     description:
//       "Registration form with complete React validations, reusable components and clean UI.",
//     tech: ["React", "Forms", "Validation"],
//     github: "#",
//     live: "#",
//   },
//   {
//     title: "Weather App",
//     image: weather,
//     description:
//       "Weather application using API integration showing live weather details with a clean interface.",
//     tech: ["React", "API", "CSS"],
//     github: "#",
//     live: "#",
//   },
// ];

// function Projects() {
//   return (
//     <section id="projects" className="projects">

//       <motion.h2
//         initial={{ opacity: 0, y: -60 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.8 }}
//       >
//         My <span>Projects</span>
//       </motion.h2>

//       <div className="project-grid">

//         {projects.map((project, index) => (
//           <motion.div
//             className="project-card"
//             key={index}
//             initial={{ opacity: 0, y: 80 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.5, delay: index * 0.1 }}
//           >
//             <img src={project.image} alt={project.title} />

//             <div className="project-content">

//               <h3>{project.title}</h3>

//               <p>{project.description}</p>

//               <div className="tech-stack">
//                 {project.tech.map((item, i) => (
//                   <span key={i}>{item}</span>
//                 ))}
//               </div>

//               <div className="project-buttons">
//                 <a href={project.github} target="_blank" rel="noreferrer">
//                   <FaGithub /> GitHub
//                 </a>

//                 <a href={project.live} target="_blank" rel="noreferrer">
//                   <FaExternalLinkAlt /> Live Demo
//                 </a>
//               </div>

//             </div>
//           </motion.div>
//         ))}

//       </div>

//     </section>
//   );
// }

// export default Projects;
import React from "react";
import "../css/Projects.css";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import { motion } from "framer-motion";

const projects = [
  {
    title: "Personal Portfolio",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800",
    description:
      "A modern responsive portfolio website built with React, featuring animations, dark theme, and smooth scrolling.",
    tech: ["React", "CSS", "Framer Motion"],
    github: "https://github.com/garima-m14/My-Portfolio",
    live: "#",
  },
  {
    title: "Shopping Website",
    image:
      "https://images.unsplash.com/photo-1556740749-887f6717d7e4?w=800",
    description:
      "React shopping application with Add to Cart, Stock Management, Responsive UI and Product Cards.",
    tech: ["React", "JavaScript", "CSS"],
    github: "#",
    live: "#",
  },
  {
    title: "Student Registration Form",
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800",
    description:
      "Registration form with complete React validations, reusable components and clean UI.",
    tech: ["React", "Forms", "Validation"],
    github: "#",
    live: "#",
  },
  {
    title: "Weather App",
    image:
      "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=800",
    description:
      "Weather application using API integration showing live weather details with a clean interface.",
    tech: ["React", "API", "CSS"],
    github: "#",
    live: "#",
  },
];

function Projects() {
  return (
    <section id="projects" className="projects">
      <motion.h2
        initial={{ opacity: 0, y: -60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        My <span>Projects</span>
      </motion.h2>

      <div className="project-grid">
        {projects.map((project, index) => (
          <motion.div
            className="project-card"
            key={index}
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <img src={project.image} alt={project.title} />

            <div className="project-content">
              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <div className="tech-stack">
                {project.tech.map((item, i) => (
                  <span key={i}>{item}</span>
                ))}
              </div>

              <div className="project-buttons">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  <FaGithub /> GitHub
                </a>

                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                >
                  <FaExternalLinkAlt /> Live Demo
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Projects;