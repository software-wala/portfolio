// src/components/Projects.jsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiExternalLink, FiGithub, FiFacebook } from 'react-icons/fi';
import './Projects.css';

const Projects = () => {
  const [activeProject, setActiveProject] = useState(null);
  
  const projects = [
    {
      title: "Learn Plus",
      category: "Education",
      description: "Online teaching platform offering courses in programming, web development, and computer fundamentals.",
      technologies: ["React", "Node.js", "MongoDB"],
      link: "https://www.facebook.com/profile.php?id=61572307873197",
      icon: <FiFacebook size={20} />
    },
    {
      title: "Samarpan Nepal",
      category: "Social Welfare",
      description: "Platform for social welfare initiatives including education support and community development programs.",
      technologies: ["Next.js", "Tailwind CSS", "Firebase"],
      link: "#",
      icon: <FiExternalLink size={20} />
    },
    {
      title: "Portfolio Website",
      category: "Personal",
      description: "Interactive personal portfolio showcasing projects, skills, and professional journey.",
      technologies: ["React", "Framer Motion", "Tailwind CSS"],
      link: "https://github.com/software-wala",
      icon: <FiGithub size={20} />
    }
  ];

  return (
    <section id="projects" className="projects-section">
      <div className="projects-container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="projects-header"
        >
          <h2 className="projects-title">My Projects</h2>
          <div className="projects-title-underline"></div>
        </motion.div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -15 }}
              className={`project-card ${index === activeProject ? 'active' : ''}`}
            >
              <div 
                className="project-image"
                onClick={() => setActiveProject(index)}
              >
                <div className="project-image-placeholder" />
                <div className="project-image-overlay"></div>
                <div className="project-category">
                  <span>{project.category}</span>
                </div>
              </div>
              
              <div className="project-content">
                <div className="project-header">
                  <h3 className="project-name">{project.title}</h3>
                  <motion.a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.9 }}
                    className="project-link"
                  >
                    {project.icon}
                  </motion.a>
                </div>
                
                <p className="project-description">
                  {project.description}
                </p>
                
                <div className="project-technologies">
                  {project.technologies.map((tech, i) => (
                    <span 
                      key={i}
                      className="project-technology"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Certificate Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="certificate-section"
        >
          <div className="certificate-content">
            <h3 className="certificate-title">View My Internship Certificate</h3>
            <p className="certificate-description">
              See the official documentation of my professional internship experience and accomplishments.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="certificate-button"
            >
              View Certificate
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;