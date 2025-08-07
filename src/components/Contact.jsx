import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiPhone, FiMapPin, FiSend } from 'react-icons/fi';
import './Contact.css';
import { FiFacebook, FiInstagram, FiYoutube, FiGithub } from 'react-icons/fi';
import { FaTiktok } from 'react-icons/fa'; // TikTok is not in 'react-icons/fi'


const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      alert('Message sent successfully!');
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 1500);
  };

  const contactInfo = [
    { icon: <FiMail size={24} />, text: 'nepalithe735@gmail.com' },
    { icon: <FiPhone size={24} />, text: '+977 9764836248' },
    { icon: <FiMapPin size={24} />, text: 'Kathmandu, Nepal' }
  ];

  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="contact-header"
        >
          <h2 className="contact-title">Get In Touch</h2>
          <div className="contact-divider"></div>
        </motion.div>

        <div className="contact-grid">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="contact-info-title">Contact Information</h3>
            
            <div className="contact-info-list">
              {contactInfo.map((info, index) => (
                <motion.div 
                  key={index}
                  whileHover={{ x: 10 }}
                  className="contact-info-item"
                >
                  <div className="contact-info-icon">{info.icon}</div>
                  <p className="contact-info-text">{info.text}</p>
                </motion.div>
              ))}
            </div>
            
            <div className="contact-social-card">
              <h4 className="contact-social-title">Follow Me</h4>
              <p className="contact-social-text">
                Connect with me on social media for updates on my projects and initiatives.
              </p>
              <div className="contact-social-icons">
                {[
  { icon: <FiFacebook size={24} />, url: 'https://facebook.com/shishir.pro33' },
  { icon: <FiInstagram size={24} />, url: 'https://instagram.com/modelposes.more' },
  { icon: <FiYoutube size={24} />, url: 'https://youtube.com/@HeNepali' },
  { icon: <FiGithub size={24} />, url: 'https://github.com/software-wala' },
  { icon: <FaTiktok size={24} />, url: 'https://www.tiktok.com/@chilldaichill' }, // Replace with real link
].map((social, index) => (
  <motion.a
    key={index}
    href={social.url}
    target="_blank"
    rel="noopener noreferrer"
    whileHover={{ y: -5, scale: 1.1 }}
    whileTap={{ scale: 0.9 }}
    className="contact-social-icon"
  >
    {social.icon}
  </motion.a>
))}

              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="contact-form-card">
              <h3 className="contact-form-title">Send Me a Message</h3>
              
              <form onSubmit={handleSubmit}>
                <div className="contact-form-grid">
                  <div className="contact-form-group">
                    <label htmlFor="name" className="contact-form-label">Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="contact-form-input"
                      required
                    />
                  </div>
                  <div className="contact-form-group">
                    <label htmlFor="email" className="contact-form-label">Email</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="contact-form-input"
                      required
                    />
                  </div>
                </div>
                
                <div className="contact-form-group">
                  <label htmlFor="subject" className="contact-form-label">Subject</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="contact-form-input"
                    required
                  />
                </div>
                
                <div className="contact-form-group">
                  <label htmlFor="message" className="contact-form-label">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="5"
                    className="contact-form-textarea"
                    required
                  ></textarea>
                </div>
                
                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="contact-form-button"
                >
                  {isSubmitting ? (
                    'Sending...'
                  ) : (
                    <>
                      <FiSend className="contact-form-button-icon" />
                      Send Message
                    </>
                  )}
                </motion.button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;