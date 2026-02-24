import { useEffect } from 'react';
import './Projects.css';
import ScrollReveal from 'scrollreveal';
import { FaGithub, FaExternalLinkAlt, FaTag } from 'react-icons/fa';
import project1 from '../../assets/project1.png';
import project2 from '../../assets/project2.png';
import project3 from '../../assets/project3.png';

const ProjectSection = () => {
  const projects = [
    {
      title: "Rivaayaat ",
      description: "A full-stack e-commerce platform built with the MERN stack to promote Indian heritage products, featuring real-time inventory tracking and secure payments with Razorpay. Improved user engagement by 35%.",
      image: project1,
      githubLink: "https://github.com/ManishTayde9370/Rivaayaat",
      liveLink: "https://rivaayaat.netlify.app/", // Replace with actual live link
      technologies: ["Reactjs","Nodejs", "MongoDB", "Express.js","Razorpay","Cloudinary","Bootstrap"],
      category: "Full Stack"
    },
    {
      title: "AffiGlow",
      description: "A MERN-based platform to manage, categorize, and track affiliate links, featuring JWT authentication, role-based access, and a real-time analytics dashboard. Integrated with Razorpay for subscriptions.",
      image: project2,
      githubLink: "https://github.com/ManishTayde9370/AffiGlow",
      liveLink: "https://affiglow.netlify.app/", // Replace with actual live link
      technologies: ["Reactjs","Nodejs", "MongoDB","Razorpay","Cloudinary","Google SSO","Tailwind CSS"],
      category: "Full Stack"
    },
    {
      title: "Jungle Gym",
      description: "A comprehensive gym management system with user workout tracking and admin features. Improved user retention by 30% and reduced administrative workload by 25%.",
      image: project3,
      githubLink: "https://github.com/ManishTayde9370/JungleGYM",
      // liveLink: "", // Replace with actual live link
      technologies: ["React", "JavaScript","Bootstrap","HTML", "CSS"],
      category: "Frontend"
    },
  ];

  useEffect(() => {
    const sr = ScrollReveal({
      distance: '40px',
      duration: 2000,
      reset: true,
    });

    sr.reveal('.projects-title', { origin: 'top', delay: 200 });
    sr.reveal('.project-image', { origin: 'left', interval: 300 });
    sr.reveal('.project-description', { origin: 'right', interval: 300 });
  }, []);

  return (
    <section className="projects" id="projects">
      <h2 className="projects-title">My Projects</h2>
      <div className="projects-container">
        {projects.map((project, index) => (
        <div key={index} className="project-card">
          <div className="project-image">
            <img src={project.image} alt={project.title} />
            <div className="project-overlay">
              <span className="project-category">{project.category}</span>
            </div>
          </div>

          <div className="project-content">
            <div className="project-header">
              <h3>{project.title}</h3>
            </div>

            <p className="project-description">{project.description}</p>

            <div className="project-technologies">
              <div className="tech-header">
                <FaTag className="tech-icon" />
                <span>Technologies</span>
              </div>
              <div className="tech-tags">
                {project.technologies.map((tech, techIndex) => (
                  <span key={techIndex} className="tech-tag">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="project-buttons">
              <a
                href={project.githubLink}
                target="_blank"
                rel="noopener noreferrer"
                className="project-btn github-btn"
              >
                <FaGithub /> Source Code
              </a>
              <a
                href={project.liveLink}
                target="_blank"
                rel="noopener noreferrer"
                className="project-btn live-btn"
              >
                <FaExternalLinkAlt /> Live Demo
              </a>
            </div>
          </div>
        </div>
        ))}
      </div>
    </section>
  );
};

export default ProjectSection;
