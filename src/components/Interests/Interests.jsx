import { motion } from 'framer-motion';
import './Interests.css';

const interests = [
  {
    id: 'fitness',
    icon: '🏋️',
    name: 'Fitness',
    desc: 'The discipline of showing up. Iron therapy and the pursuit of becoming stronger — physically and mentally.',
  },
  {
    id: 'hoops',
    icon: '🏀',
    name: 'Basketball',
    desc: 'Where intuition meets geometry. Every play is a problem to solve, every shot a bet on yourself.',
  },
  {
    id: 'reading',
    icon: '📚',
    name: 'Reading',
    desc: 'Quiet conversations with brilliant minds. From fiction to philosophy, books are my time machines.',
  },
  {
    id: 'music',
    icon: '🎵',
    name: 'Music',
    desc: 'The universal language. Building playlists is like building worlds — every track a different color.',
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 60 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.12, ease: 'easeOut' },
  }),
};

const headerFade = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

function Interests() {
  return (
    <section className="interests" id="interests">
      <motion.div
        className="interests-header"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <motion.div variants={headerFade}>
          <div className="interests-label">What I Love</div>
        </motion.div>
        <motion.h2 className="interests-heading" variants={headerFade}>
          Beyond the math.
        </motion.h2>
      </motion.div>

      <div className="interests-grid">
        {interests.map((item, i) => (
          <motion.div
            key={item.id}
            className={`interest-card ${item.id}`}
            custom={i}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            variants={cardVariants}
            whileHover={{ scale: 1.03 }}
            transition={{ duration: 0.3 }}
          >
            <span className="interest-icon">{item.icon}</span>
            <h3 className="interest-name">{item.name}</h3>
            <p className="interest-desc">{item.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Interests;
