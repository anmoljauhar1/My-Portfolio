import { motion } from 'framer-motion';
import { FaGraduationCap, FaUniversity, FaCalendarAlt, FaSchool } from 'react-icons/fa';
import './About.css';


const About = () => {
  const education = [
    {
      icon: <FaGraduationCap />,
      degree: "Bachelor of Technology",
      major: "Computer Science & Engineering",
      institution: "Corporate Institute of Science & Technology Bhopal",
      year: "2022 - 2026",
      cgpa: "6.81"
    },
    {
      icon: <FaUniversity />,
      degree: "Higher Secondary",
      major: "Science Stream (PCM)",
      institution: "Bihar School Examination Board Patna",
      year: "2020 - 2022",
      percentage: "69.4%"
    },
    {
      icon: <FaSchool />,
      degree: "Matric",
      institution: "Bihar School Examination Board Patna",
      year: "2028 - 2020",
      percentage: "63%"
    }
  ];

  return (
    <section id="about" className="about">
      <div className="container">
        <div className="section-title" data-aos="fade-up">
          <h2>About Me</h2>
        </div>

        <div className="about-content">
          <motion.div 
            className="about-text"
            data-aos="fade-right"
          >
            <h3>Passionate Full-Stack Developer & PYthon Developer</h3>
            <p>
                I am a Computer Science student with a strong focus on full-stack web development,
                specializing in building scalable and user-friendly applications using modern
                technologies such as React, JavaScript, Django, and REST APIs.
            </p>
            <p>
              My journey in technology began with curiosity about how systems work, which gradually
              transformed into a deep passion for developing real-world digital solutions. I enjoy
              solving complex problems, writing clean and maintainable code, and continuously
              improving my skills by following industry best practices.
            </p>
            <div className="about-stats">
              <div className="stat">
                <h4>15+</h4>
                <p>Projects Completed</p>
              </div>
              <div className="stat">
                <h4>40+</h4>
                <p>DSA Problems Solved</p>
              </div>
              <div className="stat">
                <h4>10+</h4>
                <p>Technologies Mastered</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            className="education"
            data-aos="fade-left"
          >
            <h3>Education</h3>
            {education.map((edu, index) => (
              <div key={index} className="edu-card">
                <div className="edu-icon">{edu.icon}</div>
                <div className="edu-details">
                  <h4>{edu.degree}</h4>
                  <p className="major">{edu.major}</p>
                  <p className="institution">{edu.institution}</p>
                  <div className="edu-meta">
                    <span>
                      <FaCalendarAlt /> {edu.year}
                    </span>
                    <span>{edu.gpa || edu.percentage}</span>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;