// import "../css/Skills.css";

// function Skills() {
//   return (
//     <section id="skills">
//       <h2>My Skills</h2>
//       <p>HTML, CSS, JavaScript, React</p>
//     </section>
//   );
// }

// export default Skills;
// import "../css/Skills.css";
// import {
//   FaHtml5,
//   FaCss3Alt,
//   FaJs,
//   FaReact,
//   FaBootstrap,
//   FaGitAlt,
// } from "react-icons/fa";

// function Skills() {
//   const skills = [
//     {
//       icon: <FaHtml5 />,
//       name: "HTML5",
//       percent: "95%",
//     },
//     {
//       icon: <FaCss3Alt />,
//       name: "CSS3",
//       percent: "90%",
//     },
//     {
//       icon: <FaJs />,
//       name: "JavaScript",
//       percent: "88%",
//     },
//     {
//       icon: <FaReact />,
//       name: "React JS",
//       percent: "85%",
//     },
//     {
//       icon: <FaBootstrap />,
//       name: "Bootstrap",
//       percent: "90%",
//     },
//     {
//       icon: <FaGitAlt />,
//       name: "Git & GitHub",
//       percent: "80%",
//     },
//   ];

//   return (
//     <section className="skills" id="skills">
//       <h2>My Skills</h2>

//       <div className="skills-container">
//         {skills.map((skill, index) => (
//           <div className="skill-card" key={index}>
//             <div className="skill-icon">{skill.icon}</div>

//             <h3>{skill.name}</h3>

//             <div className="progress">
//               <div
//                 className="progress-bar"
//                 style={{ width: skill.percent }}
//               ></div>
//             </div>

//             <span>{skill.percent}</span>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// }

// export default Skills;
import React from "react";
import "../css/Skills.css";
import {
  FaHtml5,
  FaCss3Alt,
  FaJsSquare,
  FaReact,
  FaBootstrap,
  FaGitAlt,
  FaGithub,
} from "react-icons/fa";
import { motion } from "framer-motion";

const skills = [
  { name: "HTML", icon: <FaHtml5 />, percent: "95%" },
  { name: "CSS", icon: <FaCss3Alt />, percent: "90%" },
  { name: "JavaScript", icon: <FaJsSquare />, percent: "85%" },
  { name: "React JS", icon: <FaReact />, percent: "85%" },
  { name: "Bootstrap", icon: <FaBootstrap />, percent: "80%" },
  { name: "Git", icon: <FaGitAlt />, percent: "80%" },
  { name: "GitHub", icon: <FaGithub />, percent: "85%" },
];

function Skills() {
  return (
    <section id="skills" className="skills">

      <motion.h2
        initial={{ opacity: 0, y: -60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: .8 }}
      >
        My <span>Skills</span>
      </motion.h2>

      <div className="skills-container">

        {skills.map((skill, index) => (

          <motion.div
            className="skill-card"
            key={index}
            initial={{ opacity:0, y:80 }}
            whileInView={{ opacity:1, y:0 }}
            transition={{ duration:.5, delay:index*.1 }}
          >

            <div className="skill-header">
              <div className="skill-icon">{skill.icon}</div>
              <h3>{skill.name}</h3>
              <span>{skill.percent}</span>
            </div>

            <div className="progress">

              <motion.div
                className="progress-bar"
                initial={{ width:0 }}
                whileInView={{ width:skill.percent }}
                transition={{ duration:1.2 }}
              />

            </div>

          </motion.div>

        ))}

      </div>

    </section>
  );
}

export default Skills;