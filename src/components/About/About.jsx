import React, { useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Hexagon } from 'lucide-react';
import styles from './About.module.css';

const About = () => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["20deg", "-20deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-20deg", "20deg"]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const [displayText, setDisplayText] = useState('');
  const fullText = "> initializing identity";
  
  useEffect(() => {
    let i = 0;
    const typingInterval = setInterval(() => {
      setDisplayText(fullText.substring(0, i));
      i++;
      if (i > fullText.length) {
        clearInterval(typingInterval);
        setTimeout(() => {
          setDisplayText('');
          // Restart animation logic could go here or use a dependency
        }, 5000);
      }
    }, 100);
    return () => clearInterval(typingInterval);
  }, [displayText === '']); // Simple restart logic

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
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
              rotateX,
              rotateY,
              transformStyle: "preserve-3d",
            }}
          >
            <div className={styles.hexagonWrapper} style={{ transform: "translateZ(50px)" }}>
              <motion.div 
                className={styles.glowBg}
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.5, 0.8, 0.5],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              ></motion.div>
              <motion.div 
                className={styles.borderHex}
                animate={{
                  rotate: [45, 50, 45],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <motion.div
                  animate={{
                    rotate: [-45, -55, -45],
                    scale: [1, 1.1, 1],
                  }}
                  transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  <Hexagon size={80} className={styles.hexIcon} strokeWidth={1} />
                </motion.div>
                <div className={styles.innerDot}></div>
              </motion.div>
            </div>
            <div className={styles.graphicText}>
              {displayText}
              <span className={styles.cursor}>_</span>
            </div>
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
