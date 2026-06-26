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
import "../css/About.css";

function About() {
  return (
    <section id="about" className="about">
      <h2>About Me</h2>

      <p>
        Hi, I'm <strong>Garima</strong>, a passionate React Developer who loves
        creating modern, responsive, and user-friendly web applications. I enjoy
        learning new technologies and building creative projects using React,
        JavaScript, HTML, and CSS.
      </p>

      <div className="about-details">
        <div className="card">
          <h3>🎓 Education</h3>
          <p>BCA Student</p>
        </div>

        <div className="card">
          <h3>💻 Skills</h3>
          <p>HTML, CSS, JavaScript, React</p>
        </div>

        <div className="card">
          <h3>📍 Location</h3>
          <p>Panipat, Haryana</p>
        </div>

        <div className="card">
          <h3>📧 Email</h3>
          <p>garimamalik921@gmail.com</p>
        </div>
      </div>
    </section>
  );
}

export default About;