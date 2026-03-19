import React, { useState, useEffect } from 'react';
import { motion, useScroll } from 'framer-motion';
import styles from './Navbar.module.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header 
      className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className={`container ${styles.navContainer}`}>
        <a href="#" className={styles.logo}>
          Sanoop<span className="accent-text-cyan">.</span>
        </a>
        
        <nav className={styles.nav}>
          <a href="#about" className={styles.navLink}>About</a>
          <a href="#work" className={styles.navLink}>Work</a>
          <a href="#contact" className={styles.navLink}>Contact</a>
        </nav>

        <a href="#contact" className={styles.ctaButton}>
          Hire Me
        </a>
      </div>
    </motion.header>
  );
};

export default Navbar;
