import "../css/Education.css";

function Education() {
  const education = [
  {
    year: "2025 - Present",
    degree: "Master of Computer Applications (MCA)",
    college: "Geeta University",
    description:
      "Currently pursuing MCA with a focus on Advanced Web Development, React.js, Java, Python, Data Structures, and Software Development.",
  },
  {
    year: "2022 - 2025",
    degree: "Bachelor of Computer Applications (BCA)",
    college: "Geeta University",
    description:
      "Completed BCA with strong knowledge of HTML, CSS, JavaScript, React, Database Management, C++, Java, and Web Development.",
  },
  {
    year: "2020 - 2022",
    degree: "Senior Secondary (12th)",
    college: "Sher Singh Public School",
    description:
      "Completed Senior Secondary Education with a good academic record and developed a strong interest in Computer Science.",
  },
  {
    year: "2018 - 2020",
    degree: "Secondary (10th)",
    college: "Holy Family Convent Sr. Sec. School",
    description:
      "Completed Secondary Education with excellent fundamentals in Mathematics, Science, and Computer Applications.",
  },

  ];

  return (
    <section className="education" id="education">
      <h2>Education</h2>

      <div className="timeline">
        {education.map((item, index) => (
          <div className="timeline-item" key={index}>
            <div className="circle"></div>

            <div className="content">
              <span>{item.year}</span>

              <h3>{item.degree}</h3>

              <h4>{item.college}</h4>

              <p>{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Education;