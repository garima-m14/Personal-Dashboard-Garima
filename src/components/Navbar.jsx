// import "../css/Navbar.css";
// import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";

// function Navbar() {
//   return (
//     <nav className="navbar">
//       <div className="logo">
//         Garima<span>.</span>
//       </div>

//       <ul className="nav-links">
//         <li><a href="#home">Home</a></li>
//         <li><a href="#about">About</a></li>
//         <li><a href="#skills">Skills</a></li>
//         <li><a href="#education">Education</a></li>
//         <li><a href="#projects">Projects</a></li>
//         <li><a href="#contact">Contact</a></li>
//       </ul>

//       <div className="social-icons">
//         <a href="#"><FaGithub /></a>
//         <a href="#"><FaLinkedin /></a>
//         <a href="#"><FaInstagram /></a>
//       </div>
//     </nav>
//   );
// }

// export default Navbar;
import React, { useState } from "react";
import "../css/Navbar.css";
import { Link } from "react-scroll";
import { FaBars, FaTimes } from "react-icons/fa";

function Navbar() {
  const [menu, setMenu] = useState(false);

  return (
    <nav className="navbar">
      <div className="logo">
        Garima<span>.</span>
      </div>

      <ul className={menu ? "nav-links active" : "nav-links"}>
        <li>
          <Link to="home" smooth={true} duration={500} onClick={() => setMenu(false)}>
            Home
          </Link>
        </li>

        <li>
          <Link to="about" smooth={true} duration={500} onClick={() => setMenu(false)}>
            About
          </Link>
        </li>

        <li>
          <Link to="education" smooth={true} duration={500} onClick={() => setMenu(false)}>
            Education
          </Link>
        </li>

        <li>
          <Link to="skills" smooth={true} duration={500} onClick={() => setMenu(false)}>
            Skills
          </Link>
        </li>

        <li>
          <Link to="projects" smooth={true} duration={500} onClick={() => setMenu(false)}>
            Projects
          </Link>
        </li>

        <li>
          <Link to="contact" smooth={true} duration={500} onClick={() => setMenu(false)}>
            Contact
          </Link>
        </li>
      </ul>

      <div className="menu-icon" onClick={() => setMenu(!menu)}>
        {menu ? <FaTimes /> : <FaBars />}
      </div>
    </nav>
  );
}

export default Navbar;