import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, GraduationCap } from 'lucide-react';
import styles from './WorkHistory.module.css';

const history = [
  {
    id: 1,
    type: 'work',
    role: 'Senior Software Developer',
    org: 'Middle East Financial Software Solutions',
    period: '2023 — 2025',
    location: 'Kerala, IN',
    description:
      'Developed and maintained scalable web applications using Python, PHP, Node.js, and JavaScript. Built and integrated RESTful APIs for secure data exchange, optimized SQL databases for performance, and resolved production issues to ensure application stability. Collaborated with cross-functional teams to deliver features on time.',
    tags: ['Python', 'PHP', 'Node.js', 'JavaScript', 'REST API', 'SQL'],
    accent: 'lime',
  },
  {
    id: 2,
    type: 'education',
    role: 'BCA — Bachelor of Computer Applications',
    org: 'St. Thomas Arts & Science College - MG University',
    period: '2019 — 2022',
    location: 'Kerala, IN',
    description:
      'Completed a three-year undergraduate program in computer applications, building a strong foundation in programming, database management, and software development principles.',
    tags: ['C', 'C++', 'PHP', 'DBMS', 'Data Structures', 'Web Technologies'],
    accent: 'cyan',
  },
];

const lineVariants = {
  hidden: { scaleY: 0 },
  visible: { scaleY: 1, transition: { duration: 0.8, ease: 'easeInOut' } },
};

const cardVariants = {
  hidden: { opacity: 0, x: -30 },
  visible: (i) => ({
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, delay: i * 0.15, ease: 'easeOut' },
  }),
};

const WorkHistory = () => {
  return (
    <section id="experience" className="section">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          Work <span className="accent-text-lime">History</span>
        </motion.h2>

        <div className={styles.timeline}>
          {/* Animated vertical line */}
          <motion.div
            className={styles.timelineLine}
            variants={lineVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            style={{ originY: 0 }}
          />

          {history.map((item, i) => (
            <motion.div
              key={item.id}
              className={styles.timelineItem}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
            >
              {/* Dot on timeline */}
              <div className={`${styles.dot} ${styles[`dot-${item.accent}`]}`}>
                {item.type === 'work' ? (
                  <Briefcase size={14} />
                ) : (
                  <GraduationCap size={14} />
                )}
              </div>

              {/* Card */}
              <motion.div
                className={`${styles.card} ${styles[`border-${item.accent}`]}`}
                whileHover={{ x: 6, transition: { duration: 0.2 } }}
              >
                <div className={styles.cardTop}>
                  <div>
                    <h3 className={styles.role}>{item.role}</h3>
                    <p className={styles.org}>
                      {item.org}
                      <span className={styles.location}> · {item.location}</span>
                    </p>
                  </div>
                  <span className={`${styles.period} font-mono ${styles[`period-${item.accent}`]}`}>
                    {item.period}
                  </span>
                </div>

                <p className={styles.description}>{item.description}</p>

                <div className={styles.tags}>
                  {item.tags.map((tag) => (
                    <span key={tag} className={styles.tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WorkHistory;
