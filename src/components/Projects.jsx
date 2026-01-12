import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import '../styles/Projects.css';

const Projects = () => {
  const projects = [
    {
      title: "E-Commerce Dashboard",
      description: "A comprehensive analytics dashboard for online retailers with real-time data visualization.",
      tags: ["React", "D3.js", "Firebase"],
      link: "#",
      github: "#"
    },
    {
      title: "Task Management App",
      description: "Collaborative task manager with drag-and-drop kanban boards and team features.",
      tags: ["Vue", "Vuex", "Node.js"],
      link: "#",
      github: "#"
    },
    {
      title: "AI Image Generator",
      description: "Web interface for generating images using Stable Diffusion API with gallery integration.",
      tags: ["Next.js", "OpenAI API", "Tailwind"],
      link: "#",
      github: "#"
    }
  ];

  return (
    <section id="projects" className="section-padding">
      <div className="container">
        <h2 className="section-title">Featured Projects</h2>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className="project-card glass"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
            >
              <div className="project-content">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-tags">
                  {project.tags.map(tag => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <div className="project-links">
                  <a href={project.github} className="icon-link"><Github size={20} /> Code</a>
                  <a href={project.link} className="icon-link"><ExternalLink size={20} /> Live Demo</a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
