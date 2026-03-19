import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, GraduationCap } from 'lucide-react';
import styles from './WorkHistory.module.css';

const history = [
  {
    id: 1,
    type: 'work',
    role: 'Full-Stack Developer',
    org: 'Freelance',
    period: '2023 — Present',
    location: 'Remote',
    description:
      'Building and maintaining web applications for global clients. Delivered e-commerce platforms, SaaS dashboards, and custom CMS solutions using React, Node.js, and cloud infrastructure.',
    tags: ['React', 'Node.js', 'AWS', 'PostgreSQL'],
    accent: 'cyan',
  },
  {
    id: 2,
    type: 'work',
    role: 'Junior Web Developer',
    org: 'Startup — Kerala',
    period: '2022 — 2023',
    location: 'Ernakulam, IN',
    description:
      'Contributed to front-end development for a B2B SaaS product. Improved load times by 40% through code-splitting and lazy-loading strategies. Collaborated closely with designers to implement pixel-perfect UI components.',
    tags: ['Vue.js', 'TypeScript', 'REST API'],
    accent: 'lime',
  },
  {
    id: 3,
    type: 'education',
    role: 'B.Tech — Computer Science',
    org: 'MG University',
    period: '2018 — 2022',
    location: 'Kerala, IN',
    description:
      'Graduated with honours, specializing in software engineering and distributed systems. Led the college tech club and organized three consecutive national-level hackathons.',
    tags: ['C++', 'Data Structures', 'Algorithms', 'OS'],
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
