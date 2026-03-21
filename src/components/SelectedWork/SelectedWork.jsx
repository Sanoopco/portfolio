import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, ArrowUpRight } from 'lucide-react';
import styles from './SelectedWork.module.css';

const projects = [
  {
    id: 1,
    title: 'Global Pay API',
    description: 'Designed and developed a robust RESTful API for Global Pay — a core component of the Centralised Money Exchange and Transfer System (CMETS). Enables cross-border remittances, mobile transactions, and bill payments at scale.',
    tags: ['Node.js', 'Express', 'Rest API', 'JSON', 'MSSQL'],
    accent: 'cyan',
    size: 'large',
    github: '#',
    live: '#',
  },
  {
    id: 2,
    title: 'Wage Protection System (WPS)',
    description: 'Designed and integrated a WPS module into the Centralised Money Exchange and Transfer Software (CMETS) for Global Money Exchange Co. LLC, Oman — enabling automated payroll processing, regulatory compliance, and secure salary disbursements for corporate clients at scale.',
    tags: ['HTML/CSS', 'JavaScript', 'PHP', 'MSSQL'],
    accent: 'lime',
    size: 'small',
    github: '#',
    live: '#',
  },
  {
    id: 3,
    title: 'Tweedle',
    description: 'Contributed to the development of a full-stack ticketing platform built with Python Django. Supported the implementation of issue tracking, reporting features, and efficient handling of large datasets for enterprise support operations.',
    tags: ['Python', 'Django', 'MSSQL', 'HTML/CSS', 'JavaScript'],
    accent: 'lime',
    size: 'small',
    github: '#',
    live: '#',
  },
  {
    id: 4,
    title: 'Dev Portfolio v1',
    description: 'My first personal portfolio built with React and Vite, featuring smooth animations powered by Framer Motion. A clean showcase of my work and skills with a modern, responsive design.',
    tags: ['HTML/CSS', 'JavaScript', 'React', 'Vite', 'Framer Motion'],
    accent: 'cyan',
    size: 'large',
    github: '#',
    live: '#',
  },
  {
    id: 5,
    title: 'Pinterest Clone',
    description: 'A full-stack Pinterest-inspired image sharing application built with a Python Django REST Framework backend and AngularJS frontend. Features user authentication, image uploading, and a dynamic pin board interface. Supports RESTful API communication between frontend and backend, with SQLite handling persistent data storage.',
    tags: ['HTML/CSS', 'JavaScript', 'Python', 'Django REST Framework', 'AngularJS', 'SQLite', 'RESTful API'],
    accent: 'cyan',
    size: 'wide',
    github: '#',
    live: '#',
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: 'easeOut' },
  }),
};

const SelectedWork = () => {
  return (
    <section id="work" className="section">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          Selected <span className="accent-text-cyan">Work</span>
        </motion.h2>

        <p className={styles.intro}>
          A curated selection of projects I've architected, built, and shipped. Each one reflects my
          problem-solving approach and attention to detail.
        </p>

        <div className={styles.bentoGrid}>
          {projects.map((project, i) => (
            <motion.article
              key={project.id}
              className={`${styles.card} ${styles[project.size]} ${styles[`accent-${project.accent}`]}`}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
            >
              <div className={styles.cardGlow} />
              <div className={styles.cardInner}>
                <div className={styles.cardHeader}>
                  <span className={styles.projectIndex}>0{project.id}</span>
                  <div className={styles.cardLinks}>
                    <a href={project.github} aria-label="View source" className={styles.iconLink} target="_blank" rel="noreferrer">
                      <Github size={18} />
                    </a>
                    <a href={project.live} aria-label="View live" className={styles.iconLink} target="_blank" rel="noreferrer">
                      <ExternalLink size={18} />
                    </a>
                  </div>
                </div>

                <h3 className={styles.cardTitle}>{project.title}</h3>
                <p className={styles.cardDescription}>{project.description}</p>

                <div className={styles.cardFooter}>
                  <div className={styles.tags}>
                    {project.tags.map((tag) => (
                      <span key={tag} className={styles.tag}>{tag}</span>
                    ))}
                  </div>
                  <motion.a
                    href={project.live}
                    className={styles.viewBtn}
                    whileHover={{ x: 4 }}
                    target="_blank"
                    rel="noreferrer"
                  >
                    View <ArrowUpRight size={16} />
                  </motion.a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SelectedWork;
