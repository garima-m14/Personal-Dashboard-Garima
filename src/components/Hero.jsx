// 
import "../css/Hero.css";
import profile from '../assets/Profile.jpeg';
import { TypeAnimation } from "react-type-animation";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-left">
        <h3>Hello, I'm</h3>

        <h1>Garima</h1>

        <TypeAnimation
          sequence={[
            "React Developer",
            2000,
            "Frontend Developer",
            2000,
            "UI Designer",
            2000,
          ]}
          wrapper="h2"
          speed={40}
          repeat={Infinity}
          className="typing"
        />

        <p>
          Passionate React Developer creating modern, responsive and beautiful
          websites using React, JavaScript and CSS.
        </p>

        <div className="hero-buttons">
          <button>Download Resume</button>
          <button className="hire">Hire Me</button>
        </div>

        <div className="hero-social">
          <a href="#"><FaGithub /></a>
          <a href="#"><FaLinkedin /></a>
          {/* <a href="#"><FaInstagram /></a> */}
        </div>
      </div>

      <div className="hero-right">
        <img src={profile} alt="Profile" />
      </div>
    </section>
  );
}

export default Hero;