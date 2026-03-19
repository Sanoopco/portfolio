import React from 'react';
import { motion } from 'framer-motion';
import { Hexagon } from 'lucide-react';
import styles from './About.module.css';

const About = () => {
  return (
    <section id="about" className="section">
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          Who I <span className="accent-text-cyan">Am</span>
        </motion.h2>

        <div className={styles.aboutContent}>
          <motion.div 
            className={styles.graphicColumn}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className={styles.hexagonWrapper}>
              <div className={styles.glowBg}></div>
              <div className={styles.borderHex}>
                <Hexagon size={80} className={styles.hexIcon} strokeWidth={1} />
                <div className={styles.innerDot}></div>
              </div>
            </div>
            <div className={styles.graphicText}>&gt; initializing identity</div>
          </motion.div>

          <motion.div 
            className={styles.textColumn}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h3 className={styles.roleTitle}>
              Software Developer <span className={styles.location}>| Ernakulam, Kerala</span>
            </h3>
            
            <p className={styles.bio}>
              I'm a <span className="accent-text-cyan">software developer with years of experience</span> building
              complex web applications. From front-end interfaces to backend
              architecture, I possess a deep <span className="accent-text-cyan">understanding and
              knowledge</span> in modern paradigms to craft robust and immersive
              digital products.
            </p>
            <p className={styles.bio}>
              I specialize in <span className="accent-text-lime">full-stack web technologies</span> — combining high-level
              design thinking with performant code architectures to deliver 
              <span className="accent-text-lime"> world-class UI/UX and seamless data flow</span>. I thrive in challenging
              environments, transforming abstract ideas into concrete digital features.
            </p>

            <div className={styles.statsContainer}>
              <div className={styles.statCard}>
                <h4 className={styles.statValue}>2+</h4>
                <p className={styles.statLabel}>Years Exp</p>
              </div>
              <div className={styles.statCard}>
                <h4 className={styles.statValue}>Full</h4>
                <p className={styles.statLabel}>Stack</p>
              </div>
              <div className={styles.statCard}>
                <h4 className={styles.statValue}>50+</h4>
                <p className={styles.statLabel}>Projects</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
