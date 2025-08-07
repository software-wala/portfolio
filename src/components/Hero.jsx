import React from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiFacebook, FiInstagram, FiYoutube } from 'react-icons/fi';
import Particles from './Particles';
import './Hero.css';
import ShishirImage from "../assets/Shishir.png";





const Hero = () => {
  const socialLinks = [
    { icon: <FiGithub size={24} />, url: 'https://github.com/software-wala' },
    { icon: <FiLinkedin size={24} />, url: '#' },
    { icon: <FiFacebook size={24} />, url: 'https://www.facebook.com/shishir.pro33/' },
    { icon: <FiInstagram size={24} />, url: 'https://www.instagram.com/modelposes.more/' },
    { icon: <FiYoutube size={24} />, url: 'https://www.youtube.com/@HeNepali' },
  ];

  return (
    <section id="hero" className="hero-section">
      <Particles />
      <div className="hero-container">
        <div className="hero-content">
          <motion.div 
            className="hero-text"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.h1 
              className="hero-title"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              Hi, I'm <span className="hero-name-highlight">Shishir</span> Nepal
            </motion.h1>
            
            <motion.div 
              className="hero-subtitle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              <span className="hero-subtitle-item">Tech Educator</span>
              <span className="hero-subtitle-divider">|</span>
              <span className="hero-subtitle-item">Social Entrepreneur</span>
              <span className="hero-subtitle-divider">|</span>
              <span className="hero-subtitle-item">Developer</span>
            </motion.div>
            
            <motion.p 
              className="hero-description"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              Transforming education and communities through technology and social initiatives
            </motion.p>
            
            <motion.div 
              className="hero-social-links"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              {socialLinks.map((link, index) => (
                <motion.a
                  key={index}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.2, rotate: 10 }}
                  whileTap={{ scale: 0.9 }}
                  className="hero-social-link"
                >
                  {link.icon}
                </motion.a>
              ))}
            </motion.div>
            
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="hero-cta-button"
            >
              Get In Touch
            </motion.a>
          </motion.div>
          
          <motion.div 
            className="hero-image-container"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative">
            <img src={ShishirImage} alt="Shishir Nepal" className="hero-profile-image" />

              
              <div className="hero-decorative-circle-1"></div>
              <div className="hero-decorative-circle-2"></div>
              <div className="hero-decorative-circle-3"></div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;