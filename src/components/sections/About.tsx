import { motion } from 'motion/react';
import {
  ArrowUpRight,
  BrainCircuit,
  Code2,
  GraduationCap,
  Lightbulb,
  MapPin,
  Sparkles,
} from 'lucide-react';
import '../../styles/about.css';

const interests = [
  {
    icon: BrainCircuit,
    title: 'Artificial Intelligence',
    description: 'Exploring intelligent systems and machine learning.',
  },
  {
    icon: Code2,
    title: 'Software Development',
    description: 'Building useful applications and digital experiences.',
  },
  {
    icon: Lightbulb,
    title: 'Creative Technology',
    description: 'Turning ideas into innovative technical solutions.',
  },
];

function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-container">
        <motion.div
          className="about-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <p className="about-eyebrow">
            <span /> GET TO KNOW ME
          </p>
          <h2>
            Beyond the <span>Code.</span>
          </h2>
        </motion.div>

        <div className="about-layout">
          <motion.div
            className="about-main"
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
          >
            <div className="about-number">01 / ABOUT</div>

            <h3>
              Hello, I'm <span>Prem Wirle.</span>
            </h3>

            <p className="about-lead">
              An Electronics and Computer Science engineering student
              with a curiosity for technology and a passion for building
              things that make a difference.
            </p>

            <p className="about-description">
              I enjoy exploring the intersection of software development
              and artificial intelligence. From understanding algorithms
              to developing intelligent applications, I am constantly
              looking for opportunities to learn, experiment, and turn
              ideas into practical solutions.
            </p>

            <p className="about-description">
              I believe in learning by building. Every project gives me
              a chance to strengthen my technical foundation, solve
              problems creatively, and discover new possibilities in
              technology.
            </p>

            <div className="about-location">
              <MapPin size={17} />
              <span>MUMBAI, INDIA</span>
            </div>

            <a href="#projects" className="about-link">
              Explore my projects <ArrowUpRight size={18} />
            </a>
          </motion.div>

          <motion.div
            className="about-side"
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <div className="about-stat-card">
              <span className="about-card-label">ACADEMIC PERFORMANCE</span>
              <div className="about-stat-value">
                9.50<span>/10</span>
              </div>
              <p>Semester 1 SGPA</p>

              <div className="about-stat-decoration">
                <Sparkles size={25} />
              </div>
            </div>

            <div className="about-education-card">
              <div className="education-icon">
                <GraduationCap size={24} />
              </div>

              <span className="about-card-label">EDUCATION</span>
              <h4>B.E. Electronics and Computer Science</h4>
              <p className="education-institute">
                Vidyalankar Institute of Technology
              </p>
              <div className="education-divider" />
              <p className="education-detail">
                Building a foundation in engineering, computing,
                and emerging technologies.
              </p>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="about-interests"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="interests-heading">
            <span>02 / WHAT DRIVES ME</span>
            <h3>
              Areas I'm <span>Passionate About.</span>
            </h3>
          </div>

          <div className="interests-grid">
            {interests.map((interest, index) => {
              const Icon = interest.icon;

              return (
                <motion.div
                  key={interest.title}
                  className="interest-card"
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.25 }}
                >
                  <div className="interest-icon">
                    <Icon size={23} />
                  </div>
                  <span className="interest-index">0{index + 1}</span>
                  <h4>{interest.title}</h4>
                  <p>{interest.description}</p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default About;