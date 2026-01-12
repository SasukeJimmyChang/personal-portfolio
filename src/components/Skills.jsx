import React from 'react';
import { motion } from 'framer-motion';
import '../styles/Skills.css';

const Skills = () => {
  const skills = [
    { category: "Frontend", items: ["React", "Vue", "Next.js", "TailwindCSS", "Framer Motion"] },
    { category: "Languages", items: ["JavaScript (ES6+)", "TypeScript", "HTML5", "CSS3"] },
    { category: "Tools", items: ["Git", "Figma", "Webpack", "Vite", "VS Code"] },
    { category: "Backend", items: ["Node.js", "Express", "Firebase", "PostgreSQL"] }
  ];

  return (
    <section id="skills" className="section-padding">
      <div className="container">
        <h2 className="section-title">Tech Stack</h2>
        <div className="bento-grid">
          {skills.map((group, index) => (
            <motion.div
              key={group.category}
              className={`bento-item item-${index} glass`}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <h3>{group.category}</h3>
              <div className="skill-tags">
                {group.items.map((item) => (
                  <span key={item} className="skill-tag">{item}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
