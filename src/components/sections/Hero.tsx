import { motion } from 'motion/react';
import {
  ArrowDown,
  ArrowUpRight,
  BrainCircuit,
  Braces,
  ChartNoAxesCombined,
  Code2,
  Cpu,
  Database,
  GraduationCap,
  Layers,
  Sparkles,
  Terminal,
} from 'lucide-react';
import '../../styles/hero.css';

const floatingItems = [
  { label: 'Java', icon: Code2, type: 'current', position: 'tech-java' },
  { label: 'Python', icon: Terminal, type: 'current', position: 'tech-python' },
  { label: 'C', icon: Code2, type: 'current', position: 'tech-c' },
  { label: 'JavaScript', icon: Braces, type: 'current', position: 'tech-javascript' },
  { label: 'HTML', icon: Code2, type: 'current', position: 'tech-html' },
  { label: 'CSS', icon: Layers, type: 'current', position: 'tech-css' },
  { label: 'DSA', icon: BrainCircuit, type: 'current', position: 'tech-dsa' },
  { label: 'Data Analysis', icon: ChartNoAxesCombined, type: 'current', position: 'tech-data' },
  { label: 'ML Algorithms', icon: Cpu, type: 'current', position: 'tech-ml' },
  { label: 'Gen AI', icon: Sparkles, type: 'learning', position: 'tech-genai' },
  { label: 'AI / ML', icon: BrainCircuit, type: 'learning', position: 'tech-ai' },
  { label: 'DBMS', icon: Database, type: 'learning', position: 'tech-dbms' },
  { label: 'React', icon: Braces, type: 'learning', position: 'tech-react' },
  { label: 'TypeScript', icon: Code2, type: 'learning', position: 'tech-typescript' },
  { label: 'Deep Learning', icon: GraduationCap, type: 'learning', position: 'tech-deep' },
];

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-container">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="hero-intro">
            HELLO, WORLD! I'M <span>PREM WIRLE</span>
          </p>

          <h1 className="hero-heading">
            <span>I BUILD.</span>
            <span>I EXPLORE.</span>
            <span className="heading-highlight">
              I INNOVATE<span className="heading-period">.</span>
            </span>
          </h1>

          <p className="hero-description">
            Electronics and Computer Science engineering student passionate about
            building intelligent applications, exploring artificial intelligence,
            and turning creative ideas into meaningful digital experiences.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="hero-primary-button">
              Explore My Work <ArrowUpRight size={19} />
            </a>
            <a href="#contact" className="hero-secondary-button">
              Let's Connect <ArrowUpRight size={18} />
            </a>
          </div>

          <div className="hero-socials">
            <span className="hero-location">
              <span className="location-dot" />
              MUMBAI, INDIA
            </span>
          </div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.8, rotate: -8 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <div className="visual-grid" />
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="orbit orbit-three" />

          <motion.div
            className="hero-core"
            animate={{ rotate: 360 }}
            transition={{ duration: 35, repeat: Infinity, ease: 'linear' }}
          >
            <div className="core-inner">
              <div className="core-symbol">
                <Sparkles size={48} strokeWidth={1.4} />
              </div>
              <div className="core-text">
                BUILD
                <br />
                BEYOND
                <br />
                LIMITS.
              </div>
            </div>
          </motion.div>

          {floatingItems.map((item, index) => {
            const Icon = item.icon;
            const categoryClass =
              item.type === 'learning' ? 'learning-tech' : 'current-tech';

            return (
              <motion.div
                key={item.label}
                className={`floating-tech ${item.position} ${categoryClass}`}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1, y: [0, -7, 0] }}
                transition={{
                  opacity: { delay: 0.6 + index * 0.08 },
                  scale: { delay: 0.6 + index * 0.08 },
                  y: {
                    duration: 3 + (index % 4) * 0.4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: index * 0.15,
                  },
                }}
              >
                <Icon size={16} />
                <span>{item.label}</span>
              </motion.div>
            );
          })}

          <div className="visual-decoration decoration-one" />
          <div className="visual-decoration decoration-two" />
        </motion.div>
      </div>

      <motion.a
        href="#about"
        className="hero-scroll"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        <span>SCROLL TO EXPLORE</span>
        <ArrowDown size={17} />
      </motion.a>

      <div className="hero-bottom-label">
        <span>PORTFOLIO / 2026</span>
        <span>DESIGNED TO EXPLORE</span>
      </div>
    </section>
  );
}

export default Hero;