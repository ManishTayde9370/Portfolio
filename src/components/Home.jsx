import "../assets/style.css";
import homeImg from "../assets/home1.jpg"; 

const Home = () => {
  return (
    <section className="home" id="home">
      <div className="home-text">
        <span>Full Stack Web Developer</span>
        <h1>Manish Tayde</h1>
        <p>
          Passionate about technology and armed with a versatile skill set
          encompassing HTML, CSS, JavaScript, Java, and C++, I am an aspiring
          software developer dedicated to crafting innovative solutions and
          embracing continuous learning in the ever-evolving world of
          programming.
        </p>
        <div className="main-btn">
          <a
            href="https://drive.google.com/file/d/1M7WRhkX71Q7wnBRXr7jxnRjvAgpA04AU/view?usp=drive_link"
            className="btn"
            target="_blank"
            rel="noopener noreferrer"
          >
            Download CV
          </a>
          <a href="#contact" className="btn two">
            Hire Me Now
          </a>
        </div>
      </div>

      <div className="home-img">
        <img src={homeImg} alt="Manish" />
      </div>

      <div className="share">
        <p>Check out my:</p>
        <div className="social">
          <a href="https://github.com/ManishTayde9370" target="_blank" rel="noopener noreferrer" aria-label="GitHub Profile">
            <i className="bx bxl-github"></i>
          </a>
          <a href="https://www.linkedin.com/in/manish-tayde/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn Profile">
            <i className="bx bxl-linkedin"></i>
          </a>
          <a href="https://leetcode.com/u/Manish9370/" target="_blank" rel="noopener noreferrer" aria-label="LeetCode Profile">
            <i className="bx bx-code-alt"></i>
          </a>
          <a href="mailto:mptayde9370@gmail.com" aria-label="Email Contact">
            <i className="bx bx-envelope"></i>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Home;
