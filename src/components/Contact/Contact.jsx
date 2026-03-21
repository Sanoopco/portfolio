import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Send, Github, Linkedin, Twitter, Mail, MapPin, Coffee } from 'lucide-react';
import emailjs from '@emailjs/browser';
import styles from './Contact.module.css';

const socialLinks = [
  { icon: Github, label: 'GitHub', href: 'https://github.com/Sanoopco', color: 'cyan' },
  { icon: Linkedin, label: 'LinkedIn', href: 'https://linkedin.com/in/sanoopsundaran1', color: 'lime' },
  { icon: Twitter, label: 'Twitter / X', href: 'https://twitter.com/', color: 'cyan' },
];

const Contact = () => {
  const form = useRef();
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setError(false);

    try {
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        form.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );

      setSent(true);
      setFormData({ name: '', email: '', message: '' });
    } catch (err) {
      console.error('Email send failed:', err);
      setError(true);
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          Let's <span className="accent-text-cyan">Build</span> Together
        </motion.h2>

        <div className={styles.grid}>
          {/* Left: Info */}
          <motion.div
            className={styles.infoColumn}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <p className={styles.tagline}>
              Available for freelance &amp; full-time opportunities.
            </p>
            <p className={styles.bio}>
              Whether you have a product idea, need a technical co-founder, or just want to chat
              about tech — my inbox is always open.
            </p>

            <div className={styles.detailList}>
              <div className={styles.detailItem}>
                <Mail size={16} className={styles.detailIcon} />
                <a href="mailto:sanoopsundaran12@gmail.com" className={styles.detailLink}>
                  sanoopsundaran12@gmail.com
                </a>
              </div>
              <div className={styles.detailItem}>
                <MapPin size={16} className={styles.detailIcon} />
                <span>Ernakulam, Kerala, India</span>
              </div>
              <div className={styles.detailItem}>
                <Coffee size={16} className={styles.detailIcon} />
                <span>Fueled by coffee &amp; curiosity</span>
              </div>
            </div>

            <div className={styles.socialLinks}>
              {socialLinks.map(({ icon: Icon, label, href, color }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className={`${styles.socialBtn} ${styles[`social-${color}`]}`}
                  whileHover={{ y: -4, scale: 1.05 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <Icon size={20} />
                  <span>{label}</span>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            className={styles.formColumn}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.25 }}
          >
            {sent ? (
              <motion.div
                className={styles.successState}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
              >
                <div className={styles.successIcon}>✓</div>
                <h3>Message Sent!</h3>
                <p>Thanks for reaching out. I'll get back to you within 24 hours.</p>
                <button className={styles.resetBtn} onClick={() => setSent(false)}>
                  Send Another
                </button>
              </motion.div>
            ) : (
              <form ref={form} className={styles.form} onSubmit={handleSubmit} noValidate>
                <div className={styles.fieldGroup}>
                  <label className={styles.label} htmlFor="contact-name">
                    <span className="font-mono" style={{ color: 'var(--accent-cyan)' }}>01.</span> Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Your full name"
                    className={styles.input}
                    autoComplete="off"
                  />
                </div>

                <div className={styles.fieldGroup}>
                  <label className={styles.label} htmlFor="contact-email">
                    <span className="font-mono" style={{ color: 'var(--accent-cyan)' }}>02.</span> Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="your@email.com"
                    className={styles.input}
                    autoComplete="off"
                  />
                </div>

                <div className={styles.fieldGroup}>
                  <label className={styles.label} htmlFor="contact-message">
                    <span className="font-mono" style={{ color: 'var(--accent-cyan)' }}>03.</span> Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    placeholder="What are you building?"
                    className={`${styles.input} ${styles.textarea}`}
                    rows={5}
                  />
                </div>

                <motion.button
                  type="submit"
                  className={styles.submitBtn}
                  disabled={sending}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {sending ? (
                    <span className={styles.sending}>
                      <span className={styles.spinner} />
                      Sending...
                    </span>
                  ) : (
                    <>
                      <Send size={18} /> Send Message
                    </>
                  )}
                </motion.button>
                {error && (
                  <p className={styles.errorMessage}>
                    Something went wrong. Please try again or email me directly.
                  </p>
                )}
              </form>
            )}
          </motion.div>
        </div>
      </div>

      {/* Footer */}
      <motion.footer
        className={styles.footer}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4 }}
      >
        <p className={styles.footerText}>
          <span className="font-mono accent-text-cyan">{'// '}</span>
          Designed &amp; Built by{' '}
          <span className="accent-text-lime">Sanoop Sundaran</span> · {new Date().getFullYear()}
        </p>
      </motion.footer>
    </section>
  );
};

export default Contact;
