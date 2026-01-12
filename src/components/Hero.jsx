import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Github, Linkedin, Twitter } from 'lucide-react';
import '../styles/Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero-section">
      <div className="container hero-content">
        <motion.div
          className="hero-text"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="greeting">Hello, I'm</span>
          <h1 className="name">Alex <span className="highlight">Morgan</span></h1>
          <h2 className="title">Frontend Developer <br /> & UI/UX Enthusiast</h2>
          <p className="description">
            I craft beautiful, accessible, and high-performance web experiences with modern technologies. Let's build something amazing together.
          </p>

          <div className="cta-group">
            <a href="#projects" className="btn btn-primary">
              View My Work <ArrowRight size={20} />
            </a>
            <a href="#contact" className="btn btn-outline">
              Contact Me
            </a>
          </div>

          <div className="social-links">
            <a href="#" className="social-icon"><Github size={24} /></a>
            <a href="#" className="social-icon"><Linkedin size={24} /></a>
            <a href="#" className="social-icon"><Twitter size={24} /></a>
          </div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="abstract-shape shape-1 glass"></div>
          <div className="abstract-shape shape-2"></div>
          <div className="code-card glass">
            <div className="card-header">
              <span className="dot red"></span>
              <span className="dot yellow"></span>
              <span className="dot green"></span>
            </div>
            <div className="code-content">
              <pre>
                <code>
                  <span className="keyword">const</span> <span className="function">developer</span> = <span className="brace">{'{'}</span><br/>
                  &nbsp;&nbsp;<span className="key">name</span>: <span className="string">'Alex'</span>,<br/>
                  &nbsp;&nbsp;<span className="key">skills</span>: <span className="bracket">['</span>React<span className="bracket">'</span>, <span className="string">'Next.js'</span><span className="bracket">]</span>,<br/>
                  &nbsp;&nbsp;<span className="key">hardWorker</span>: <span className="boolean">true</span><br/>
                  <span className="brace">{'}'}</span>;
                </code>
              </pre>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="bg-glow glow-1"></div>
      <div className="bg-glow glow-2"></div>
    </section>
  );
};

export default Hero;
