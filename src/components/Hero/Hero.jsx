import React from 'react';
import { motion } from 'framer-motion';
import { Download, Mail } from 'lucide-react';
import styles from './Hero.module.css';

const Hero = () => {
  const roles = ['Full Stack Developer', 'Problem Solver', 'Open Source Contributor', 'Performance Obsessive'];
  const [roleIndex, setRoleIndex] = React.useState(0);
  const [currentText, setCurrentText] = React.useState('');
  const [isDeleting, setIsDeleting] = React.useState(false);

  React.useEffect(() => {
    const timeout = setTimeout(() => {
      const currentRole = roles[roleIndex];
      
      if (!isDeleting) {
        setCurrentText(currentRole.substring(0, currentText.length + 1));
        if (currentText === currentRole) {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        setCurrentText(currentRole.substring(0, currentText.length - 1));
        if (currentText === '') {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }
    }, isDeleting ? 50 : 100);

    return () => clearTimeout(timeout);
  }, [currentText, isDeleting, roleIndex]);

  return (
    <section className={styles.hero}>
      <div className={`container ${styles.heroContainer}`}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className={styles.content}
        >
          <h1 className={styles.title}>
            Sanoop <span className="accent-text-cyan">Sundaran</span>
          </h1>
          
          <motion.div 
            className={styles.tagline}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            <span className={styles.glitch} data-text={currentText}>
              {currentText}
              <span className={styles.cursor}></span>
            </span>
          </motion.div>
          
          <motion.p 
            className={styles.description}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            Full-stack Software Developer focused on the intersection of
            <br />
            web technologies & user-centered design.
          </motion.p>
          
          <motion.div 
            className={styles.ctaGroup}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.5 }}
          >
            <a href="#work" className={styles.primaryBtn}>
              <span className={styles.btnIcon}>{"</>"}</span> View Work
            </a>
            <a href="#contact" className={styles.secondaryBtn}>
              <Mail size={18} /> Contact Me
            </a>
            <a href="/resume.pdf" className={styles.iconBtn} aria-label="Download Resume" target="_blank" rel="noreferrer">
              <Download size={20} />
            </a>
          </motion.div>
        </motion.div>
      </div>
      
      {/* Background Decorative Elements */}
      <div className={styles.gridOverlay}></div>
    </section>
  );
};

export default Hero;
