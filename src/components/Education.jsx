// // // import "../css/Education.css";

// // // function Education() {
// // //   const education = [
// // //   {
// // //     year: "2025 - Present",
// // //     degree: "Master of Computer Applications (MCA)",
// // //     college: "Geeta University",
// // //     description:
// // //       "Currently pursuing MCA with a focus on Advanced Web Development, React.js, Java, Python, Data Structures, and Software Development.",
// // //   },
// // //   {
// // //     year: "2022 - 2025",
// // //     degree: "Bachelor of Computer Applications (BCA)",
// // //     college: "Geeta University",
// // //     description:
// // //       "Completed BCA with strong knowledge of HTML, CSS, JavaScript, React, Database Management, C++, Java, and Web Development.",
// // //   },
// // //   {
// // //     year: "2020 - 2022",
// // //     degree: "Senior Secondary (12th)",
// // //     college: "Sher Singh Public School",
// // //     description:
// // //       "Completed Senior Secondary Education with a good academic record and developed a strong interest in Computer Science.",
// // //   },
// // //   {
// // //     year: "2018 - 2020",
// // //     degree: "Secondary (10th)",
// // //     college: "Holy Family Convent Sr. Sec. School",
// // //     description:
// // //       "Completed Secondary Education with excellent fundamentals in Mathematics, Science, and Computer Applications.",
// // //   },

// // //   ];

// // //   return (
// // //     <section className="education" id="education">
// // //       <h2>Education</h2>

// // //       <div className="timeline">
// // //         {education.map((item, index) => (
// // //           <div className="timeline-item" key={index}>
// // //             <div className="circle"></div>

// // //             <div className="content">
// // //               <span>{item.year}</span>

// // //               <h3>{item.degree}</h3>

// // //               <h4>{item.college}</h4>

// // //               <p>{item.description}</p>
// // //             </div>
// // //           </div>
// // //         ))}
// // //       </div>
// // //     </section>
// // //   );
// // // }

// // // export default Education;
// // import React from "react";
// // import "../css/Education.css";
// // import { FaGraduationCap, FaUniversity } from "react-icons/fa";
// // import { motion } from "framer-motion";

// // function Education() {
// //   const educationData = [
// //     {
// //       year: "2025 - Present",
// //       degree: "Master of Computer Applications (MCA)",
// //       college: "Your College Name",
// //       description:
// //         "Currently pursuing MCA with a focus on React.js, JavaScript, Frontend Development, Data Structures and modern web technologies.",
// //       icon: <FaUniversity />,
// //     },
// //     {
// //       year: "2022 - 2025",
// //       degree: "Bachelor of Computer Applications (BCA)",
// //       college: "Your College Name",
// //       description:
// //         "Completed BCA with knowledge of Programming, Database Management, Web Development, Networking and Software Engineering.",
// //       icon: <FaGraduationCap />,
// //     },
// //     {
// //       year: "2021 - 2022",
// //       degree: "Senior Secondary (12th)",
// //       college: "Your School Name",
// //       description:
// //         "Completed Higher Secondary Education with a strong academic foundation.",
// //       icon: <FaGraduationCap />,
// //     },
// //     {
// //       year: "2019 - 2020",
// //       degree: "Secondary (10th)",
// //       college: "Your School Name",
// //       description:
// //         "Completed Secondary Education with excellent academic performance.",
// //       icon: <FaGraduationCap />,
// //     },
// //   ];

// //   return (
// //     <section id="education" className="education">
// //       <motion.h2
// //         initial={{ opacity: 0, y: -40 }}
// //         whileInView={{ opacity: 1, y: 0 }}
// //         transition={{ duration: 0.8 }}
// //       >
// //         My <span>Education</span>
// //       </motion.h2>

// //       <div className="timeline">
// //         {educationData.map((item, index) => (
// //           <motion.div
// //             className="timeline-card"
// //             key={index}
// //             initial={{ opacity: 0, x: index % 2 === 0 ? -80 : 80 }}
// //             whileInView={{ opacity: 1, x: 0 }}
// //             transition={{ duration: 0.7 }}
// //           >
// //             <div className="timeline-icon">{item.icon}</div>

// //             <div className="timeline-content">
// //               <span className="year">{item.year}</span>

// //               <h3>{item.degree}</h3>

// //               <h4>{item.college}</h4>

// //               <p>{item.description}</p>
// //             </div>
// //           </motion.div>
// //         ))}
// //       </div>
// //     </section>
// //   );
// // }

// // export default Education;
// import React from "react";
// import "../css/Education.css";
// import { FaGraduationCap } from "react-icons/fa";
// import { motion } from "framer-motion";

// const education = [
//   {
//     year: "2025 - Present",
//     degree: "Master of Computer Applications (MCA)",
//     college: "Geeta University, Panipat",
//     description:
//       "Currently pursuing MCA with a focus on React.js, JavaScript, Full Stack Development and modern web technologies.",
//   },
//   {
//     year: "2022 - 2025",
//     degree: "Bachelor of Computer Applications (BCA)",
//     college: "Geeta University, Panipat",
//     description:
//       "Completed BCA with a strong foundation in Programming, Database Management, Web Development and Software Engineering.",
//   },
//   {
//     year: "2021 - 2022",
//     degree: "Senior Secondary (12th)",
//     college: "CBSE Board",
//     description:
//       "Completed Senior Secondary Education with Computer Science.",
//   },
//   {
//     year: "2019 - 2020",
//     degree: "Secondary (10th)",
//     college: "CBSE Board",
//     description:
//       "Completed Secondary Education with excellent academic performance.",
//   },
// ];

// function Education() {
//   return (
//     <section className="education" id="education">

//       <motion.h2
//         initial={{ opacity: 0, y: -60 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.8 }}
//       >
//         My <span>Education</span>
//       </motion.h2>

//       <div className="timeline">

//         {education.map((item, index) => (

//           <motion.div
//             className={`timeline-box ${
//               index % 2 === 0 ? "left" : "right"
//             }`}
//             key={index}
//             initial={{
//               opacity: 0,
//               x: index % 2 === 0 ? -100 : 100,
//             }}
//             whileInView={{
//               opacity: 1,
//               x: 0,
//             }}
//             transition={{
//               duration: 0.8,
//             }}
//           >
//             <div className="content">

//               <div className="icon">
//                 <FaGraduationCap />
//               </div>

//               <span className="year">
//                 {item.year}
//               </span>

//               <h3>{item.degree}</h3>

//               <h4>{item.college}</h4>

//               <p>{item.description}</p>

//             </div>

//           </motion.div>

//         ))}

//       </div>

//     </section>
//   );
// }

// export default Education;
import "../css/Education.css";
import { FaGraduationCap } from "react-icons/fa";
import { motion } from "framer-motion";

const education = [
  {
    year: "2025 - Present",
    degree: "Master of Computer Applications",
    college: "Geeta University, Panipat",
    desc: "Currently pursuing MCA with specialization in Full Stack Development and React.js.",
  },
  {
    year: "2022 - 2025",
    degree: "Bachelor of Computer Applications",
    college: "Geeta University, Panipat",
    desc: "Completed BCA with strong knowledge of Programming, DBMS, Web Development and Software Engineering.",
  },
  {
    year: "2021 - 2022",
    degree: "Senior Secondary (12th)",
    college: "CBSE Board",
    desc: "Completed Higher Secondary Education.",
  },
  {
    year: "2019 - 2020",
    degree: "Secondary (10th)",
    college: "CBSE Board",
    desc: "Completed Secondary Education.",
  },
];

function Education() {
  return (
    <section className="education" id="education">

      <h2>
        My <span>Education</span>
      </h2>

      <div className="education-grid">

        {education.map((item, index) => (

          <motion.div
            className="education-card"
            key={index}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.15 }}
          >

            <div className="edu-top">

              <div className="edu-icon">
                <FaGraduationCap />
              </div>

              <span>{item.year}</span>

            </div>

            <h3>{item.degree}</h3>

            <h4>{item.college}</h4>

            <p>{item.desc}</p>

          </motion.div>

        ))}

      </div>

    </section>
  );
}

export default Education;