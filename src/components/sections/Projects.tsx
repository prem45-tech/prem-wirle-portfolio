import { motion } from 'motion/react';
import {
  ArrowUpRight,
  BrainCircuit,
  ChartNoAxesCombined,
  Sparkles,
} from 'lucide-react';
import { GitHubIcon } from '../icons/SocialIcons';
import '../../styles/projects.css';

const projects = [
  {
    number: '01',
    title: 'FRUITSCAN AI',
    category: 'DEEP LEARNING / COMPUTER VISION',
    description:
      'An intelligent fruit freshness detection system that analyzes fruit images and predicts freshness levels using deep learning. Provides prediction confidence, probability analysis, visual insights, and storage recommendations.',
    technologies: ['Python', 'PyTorch', 'MobileNetV2', 'Flask', 'Computer Vision'],
    icon: BrainCircuit,
    className: 'project-fruitscan',
    github: 'https://github.com/prem45-tech/FRUITSCAN-AI',
    status: 'COMPLETED',
  },
  {
    number: '02',
    title: 'SmartSpend',
    category: 'DATA ANALYTICS / FINTECH',
    description:
      'A personal finance and expense analytics application that helps users track transactions, understand spending patterns, visualize financial data, and explore expense predictions.',
    technologies: ['Python', 'Streamlit', 'Pandas', 'Plotly'],
    icon: ChartNoAxesCombined,
    className: 'project-smartspend',
    github: 'https://github.com/prem45-tech/PremWirle',
    status: 'COMPLETED',
  },
];

function Projects() {
  return (
    <section className="projects-section" id="projects">
      <div className="projects-container">
        <motion.div
          className="projects-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="projects-eyebrow">
            <span /> SELECTED WORK
          </p>
          <h2>
            Ideas into <span>Reality.</span>
          </h2>
          <p>
            A collection of projects where curiosity meets code,
            experimentation, and problem-solving.
          </p>
        </motion.div>

        <div className="projects-list">
          {projects.map((project, index) => {
            const Icon = project.icon;

            return (
              <motion.article
                key={project.title}
                className={`project-card ${project.className}`}
                initial={{ opacity: 0, y: 45 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.7, delay: index * 0.12 }}
              >
                <div className="project-visual">
                  <div className="project-visual-grid" />
                  <div className="project-visual-number">{project.number}</div>

                  <motion.div
                    className="project-visual-orb"
                    whileHover={{ scale: 1.08, rotate: 12 }}
                    transition={{ duration: 0.5 }}
                  >
                    <Icon size={76} strokeWidth={1.2} />
                  </motion.div>

                  <div className="project-visual-label">
                    <Sparkles size={15} />
                    <span>BUILT WITH PURPOSE</span>
                  </div>
                </div>

                <div className="project-information">
                  <div className="project-topline">
                    <span>{project.category}</span>
                    <span className="project-status">
                      <span />
                      {project.status}
                    </span>
                  </div>

                  <h3>{project.title}</h3>
                  <p className="project-description">{project.description}</p>

                  <div className="project-technologies">
                    {project.technologies.map((technology) => (
                      <span key={technology}>{technology}</span>
                    ))}
                  </div>

                  <div className="project-actions">
                    {project.github ? (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-github"
                      >
                        <GitHubIcon size={18} />
                        View on GitHub
                        <ArrowUpRight size={17} />
                      </a>
                    ) : (
                      <span className="project-private-note">
                        <Sparkles size={16} />
                        Project showcase
                      </span>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        <motion.div
          className="projects-footer"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span>MORE IDEAS. MORE EXPERIMENTS. MORE TO BUILD.</span>
          <a href="#contact">
            Get in touch <ArrowUpRight size={16} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

export default Projects;