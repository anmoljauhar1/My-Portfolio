import { motion } from 'framer-motion';
import { FaReact, FaHtml5, FaCss3Alt, FaPython, FaGithub, FaDocker } from "react-icons/fa";
import { SiJavascript, SiDjango, SiGit, SiPostman } from "react-icons/si";
import './Skills.css';

const Skills = () => {
    const skills = [
      { icon: <FaHtml5 />, name: 'HTML', level: 90 },
      { icon: <FaCss3Alt />, name: 'CSS', level: 85 },
      { icon: <SiJavascript />, name: 'JavaScript', level: 85 },
      { icon: <FaReact />, name: 'React', level: 85 },

      { icon: <FaPython />, name: 'Python', level: 85 },

      { icon: <SiDjango />, name: 'Django', level: 80 },
      { icon: <SiDjango />, name: 'Django REST API', level: 75 },

      { icon: <SiGit />, name: 'Git', level: 90 },
      { icon: <FaGithub />, name: 'GitHub', level: 85 },

      { icon: <SiPostman />, name: 'Postman', level: 80 },
      { icon: <FaDocker />, name: 'Docker', level: 70 },
    ];


  const softSkills = [
    'Problem Solving',
    'Teamwork & Collaboration',
    'Effective Communication',
    'Time Management',
    'Adaptability',
    'Critical Thinking'
  ];

  return (
    <section id="skills" className="skills">
      <div className="container">
        <div className="section-title" data-aos="fade-up">
          <h2>Technical Skills</h2>
        </div>

        <div className="skills-grid">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              className="skill-card"
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <div className="skill-icon">
                {skill.icon}
              </div>
              <div className="skill-info">
                <h4>{skill.name}</h4>
                <div className="skill-bar">
                  <div 
                    className="skill-progress" 
                    style={{ width: `${skill.level}%` }}
                  >
                    <span>{skill.level}%</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="soft-skills" data-aos="fade-up">
          <h3>Soft Skills</h3>
          <div className="soft-skills-list">
            {softSkills.map((skill, index) => (
              <span key={index} className="soft-skill-tag">
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;