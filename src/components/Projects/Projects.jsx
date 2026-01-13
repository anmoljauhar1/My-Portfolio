import { useState } from 'react';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import './Projects.css';

const Projects = () => {
    const [projects] = useState([
    {
      id: 1,
      title: 'Event Management System',
      description:
        'Full-stack event management platform with authentication, hall booking, and admin dashboard.',
      tech: ['React', 'Django', 'Django REST Framework', 'SQLite', 'Postman'],
      image:
        'https://images.unsplash.com/photo-1503428593586-e225b39bddfe?auto=format&fit=crop&w=500&q=80',
      github: 'https://github.com/anmoljauhar1/event_management',
      live: 'https://demo.com'
    },
    {
      id: 2,
      title: 'User Authentication & Role Management API',
      description:
        'REST API for user authentication, JWT-based login, and role-based access control.',
      tech: ['Django', 'DRF', 'JWT', 'Postman'],
      image:
        'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=500&q=80',
      github: 'https://github.com/anmoljauhar1/GSAP-COCKTAIL',
      live: 'https://demo.com'
    },
    {
      id: 3,
      title: 'React Admin Dashboard',
      description:
        'Responsive admin dashboard with charts, protected routes, and API integration.',
      tech: ['React', 'JavaScript', 'CSS', 'REST API'],
      image:
        'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=500&q=80',
      github: 'https://github.com/anmoljauhar1',
      live: 'https://demo.com'
    },
    {
      id: 4,
      title: 'ToDo List',
      description:
        'Frontend Todo list game for childred Purpose',
      tech: ['HTML', 'CSS', 'JavaScript'],
      image:
        'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=500&q=80',
      github: 'https://github.com/anmoljauhar1/todo-list',
      live: 'https://demo.com'
    }
  ]);

  return (
    <section id="projects" className="projects">
      <div className="container">
        <div className="section-title" data-aos="fade-up">
          <h2>My Projects</h2>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <div 
              key={project.id} 
              className="project-card"
              data-aos="fade-up"
              data-aos-delay={project.id * 100}
            >
              <div className="project-image">
                <img src={project.image} alt={project.title} />
                <div className="project-overlay">
                  <div className="project-links">
                    <a href={project.github} target="_blank" rel="noreferrer">
                      <FaGithub />
                    </a>
                    <a href={project.live} target="_blank" rel="noreferrer">
                      <FaExternalLinkAlt />
                    </a>
                  </div>
                </div>
              </div>
              <div className="project-content">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-tech">
                  {project.tech.map((tech, index) => (
                    <span key={index} className="tech-tag">{tech}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;