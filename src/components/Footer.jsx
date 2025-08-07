import React from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiFacebook, FiInstagram, FiYoutube, FiMail } from 'react-icons/fi';
import './Footer.css';

const Footer = () => {
  const socialLinks = [
    { icon: <FiGithub size={20} />, url: 'https://github.com/software-wala' },
    { icon: <FiLinkedin size={20} />, url: '#' },
    { icon: <FiFacebook size={20} />, url: 'https://www.facebook.com/shishir.pro33/' },
    { icon: <FiInstagram size={20} />, url: 'https://www.instagram.com/modelposes.more/' },
    { icon: <FiYoutube size={20} />, url: 'https://www.youtube.com/@HeNepali' },
    { icon: <FiMail size={20} />, url: 'mailto:nepalithe735@gmail.com' },
  ];

  return (
    <footer className="footer">
      <div className="footer-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="footer-content"
        >
          <div className="footer-brand">
            <motion.a 
              href="#hero"
              whileHover={{ scale: 1.05 }}
              className="footer-name"
            >
              Shishir Nepal
            </motion.a>
            <p className="footer-title">Tech Educator & Social Entrepreneur</p>
          </div>

          <div className="footer-social">
            <div className="footer-social-icons">
              {socialLinks.map((link, index) => (
                <motion.a
                  key={index}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -5, scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                  className="footer-social-icon"
                >
                  {link.icon}
                </motion.a>
              ))}
            </div>
            <p className="footer-copyright">
              © {new Date().getFullYear()} All rights reserved
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="footer-divider"
        >
          <p className="footer-built-with">
            Built with React, Tailwind CSS, and Framer Motion
          </p>
          <p className="footer-credit">
            Designed and developed by Shishir Nepal
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;