import { useEffect } from 'react';
import './About.css';
import ScrollReveal from 'scrollreveal';



const About = () => {
  useEffect(() => {
    const sr = ScrollReveal({
      distance: '40px',
      duration: 2000,
      reset: true,
    });

    sr.reveal('.about-heading', { delay: 200, origin: 'top' });
    sr.reveal('.about-text', { delay: 400, origin: 'bottom' });
  }, []);

  return (
    <section id="about" className="about">
      <h2 className="about-heading">About Me</h2>
      <p className="about-text">
      <p>I'm a Computer Science Engineering graduate from Lovely Professional University with a passion for creating innovative web solutions. With expertise in both front-end and back-end technologies, I bridge the gap between user experience and technical implementation.</p>
      <p>My journey in technology began with a curiosity about how things work, which evolved into a passion for building things that make a difference. I thrive in environments that challenge me to grow and learn new technologies.</p>
      <p>When I'm not coding, you can find me participating in hackathons, contributing to open-source projects, or exploring new technologies to expand my skill set.</p>
      </p>
      

    </section>
  );
};

export default About;
