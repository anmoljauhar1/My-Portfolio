import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaCode, FaFileDownload } from 'react-icons/fa';
import { Typewriter } from 'react-simple-typewriter';
import ResumeModal from '../ResumeModel/ResumeModal';
import './Hero.css';
import picprofile from "../../assets/Images/jauharprofile.jpeg";

const Hero = () => {
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);

  return (
    <>
      <section id="home" className="hero">
        <div className="container">
          <div className="hero-content">
            <motion.div
              className="hero-text"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h3 className="hero-subtitle">Hello, I'm</h3>

              <h1 className="hero-title">
                <span className="gradient-text">
                  <Typewriter
                    words={['Anmol Jauhar']}
                    loop={1}
                    cursor
                    cursorStyle="|"
                    typeSpeed={120}
                    deleteSpeed={80}
                    delaySpeed={1000}
                  />
                </span>
              </h1>

              <h2 className="hero-role">
                <Typewriter
                  words={[
                    'Python Developer',
                    'Full Stack Developer',
                    'Software Engineer'
                  ]}
                  loop={0}
                  cursor
                  cursorStyle="|"
                  typeSpeed={80}
                  deleteSpeed={50}
                  delaySpeed={1500}
                />
              </h2>

              <p className="hero-description">
                Passionate about building innovative solutions, creating seamless user
                experiences, and solving complex problems through code. Currently pursuing
                Computer Science Engineering with a strong focus on modern web technologies.
              </p>
              
              <div className="hero-btns">
                <a href="#contact" className="btn">
                  Get In Touch
                </a>
                <a href="#projects" className="btn btn-outline">
                  View Projects
                </a>
                <button 
                  className="btn btn-resume"
                  onClick={() => setIsResumeModalOpen(true)}
                >
                  <FaFileDownload /> View Resume
                </button>
              </div>
              
              <div className="hero-social">
                <a href="https://github.com/anmoljauhar1" target="_blank" rel="noreferrer">
                  <FaGithub />
                </a>
                <a href="https://linkedin.com/in/anmol-jauhar" target="_blank" rel="noreferrer">
                  <FaLinkedin />
                </a>
                <a href="https://leetcode.com/u/Anmol_Jauhar/" target="_blank" rel="noreferrer">
                  <FaCode />
                </a>
              </div>
            </motion.div>
            
            <motion.div
              className="hero-image"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="image-wrapper">
                <img 
                  src={picprofile}
                  alt="Student Developer" 
                />
                <div className="floating-tech">
                  <span>React</span>
                  <span>Django</span>
                  <span>Python</span>
                  <span>MySQL</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Resume Modal */}
      <ResumeModal 
        isOpen={isResumeModalOpen}
        onClose={() => setIsResumeModalOpen(false)}
      />
    </>
  );
};

export default Hero;