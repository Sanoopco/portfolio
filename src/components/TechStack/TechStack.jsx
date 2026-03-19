import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Server, Wrench } from 'lucide-react';
import styles from './TechStack.module.css';

const TechStack = () => {
  const frontend = ['React', 'Next.js', 'TailwindCSS', 'Framer Motion', 'TypeScript', 'JavaScript'];
  const backend = ['Node.js', 'Python', 'PostgreSQL', 'MongoDB', 'Prisma', 'REST API', 'GraphQL'];
  const tools = ['Git', 'Docker', 'AWS', 'Figma', 'Linux', 'Vim'];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section id="stack" className="section">
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          Tech <span className="accent-text-lime">Stack</span>
        </motion.h2>
        
        <p className={styles.intro}>
          Technologies I've worked with recently. I'm always learning and adapting to
          architectural changes across the digital landscape.
        </p>

        <div className={styles.categoryGrid}>
          {/* Frontend */}
          <motion.div 
            className={styles.category}
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
          >
            <h3 className={styles.categoryTitle}>
              <Code2 size={24} className={styles.iconCyan} />
              Frontend
            </h3>
            <div className={styles.pillContainer}>
              {frontend.map(tech => (
                <motion.div key={tech} className={styles.pill} variants={itemVariants}>
                  <span className={styles.bulletCyan}></span>
                  {tech}
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Backend */}
          <motion.div 
            className={styles.category}
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
          >
            <h3 className={styles.categoryTitle}>
              <Server size={24} className={styles.iconLime} />
              Backend
            </h3>
            <div className={styles.pillContainer}>
              {backend.map(tech => (
                <motion.div key={tech} className={styles.pill} variants={itemVariants}>
                  <span className={styles.bulletLime}></span>
                  {tech}
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Tools */}
          <motion.div 
            className={`${styles.category} ${styles.toolsCategory}`}
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
          >
            <h3 className={styles.categoryTitle}>
              <Wrench size={24} className={styles.iconSecondary} />
              Tools
            </h3>
            <div className={styles.pillContainer}>
              {tools.map(tech => (
                <motion.div key={tech} className={styles.pill} variants={itemVariants}>
                  <span className={styles.bulletSecondary}></span>
                  {tech}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default TechStack;
