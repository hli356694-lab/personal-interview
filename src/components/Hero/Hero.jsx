import { motion } from 'framer-motion';
import './Hero.css';

const nameVariants = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay, ease: 'easeOut' },
  },
});

function Hero() {
  return (
    <section className="hero">
      {/* Geometric Background */}
      <div className="geo-bg">
        <div className="geo-shape circle-1" />
        <div className="geo-shape circle-2" />
        <div className="geo-shape circle-3" />

        <div className="geo-line h h1" />
        <div className="geo-line h h2" />
        <div className="geo-line h h3" />
        <div className="geo-line h h4" />
        <div className="geo-line v v1" />
        <div className="geo-line v v2" />
        <div className="geo-line v v3" />

        <div className="geo-dot dot-1" /><div className="geo-dot dot-2" />
        <div className="geo-dot dot-3" /><div className="geo-dot dot-4" />
        <div className="geo-dot dot-5" /><div className="geo-dot dot-6" />
        <div className="geo-dot dot-7" /><div className="geo-dot dot-8" />
        <div className="geo-dot dot-9" />

        <div className="geo-ring r1" />
        <div className="geo-ring r2" />
      </div>

      <motion.div className="hero-content" initial="hidden" animate="visible">
        <motion.div variants={fadeUp(0)}>
          <div className="hero-tag">Mathematics · UCI</div>
        </motion.div>

        <motion.h1 className="hero-name" variants={nameVariants}>Ocean</motion.h1>

        <motion.p className="hero-subtitle" variants={fadeUp(0.4)}>
          A math student from <em>Tianjin</em>,<br />
          exploring the patterns between numbers and life.
        </motion.p>
      </motion.div>

      <motion.div
        className="scroll-indicator"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.5 }}
        transition={{ delay: 1.2, duration: 0.6 }}
      >
        <span>Scroll</span>
        <div className="scroll-line" />
      </motion.div>
    </section>
  );
}

export default Hero;
