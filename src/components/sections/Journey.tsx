
import { motion } from 'motion/react';
import {
  GraduationCap,
  Award,
  BrainCircuit,
  Sparkles,
  Code2,
  Layers,
  BookOpen,
  Database,
  Cpu,
  Lightbulb,
} from 'lucide-react';
import '../../styles/journey.css';

const learningItems = [
  {
    icon: BrainCircuit,
    title: 'Artificial Intelligence & Machine Learning',
    description: 'Exploring machine learning concepts, algorithms and intelligent applications.',
    category: 'AI / ML',
  },
  {
    icon: Sparkles,
    title: 'Generative AI',
    description: 'Exploring generative models, LLMs, RAG and modern AI applications.',
    category: 'GENERATIVE AI',
  },
  {
    icon: Cpu,
    title: 'Deep Learning',
    description: 'Understanding neural networks, model architectures and deep learning techniques.',
    category: 'DEEP LEARNING',
  },
  {
    icon: Code2,
    title: 'React',
    description: 'Building interactive user interfaces with modern frontend development.',
    category: 'WEB DEVELOPMENT',
  },
  {
    icon: Layers,
    title: 'TypeScript',
    description: 'Exploring type-safe development and application architecture.',
    category: 'PROGRAMMING',
  },
  {
    icon: Database,
    title: 'Database Management Systems',
    description: 'Strengthening my understanding of databases and data management.',
    category: 'DBMS',
  },
];

function Journey() {
  return (
    <section className="journey-section" id="journey">
      <div className="journey-container">
        <motion.div
          className="journey-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="journey-eyebrow">
            <span></span> THE PATH SO FAR
          </p>

          <h2>
            Learning. Growing. <span>Building.</span>
          </h2>

          <p>
            My academic journey, milestones and the experiences
            shaping my growth as an engineer.
          </p>
        </motion.div>

        <div className="journey-education">
          <div className="journey-section-label">
            <GraduationCap size={21} />
            <span>01 / EDUCATION</span>
          </div>

          <motion.div
            className="education-timeline-card"
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
          >
            <div className="education-timeline-marker">
              <div className="education-marker-icon">
                <GraduationCap size={25} />
              </div>
              <div className="education-timeline-line"></div>
            </div>

            <div className="education-content">
              <div className="education-meta">
                <span className="education-current">
                  <span></span> CURRENTLY PURSUING
                </span>
                <span className="education-year">SECOND YEAR</span>
              </div>

              <h3>
                B.E. Electronics and <span>Computer Science</span>
              </h3>

              <h4>Vidyalankar Institute of Technology</h4>

              <p>
                Currently pursuing my second year of engineering,
                building a strong foundation in computing,
                electronics and emerging technologies.
              </p>

              <div className="semester-results">
                <div className="education-achievement">
                  <div className="achievement-icon">
                    <Award size={23} />
                  </div>
                  <div>
                    <span>SEMESTER 1</span>
                    <strong>9.50 <small>SGPA</small></strong>
                  </div>
                </div>

                <div className="education-achievement">
                  <div className="achievement-icon">
                    <Award size={23} />
                  </div>
                  <div>
                    <span>SEMESTER 2</span>
                    <strong>9.70 <small>SGPA</small></strong>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="learning-journey">
          <div className="journey-section-label">
            <BookOpen size={20} />
            <span>02 / CURRENTLY EXPLORING</span>
          </div>

          <div className="learning-intro">
            <h3>Curiosity <span>in Motion.</span></h3>
            <p>
              Beyond academics, I'm continuously expanding my
              technical knowledge and exploring new areas of technology.
            </p>
          </div>

          <div className="learning-grid">
            {learningItems.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.article
                  className="learning-card"
                  key={item.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.55, delay: index * 0.08 }}
                  whileHover={{ y: -6 }}
                >
                  <div className="learning-card-top">
                    <div className="learning-icon">
                      <Icon size={23} />
                    </div>
                    <span>0{index + 1}</span>
                  </div>

                  <span className="learning-category">
                    {item.category}
                  </span>

                  <h4>{item.title}</h4>
                  <p>{item.description}</p>
                  <div className="learning-card-line"></div>
                </motion.article>
              );
            })}
          </div>
        </div>

        <motion.div
          className="journey-quote"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <Sparkles size={24} />
          <p>
            "The goal isn't just to learn technology.
            It's to use it to build something meaningful."
          </p>
          <span>— PREM WIRLE</span>
        </motion.div>

        <motion.div
          className="journey-beyond"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Lightbulb size={22} />
          <div>
            <h3>Beyond the Classroom</h3>
            <p>
              I believe in learning by building — applying concepts
              through projects, experimentation and practical
              problem-solving.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Journey;
