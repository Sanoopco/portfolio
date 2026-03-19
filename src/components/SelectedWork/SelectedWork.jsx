import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, ArrowUpRight } from 'lucide-react';
import styles from './SelectedWork.module.css';

const projects = [
  {
    id: 1,
    title: 'E-Commerce Platform',
    description: 'A full-stack e-commerce solution with real-time inventory, payment processing, and an AI-powered recommendation engine.',
    tags: ['React', 'Node.js', 'PostgreSQL', 'Stripe'],
    accent: 'cyan',
    size: 'large',
    github: '#',
    live: '#',
  },
  {
    id: 2,
    title: 'SaaS Dashboard',
    description: 'Analytics dashboard with live data streaming, customizable widgets, and role-based access control.',
    tags: ['Next.js', 'TypeScript', 'GraphQL'],
    accent: 'lime',
    size: 'small',
    github: '#',
    live: '#',
  },
  {
    id: 3,
    title: 'AI Chat Interface',
    description: 'A sleek, WebSocket-powered AI chat interface with markdown support and streaming responses.',
    tags: ['Python', 'FastAPI', 'WebSockets', 'React'],
    accent: 'lime',
    size: 'small',
    github: '#',
    live: '#',
  },
  {
    id: 4,
    title: 'Dev Portfolio v1',
    description: 'My first iteration of a personal portfolio — built with vanilla HTML, CSS, and JavaScript featuring a brutalist aesthetic.',
    tags: ['HTML', 'CSS', 'JavaScript'],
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
