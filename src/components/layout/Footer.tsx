import { motion } from 'motion/react';
import { ArrowUp, ArrowUpRight, Mail, Sparkles } from 'lucide-react';
import { LinkedInIcon } from '../icons/SocialIcons';
import '../../styles/footer.css';

const footerLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Expertise', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Journey', href: '#journey' },
  { label: 'Contact', href: '#contact' },
];

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer-section">
      <div className="footer-container">
        <motion.div
          className="footer-main"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="footer-brand">
            <a href="#home" className="footer-logo">
              PREM<span>.</span>
            </a>

            <p>
              Exploring technology, building ideas, and creating
              meaningful digital experiences.
            </p>

            <div className="footer-socials">
              <a
                href="https://www.linkedin.com/in/prem-wirle-657530383/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <LinkedInIcon size={19} />
              </a>

              <a href="mailto:Premwirle@gmail.com" aria-label="Email">
                <Mail size={19} />
              </a>
            </div>
          </div>

          <div className="footer-navigation">
            <h3>EXPLORE</h3>

            <nav aria-label="Footer navigation">
              {footerLinks.map((link) => (
                <a key={link.label} href={link.href}>
                  {link.label}
                  <ArrowUpRight size={13} />
                </a>
              ))}
            </nav>
          </div>

          <div className="footer-message">
            <div className="footer-message-icon">
              <Sparkles size={18} />
            </div>

            <h3>Always building. Always learning.</h3>

            <p>
              The journey doesn't end here. There's always something
              new to discover, create, and improve.
            </p>

            <a href="#contact" className="footer-contact-link">
              Let's connect
              <ArrowUpRight size={16} />
            </a>
          </div>
        </motion.div>

        <div className="footer-divider" />

        <div className="footer-bottom">
          <p>
            © {currentYear} <span>Prem Wirle</span>. All rights reserved.
          </p>

          <p className="footer-made">Designed &amp; built with curiosity.</p>

          <a href="#home" className="footer-top-link">
            Back to top
            <ArrowUp size={15} />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;