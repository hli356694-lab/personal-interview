import { motion } from 'framer-motion';
import './Contact.css';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay, ease: 'easeOut' },
  }),
};

function Contact() {
  return (
    <section className="contact" id="contact">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <motion.div variants={fadeUp} custom={0}>
          <div className="contact-label">Connect</div>
        </motion.div>
        <motion.h2 className="contact-heading" variants={fadeUp} custom={0.1}>
          Let&apos;s talk.
        </motion.h2>
        <motion.p className="contact-sub" variants={fadeUp} custom={0.2}>
          Always open to interesting conversations.
        </motion.p>
      </motion.div>

      <motion.div
        className="contact-links"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <motion.a
          href="https://github.com/hli356694-lab"
          target="_blank"
          rel="noopener noreferrer"
          className="contact-card github"
          variants={fadeUp}
          custom={0.3}
        >
          <span className="contact-icon">💻</span>
          <span>GitHub</span>
        </motion.a>

        <motion.a
          href="mailto:lhysg070920@163.com"
          className="contact-card email"
          variants={fadeUp}
          custom={0.4}
        >
          <span className="contact-icon">✉️</span>
          <span>Email</span>
        </motion.a>

        <motion.div
          className="contact-card wechat"
          variants={fadeUp}
          custom={0.5}
        >
          <span className="contact-icon">💬</span>
          <span>WeChat</span>
          <div className="wechat-popup">
            <span className="wechat-id">lhy070920-</span>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

export default Contact;
