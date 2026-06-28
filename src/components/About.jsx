// import "../css/About.css";
// import heroimg from '../assets/Profile.jpeg'
// function About() {
//   return (
//     <section id="about">
//       <h2>About Me</h2>
//       <img src={heroimg}/>
//       <p>
//         Hi, I'm Garima. I am a React Developer and passionate about creating
//         beautiful and responsive websites.
//       </p>
//     </section>
//   );
// }

// export default About;
// import "../css/About.css";

// function About() {
//   return (
//     <section id="about" className="about">
//       <h2>About Me</h2>

//       <p>
//         Hi, I'm <strong>Garima</strong>, a passionate React Developer who loves
//         creating modern, responsive, and user-friendly web applications. I enjoy
//         learning new technologies and building creative projects using React,
//         JavaScript, HTML, and CSS.
//       </p>

//       <div className="about-details">
//         <div className="card">
//           <h3>🎓 Education</h3>
//           <p>BCA Student</p>
//         </div>

//         <div className="card">
//           <h3>💻 Skills</h3>
//           <p>HTML, CSS, JavaScript, React</p>
//         </div>

//         <div className="card">
//           <h3>📍 Location</h3>
//           <p>Panipat, Haryana</p>
//         </div>

//         <div className="card">
//           <h3>📧 Email</h3>
//           <p>garimamalik921@gmail.com</p>
//         </div>
//       </div>
//     </section>
//   );
// }

// export default About;
import React from "react";
import "../css/About.css";
import { FaGraduationCap, FaLaptopCode, FaUserGraduate } from "react-icons/fa";
import { motion } from "framer-motion";

function About() {
  return (
    <>
      {/* ABOUT */}
      <section id="about" className="about">

        <motion.h2
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: .7 }}
        >
          About <span>Me</span>
        </motion.h2>

        <div className="about-container">

          <motion.div
            className="about-card"
            initial={{ opacity:0, x:-100 }}
            whileInView={{ opacity:1, x:0 }}
            transition={{ duration:.8 }}
          >
            <FaUserGraduate className="about-icon"/>

            <h3>Who Am I?</h3>

            <p>
              Hello! I'm <b>Garima</b>, an MCA student and Frontend Developer
              passionate about building responsive and interactive websites.
              I enjoy creating beautiful user interfaces using React,
              JavaScript, HTML and CSS.
            </p>
          </motion.div>

          <motion.div
            className="about-card"
            initial={{ opacity:0, y:80 }}
            whileInView={{ opacity:1, y:0 }}
            transition={{ duration:.8 }}
          >
            <FaLaptopCode className="about-icon"/>

            <h3>What I Do</h3>

            <p>
              ✔ Responsive Websites <br/>
              ✔ React Applications <br/>
              ✔ UI Design <br/>
              ✔ API Integration <br/>
              ✔ JavaScript Projects
            </p>
          </motion.div>

        </div>

      </section>

      {/* EDUCATION */}

      {/* <section id="education" className="education">

        <h2>
          Education
        </h2>

        <div className="timeline">

          <div className="timeline-item">

            <FaGraduationCap className="edu-icon"/>

            <div>

              <h3>Bachelor of Computer Applications (BCA)</h3>

              <span>2022 - 2025</span>

              <p>
                Successfully completed BCA with strong knowledge
                of programming, databases, networking and web development.
              </p>

            </div>

          </div>

          <div className="timeline-item">

            <FaGraduationCap className="edu-icon"/>

            <div>

              <h3>Master of Computer Applications (MCA)</h3>

              <span>2025 - Present</span>

              <p>
                Currently pursuing MCA while enhancing skills
                in React, JavaScript, Full Stack Development
                and modern web technologies.
              </p>

            </div>

          </div>

        </div>

      </section> */}
    </>
  );
}

export default About;