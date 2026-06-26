import "../css/Contact.css";
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaGithub, FaLinkedin } from "react-icons/fa";

function Contact() {
  return (
    <section className="contact" id="contact">
      <h2>Contact Me</h2>

      <div className="contact-container">
        <div className="contact-info">

          <h3>Let's Connect 👋</h3>

          <p>
            I'm always open to discussing new opportunities, projects,
            or collaborations.
          </p>

          <div className="info">
            <FaEnvelope />
            <span>garimamalik921@gmail.com</span>
          </div>

          <div className="info">
            <FaPhoneAlt />
            <span>+91xxxxxxxxxx</span>
          </div>

          <div className="info">
            <FaMapMarkerAlt />
            <span>Panipat, Haryana</span>
          </div>

          <div className="social-links">
            <a href="#"><FaGithub /></a>
            <a href="#"><FaLinkedin /></a>
          </div>

        </div>

        <form className="contact-form">

          <input
            type="text"
            placeholder="Your Name"
          />

          <input
            type="email"
            placeholder="Your Email"
          />

          <textarea
            rows="6"
            placeholder="Write your message..."
          ></textarea>

          <button type="submit">
            Send Message
          </button>

        </form>
      </div>
    </section>
  );
}

export default Contact;