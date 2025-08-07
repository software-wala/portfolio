// src/components/About.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { FiDownload, FiAward, FiUsers } from 'react-icons/fi';
import './About.css';

const About = () => {
  const stats = [
    { value: '5+', label: 'Years Experience', icon: <FiAward size={24} /> },
    { value: '200+', label: 'Students Taught', icon: <FiUsers size={24} /> },
    { value: '10+', label: 'Projects Completed', icon: <FiAward size={24} /> },
  ];

  return (
    <section id="about" className="about-section">
      <div className="about-container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="about-header"
        >
          <h2 className="about-title">About Me</h2>
          <div className="about-divider"></div>
        </motion.div>

        <div className="about-content">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="about-image-container"
          >
            <div className="about-placeholder" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="about-text-container"
          >
            <h3 className="about-subtitle">
              Education & <span className="about-cyan-text">Experience</span>
            </h3>
            
            <p className="about-paragraph">
              I hold a <span className="about-bold">Bachelor of Computer Application</span> from Oxford College of Engineering and Management. As a passionate educator and developer, I founded <span className="about-purple-text about-bold">Learn Plus</span> to provide quality online education and am a founding member of <span className="about-cyan-text about-bold">Samarpan Nepal</span>, dedicated to social welfare.
            </p>
            
            <p className="about-paragraph">
              My mission is to leverage technology to create accessible education opportunities while driving positive social change through community initiatives.
            </p>
            
            <div className="about-stats">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -10 }}
                  className="about-stat-card"
                >
                  <div className="about-stat-icon">{stat.icon}</div>
                  <div className="about-stat-value">{stat.value}</div>
                  <div className="about-stat-label">{stat.label}</div>
                </motion.div>
              ))}
            </div>
            
            <motion.a
              href="#"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="about-button"
            >
              <FiDownload className="about-button-icon" />
              Download Resume
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;