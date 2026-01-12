import React from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';
import '../styles/Contact.css';

const Contact = () => {
  return (
    <section id="contact" className="section-padding">
      <div className="container">
        <h2 className="section-title">Get In Touch</h2>
        <div className="contact-wrapper glass">
          <div className="contact-info">
            <h3>Let's Talk</h3>
            <p>I'm currently open to new opportunities and collaborations. Whether you have a question or just want to say hi, I'll try my best to get back to you!</p>
            
            <div className="info-item">
              <Mail className="info-icon" />
              <span>alex.morgan@example.com</span>
            </div>
            <div className="info-item">
              <Phone className="info-icon" />
              <span>+886 912 345 678</span>
            </div>
            <div className="info-item">
              <MapPin className="info-icon" />
              <span>Taipei, Taiwan</span>
            </div>
          </div>
          
          <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
            <div className="form-group">
              <label>Name</label>
              <input type="text" placeholder="Your Name" />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input type="email" placeholder="Your Email" />
            </div>
            <div className="form-group">
              <label>Message</label>
              <textarea placeholder="Your Message" rows="4"></textarea>
            </div>
            <button type="submit" className="btn btn-primary">Send Message</button>
          </form>
        </div>
        
        <footer className="footer">
          <p>© {new Date().getFullYear()} Alex Morgan. Built with React & Vite.</p>
        </footer>
      </div>
    </section>
  );
};

export default Contact;
