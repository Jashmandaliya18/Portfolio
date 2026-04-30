import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiMenuAlt3, HiX } from 'react-icons/hi';
import Hoverable from './Hoverable';
import './Navbar.css';

const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'competitive', label: 'CP' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);

      const sections = navLinks.map(l => document.getElementById(l.id)).filter(Boolean);
      let current = '';
      for (const section of sections) {
        const rect = section.getBoundingClientRect();
        if (rect.top <= 200) current = section.id;
      }
      setActiveSection(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleClick = (id) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.nav
      className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}
      initial={{ y: -100, x: '-50%', opacity: 0 }}
      animate={{ y: 0, x: '-50%', opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="navbar__inner container">
        <Hoverable hoverType="default">
          <a href="#" className="navbar__logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <span className="navbar__logo-bracket">&lt;</span>
            <span className="navbar__logo-name">JM</span>
            <span className="navbar__logo-bracket">/&gt;</span>
          </a>
        </Hoverable>

        <motion.ul 
          className={`navbar__links ${menuOpen ? 'navbar__links--open' : ''}`}
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.2 } }
          }}
        >
          {navLinks.map(link => (
            <motion.li 
              key={link.id}
              variants={{
                hidden: { opacity: 0, y: -20 },
                visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300 } }
              }}
            >
              <Hoverable hoverType="default">
                <button
                  className={`navbar__link ${activeSection === link.id ? 'navbar__link--active' : ''}`}
                  onClick={() => handleClick(link.id)}
                >
                  {link.label}
                </button>
              </Hoverable>
            </motion.li>
          ))}
          <motion.li
            variants={{
              hidden: { opacity: 0, scale: 0.8 },
              visible: { opacity: 1, scale: 1, transition: { type: 'spring', stiffness: 300 } }
            }}
          >
            <Hoverable hoverType="click">
              <a
                href="/Jash_Mandaliya_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                download="Jash_Mandaliya_Resume.pdf"
                className="btn btn-primary navbar__resume-btn"
              >
                Resume
              </a>
            </Hoverable>
          </motion.li>
        </motion.ul>

        <Hoverable hoverType="click">
          <button
            className={`navbar__toggle ${menuOpen ? 'navbar__toggle--open' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <HiX size={28} /> : <HiMenuAlt3 size={24} />}
          </button>
        </Hoverable>
      </div>
    </motion.nav>
  );
}

