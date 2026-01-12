import React from 'react';
import { motion } from 'framer-motion';
import '../styles/About.css';

const About = () => {
  return (
    <section id="about" className="section-padding">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className="about-content">
          <motion.div
            className="about-text"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p>
              I am a passionate Frontend Developer based in Taipei. With over 3 years of experience in building digital products, I focus on creating accessible, pixel-perfect user interfaces that blend art and code.
            </p>
            <p>
              My journey started when I customized my first Tumblr theme. Since then, I've fallen in love with the process of turning ideas into reality using modern web technologies. I believe that good design is not just about how it looks, but how it works.
            </p>
            <div className="stats-grid">
              <div className="stat-item glass">
                <h3>3+</h3>
                <span>Years Exp.</span>
              </div>
              <div className="stat-item glass">
                <h3>50+</h3>
                <span>Projects</span>
              </div>
              <div className="stat-item glass">
                <h3>100%</h3>
                <span>Commitment</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
