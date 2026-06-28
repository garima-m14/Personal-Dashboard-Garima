// import "../css/Footer.css";

// function Footer() {
//   return (
//     <footer>
//       <p>© 2026 Garima. All Rights Reserved.</p>
//     </footer>
//   );
// }

// export default Footer;
import React from "react";
import "../css/Footer.css";
import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaArrowUp,
} from "react-icons/fa";

function Footer() {
  const scrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="footer">

      <div className="footer-container">

        <h2>
          Garima<span>.</span>
        </h2>

        <p>
          Frontend Developer | MCA Student
        </p>

        <div className="footer-social">

          <a
            href="https://github.com/garima-m14"
            target="_blank"
            rel="noreferrer"
          >
            <FaGithub />
          </a>

          <a
            href="https://linkedin.com/"
            target="_blank"
            rel="noreferrer"
          >
            <FaLinkedin />
          </a>

          {/* <a
            href="https://instagram.com/"
            target="_blank"
            rel="noreferrer"
          >
            <FaInstagram />
          </a> */}

        </div>

        <hr />

        <p className="copyright">
          © 2026 Garima. All Rights Reserved.
        </p>

      </div>

      <button className="top-btn" onClick={scrollTop}>
        <FaArrowUp />
      </button>

    </footer>
  );
}

export default Footer;