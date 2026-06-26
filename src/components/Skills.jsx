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
import "../css/Skills.css";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaBootstrap,
  FaGitAlt,
} from "react-icons/fa";

function Skills() {
  const skills = [
    {
      icon: <FaHtml5 />,
      name: "HTML5",
      percent: "95%",
    },
    {
      icon: <FaCss3Alt />,
      name: "CSS3",
      percent: "90%",
    },
    {
      icon: <FaJs />,
      name: "JavaScript",
      percent: "88%",
    },
    {
      icon: <FaReact />,
      name: "React JS",
      percent: "85%",
    },
    {
      icon: <FaBootstrap />,
      name: "Bootstrap",
      percent: "90%",
    },
    {
      icon: <FaGitAlt />,
      name: "Git & GitHub",
      percent: "80%",
    },
  ];

  return (
    <section className="skills" id="skills">
      <h2>My Skills</h2>

      <div className="skills-container">
        {skills.map((skill, index) => (
          <div className="skill-card" key={index}>
            <div className="skill-icon">{skill.icon}</div>

            <h3>{skill.name}</h3>

            <div className="progress">
              <div
                className="progress-bar"
                style={{ width: skill.percent }}
              ></div>
            </div>

            <span>{skill.percent}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;