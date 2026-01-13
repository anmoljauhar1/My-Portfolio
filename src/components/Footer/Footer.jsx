import { FaHeart, FaArrowUp } from 'react-icons/fa';
import { FaLinkedin, FaGithub, FaCode, FaInstagram } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <button className="scroll-top" onClick={scrollToTop}>
        <FaArrowUp />
      </button>

      <div className="container">
        <div className="footer-content">
          <div className="footer-logo">
            <h2>Portfolio</h2>
            <p>Building the future, one line of code at a time.</p>
          </div>

          <div className="footer-social">
            <h3>Connect With Me</h3>
            <div className="social-icons">
              <a href="https://linkedin.com/in/anmol-jauhar" target="_blank" rel="noreferrer">
                <FaLinkedin />
              </a>
              <a href="https://github.com/anmoljauhar" target="_blank" rel="noreferrer">
                <FaGithub />
              </a>
              <a href="https://leetcode.com/u/Anmol_Jauhar/" target="_blank" rel="noreferrer">
                <FaCode />
              </a>
              <a href="https://instagram.com/anmol_jauhar/" target="_blank" rel="noreferrer">
                <FaInstagram />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            &copy; {new Date().getFullYear()} Portfolio. Made with <FaHeart className="heart" /> by CSE Student
          </p>
          <p>Open to Internships & Collaboration</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;