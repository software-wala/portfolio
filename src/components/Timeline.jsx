// src/components/Timeline.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { FiBook, FiUsers, FiBriefcase, FiAward } from 'react-icons/fi';
import './Timeline.css';

const Timeline = () => {
  const timelineItems = [
    {
      date: '2018 - 2022',
      title: 'BCA Degree',
      institution: 'Oxford College of Engineering and Management',
      icon: <FiBook />,
      description: 'Completed Bachelor of Computer Application with focus on software development and systems design.'
    },
    {
      date: '2020 - Present',
      title: 'Founder & Owner',
      institution: 'Learn Plus',
      icon: <FiUsers />,
      description: 'Founded online teaching platform providing courses in programming, web development, and computer fundamentals.'
    },
    {
      date: '2021 - Present',
      title: 'Co-Founder',
      institution: 'Samarpan Nepal',
      icon: <FiBriefcase />,
      description: 'Co-founded social welfare organization focused on education support, community development, and humanitarian aid.'
    },
    {
      date: '2022',
      title: 'Web Development Intern',
      institution: 'Tech Solutions Inc.',
      icon: <FiAward />,
      description: 'Developed responsive web applications using React.js and Node.js, collaborating with cross-functional teams.'
    }
  ];

  return (
    <section id="timeline" className="timeline-section">
      <div className="timeline-container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="timeline-header"
        >
          <h2 className="timeline-title">My Journey</h2>
          <div className="timeline-title-underline"></div>
        </motion.div>

        <div className="timeline-wrapper">
          {/* Timeline line */}
          <div className="timeline-line"></div>
          
          {timelineItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}
            >
              <div className="timeline-item-container">
                {index % 2 === 0 && (
                  <div className="timeline-empty-space"></div>
                )}
                
                <div className="timeline-content-wrapper">
                  <div className={`timeline-content ${index % 2 === 0 ? 'right' : 'left'}`}>
                    <div className="timeline-content-header">
                      <div className="timeline-icon">
                        {item.icon}
                      </div>
                      <div className="timeline-content-title">
                        <span className="timeline-date">{item.date}</span>
                        <h3 className="timeline-item-title">{item.title}</h3>
                      </div>
                    </div>
                    <p className="timeline-institution">{item.institution}</p>
                    <p className="timeline-description">{item.description}</p>
                  </div>
                </div>
                
                {/* Timeline dot */}
                <div className="timeline-dot"></div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Timeline;