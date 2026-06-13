import { motion } from 'framer-motion';
import './About.css';

const fadeIn = {
  hidden: { opacity: 0, y: 40 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay, ease: 'easeOut' },
  }),
};

function About() {
  return (
    <section className="about" id="about">
      <div className="about-grid">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          <motion.div variants={fadeIn} custom={0}>
            <div className="about-label">About</div>
          </motion.div>
          <motion.h2 className="about-heading" variants={fadeIn} custom={0.15}>
            Math mind,<br />
            <span className="highlight">human heart.</span>
          </motion.h2>
        </motion.div>

        <motion.div
          className="about-text"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          <motion.p className="lead" variants={fadeIn} custom={0.2}>
            I&apos;m Ocean, a Mathematics student at UC Irvine, currently based in Tianjin. I believe the best ideas live at the intersection of logic and intuition.
          </motion.p>
          <motion.p variants={fadeIn} custom={0.35}>
            When I&apos;m not immersed in problem sets, you&apos;ll find me in the gym, on the basketball court, buried in a good book, or exploring new music. I&apos;m drawn to the patterns that connect seemingly unrelated things — whether it&apos;s a mathematical theorem, a perfectly executed play, or a well-crafted melody.
          </motion.p>
          <motion.p variants={fadeIn} custom={0.5}>
            This space is where I share my journey — the code I write, the ideas I wrestle with, and the people I hope to connect with along the way.
          </motion.p>

          <motion.div className="about-stats" variants={fadeIn} custom={0.6}>
            <div>
              <span className="stat-number">UCI</span>
              <span className="stat-label">Mathematics</span>
            </div>
            <div>
              <span className="stat-number">天津</span>
              <span className="stat-label">Home Base</span>
            </div>
            <div>
              <span className="stat-number">4</span>
              <span className="stat-label">Passions</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default About;
