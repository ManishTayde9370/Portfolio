import './Footer.css';
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="social-links">
          <a href="https://github.com/ManishTayde9370" target="_blank" rel="noopener noreferrer" className="social-icon">
            <FaGithub />
          </a>
          <a href="https://www.linkedin.com/in/manish-tayde/" target="_blank" rel="noopener noreferrer" className="social-icon">
            <FaLinkedin />
          </a>
          <a href="https://twitter.com/incmanish93" target="_blank" rel="noopener noreferrer" className="social-icon">
            <FaTwitter />
          </a>
          <a href="mailto:mptayde9370@gmail.com" className="social-icon">
            <FaEnvelope />
          </a>
        </div>
        <div className="footer-info">
          <p>&copy; {new Date().getFullYear()} Manish Tayde. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
