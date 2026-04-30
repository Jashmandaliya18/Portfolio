import { motion } from 'framer-motion';
import { FaGithub, FaLinkedinIn, FaHeart } from 'react-icons/fa';
import { SiCodeforces, SiCodechef, SiLeetcode } from 'react-icons/si';
import ScrollReveal from './ScrollReveal';
import Hoverable from './Hoverable';
import './Footer.css';

const socialLinks = [
  { icon: <FaGithub />, url: 'https://github.com/Jashmandaliya18', label: 'GitHub' },
  { icon: <FaLinkedinIn />, url: 'https://www.linkedin.com/in/jash-mandaliya-800611296/', label: 'LinkedIn' },
  { icon: <SiCodeforces />, url: 'https://codeforces.com/profile/Jash_Mandaliya', label: 'Codeforces' },
  { icon: <SiCodechef />, url: 'https://www.codechef.com/users/k_h_o_n_s_h_u', label: 'CodeChef' },
  { icon: <SiLeetcode />, url: 'https://leetcode.com/u/Kya_Haal_Chaal/', label: 'LeetCode' },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__glow" />
      <div className="container">
        <ScrollReveal variant="fadeUp" threshold={0.3}>
          <div className="footer__inner">
            <div className="footer__brand">
              <span className="navbar__logo-bracket">&lt;</span>
              <span className="navbar__logo-name">Jash Mandaliya</span>
              <span className="navbar__logo-bracket">/&gt;</span>
            </div>

            <div className="footer__socials">
              {socialLinks.map((link, i) => (
                <Hoverable hoverType="default" as="span" key={i}>
                  <motion.a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer__social-link"
                    aria-label={link.label}
                    whileHover={{ y: -4, boxShadow: '0 0 20px rgba(0, 240, 255, 0.3)' }}
                    whileTap={{ scale: 0.9 }}
                    transition={{ type: 'spring', stiffness: 400 }}
                  >
                    {link.icon}
                  </motion.a>
                </Hoverable>
              ))}
            </div>

            <p className="footer__copy">
              Crafted with <FaHeart className="footer__heart" /> by Jash Mandaliya &copy; {new Date().getFullYear()}
            </p>
            <p className="footer__tech">
              Built with React.js, Node.js & MongoDB
            </p>
          </div>
        </ScrollReveal>
      </div>
    </footer>
  );
}

