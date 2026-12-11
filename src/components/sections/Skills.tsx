
import { motion } from 'motion/react';
import {
  Code2,
  Terminal,
  Braces,
  Layers,
  BrainCircuit,
  ChartNoAxesCombined,
  Cpu,
} from 'lucide-react';
import '../../styles/skills.css';

const skills = [
  { name: 'Java', icon: Code2 },
  { name: 'Python', icon: Terminal },
  { name: 'C', icon: Code2 },
  { name: 'JavaScript', icon: Braces },
  { name: 'HTML', icon: Code2 },
  { name: 'CSS', icon: Layers },
  { name: 'DSA', icon: BrainCircuit },
  { name: 'Data Analysis', icon: ChartNoAxesCombined },
  { name: 'ML Algorithms', icon: Cpu },
];

function Skills() {
  return (
    <section className="skills-section" id="skills">
      <div className="skills-container">
        <motion.div
          className="skills-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="skills-eyebrow">
            <span></span> MY TECHNICAL TOOLKIT
          </p>

          <h2>
            Skills & <span>Expertise.</span>
          </h2>

          <p>
            Technologies and concepts I use to develop applications,
            solve problems and work with data.
          </p>
        </motion.div>

        <div className="skills-grid">
          {skills.map((skill, index) => {
            const Icon = skill.icon;

            return (
              <motion.div
                className="skill-card"
                key={skill.name}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.07 }}
                whileHover={{ y: -7 }}
              >
                <div className="skill-icon">
                  <Icon size={27} />
                </div>

                <h3>{skill.name}</h3>

                <div className="skill-card-line"></div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Skills;
