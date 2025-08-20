import { useEffect } from "react";
import "./Certificates.css";
import { FaCalendarAlt, FaAward, FaExternalLinkAlt, FaTag } from "react-icons/fa";
import ScrollReveal from "scrollreveal";
import c1 from "../../assets/c1.png";
import c2 from "../../assets/c2.png";
import c3 from "../../assets/c3.png";
import c4 from "../../assets/c4.png";

const certificates = [
  {
  title: "Cloud Computing Certificate",
  description: "Successfully completed a 12-week course on Cloud Computing offered by NPTEL, demonstrating proficiency in cloud architecture, services, and deployment models.",
  image: c1, // Replace with your actual image reference
  issuer: "NPTEL (IIT Kharagpur) – Ministry of Education, Government of India",
  date: "October 2024",
  skills: ["Cloud Architecture", "Virtualization", "Service Models", "Deployment Models", "Scalability"],
  credentialId: "NPTE24CS118S1570201541"
},
  {
  title: "Advanced Kotlin Programming Certificate",
  description: "Successfully completed an advanced course in Kotlin programming, focusing on modern development practices and robust application design.",
  image: c2, // Replace with your actual image reference
  issuer: "Meta via Coursera",
  date: "November 6, 2024",
  skills: ["Kotlin", "Advanced Programming", "Mobile Development", "Object-Oriented Design"],
  credentialId: "VDQG3UJL4CDS7"
},
{
  title: "DSA Self-Paced Certificate",
  description: "Completed a 16-week self-paced course on Data Structures and Algorithms, mastering core concepts through structured learning and practice.",
  image: c3, // Replace with your actual image reference
  issuer: "GeeksforGeeks",
  date: "2024",
  skills: ["Algorithms", "Data Structures", "Time Complexity", "Problem Solving"],
  credentialId: "GFG-DSA-2024-001"
},
  {
  title: "Google Drive Clone Bootcamp Certificate",
  description: "Completed a 7-day intensive bootcamp on building a Google Drive Clone using HTML and Material CSS, hosted by DevTown and certified by GDSC KIIT Chapter.",
  image: c4, // Replace with your actual image reference
  issuer: "Developer Student Clubs × DevTown",
  date: "2024",
  skills: ["HTML", "Material CSS", "Frontend Development", "UI Design", "Web Cloning"],
  credentialId: "mkugt"
},
];

const Certificates = () => {
  useEffect(() => {
    const sr = ScrollReveal({
      distance: '40px',
      duration: 1000,
      reset: true,
    });

    sr.reveal('.certificates-title', { origin: 'top', delay: 200 });
    sr.reveal('.certificate-card', { origin: 'bottom', interval: 200, delay: 300 });
  }, []);

  return (
    <section id="certificates" className="certificates-section">
      <h2 className="certificates-title">Certificates & Achievements</h2>
      <div className="certificates-container">
        {certificates.map((cert, index) => (
          <div className="certificate-card" key={index}>
            <div className="certificate-image">
              <img src={cert.image} alt={cert.title} className="certificate-img" />
              <div className="certificate-overlay">
                <FaAward className="award-icon" />
              </div>
            </div>

            <div className="certificate-content">
              <div className="certificate-header">
                <h3>{cert.title}</h3>
                <div className="certificate-meta">
                  <span className="issuer">{cert.issuer}</span>
                  <span className="date">
                    <FaCalendarAlt /> {cert.date}
                  </span>
                </div>
              </div>

              <p className="certificate-description">{cert.description}</p>

              <div className="certificate-skills">
                <div className="skills-header">
                  <FaTag className="skills-icon" />
                  <span>Skills Covered</span>
                </div>
                <div className="skills-tags">
                  {cert.skills.map((skill, skillIndex) => (
                    <span key={skillIndex} className="skill-tag">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="certificate-footer">
                <div className="credential-id">
                  <small>Credential ID: {cert.credentialId}</small>
                </div>
                <button className="verify-btn">
                  <FaExternalLinkAlt /> Verify Certificate
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Certificates;
