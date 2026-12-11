import { motion } from 'motion/react';
import {
  ArrowUpRight,
  Download,
  FileText,
  Mail,
  MapPin,
  Phone,
  Sparkles,
} from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '../icons/SocialIcons';
import '../../styles/contact.css';

const resumeFilename = 'Prem-Wirle-Internship-Resume.pdf';

const contactLinks = [
  {
    title: 'GitHub',
    subtitle: 'Explore my projects and code',
    href: 'https://github.com/prem45-tech',
    icon: GitHubIcon,
    external: true,
  },
  {
    title: 'LinkedIn',
    subtitle: 'Connect with me professionally',
    href: 'https://www.linkedin.com/in/prem-wirle-657530383/',
    icon: LinkedInIcon,
    external: true,
  },
  {
    title: 'Email',
    subtitle: 'Drop me a message',
    href: 'mailto:Premwirle@gmail.com',
    icon: Mail,
    external: false,
  },
  {
    title: 'Phone',
    subtitle: 'Call or reach out directly',
    href: 'tel:+919158671022',
    icon: Phone,
    external: false,
  },
  {
    title: 'Download résumé',
    subtitle: 'One-page PDF · ML and software development',
    href: `${import.meta.env.BASE_URL}${resumeFilename}`,
    icon: FileText,
    external: false,
    download: resumeFilename,
  },
];

function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">
        <motion.div
          className="contact-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="contact-eyebrow">
            <Sparkles size={15} />
            <span>LET'S CONNECT</span>
          </div>

          <h2>
            Have an idea?
            <br />
            <span>Let's build it.</span>
          </h2>

          <p>
            I'm always interested in exploring new ideas, collaborating on
            meaningful projects, and connecting with people who love
            technology as much as I do.
          </p>
        </motion.div>

        <div className="contact-content">
          <motion.div
            className="contact-main-card"
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="contact-card-glow" />

            <div className="contact-card-content">
              <span className="contact-card-label">
                START A CONVERSATION
              </span>

              <h3>
                Let's turn
                <br />
                ideas into <span>reality.</span>
              </h3>

              <p>
                Whether you have a project in mind, an opportunity, or simply
                want to say hello, my inbox is always open.
              </p>

              <a
                href="mailto:Premwirle@gmail.com"
                className="contact-email-button"
              >
                <Mail size={18} />
                Send me an email
                <ArrowUpRight size={18} />
              </a>
            </div>

            <div className="contact-location">
              <MapPin size={16} />
              <span>Mumbai, India</span>
            </div>
          </motion.div>

          <motion.div
            className="contact-links"
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <span className="contact-links-label">LINKS &amp; RÉSUMÉ</span>

            {contactLinks.map((link, index) => {
              const Icon = link.icon;
              const ActionIcon = link.download ? Download : ArrowUpRight;

              return (
                <motion.a
                  key={link.title}
                  href={link.href}
                  download={link.download}
                  target={link.external ? '_blank' : undefined}
                  rel={link.external ? 'noopener noreferrer' : undefined}
                  className="contact-link-card"
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: 0.2 + index * 0.1,
                  }}
                  whileHover={{ x: 6 }}
                >
                  <div className="contact-link-icon" aria-hidden="true">
                    <Icon size={21} />
                  </div>

                  <div className="contact-link-info">
                    <h4>{link.title}</h4>
                    <p>{link.subtitle}</p>
                  </div>

                  <ActionIcon
                    size={18}
                    className="contact-link-arrow"
                    aria-hidden="true"
                  />
                </motion.a>
              );
            })}
          </motion.div>
        </div>

        <motion.div
          className="contact-bottom"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span>OPEN TO IDEAS. OPEN TO OPPORTUNITIES.</span>
          <span>LET'S CREATE SOMETHING MEANINGFUL.</span>
        </motion.div>
      </div>
    </section>
  );
}

export default Contact;