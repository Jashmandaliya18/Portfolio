import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { SiCodeforces, SiCodechef, SiLeetcode } from 'react-icons/si';
import { HiArrowDown } from 'react-icons/hi';
import { useParallax, useMouseContext } from '../context/MouseContext';
import Hoverable from './Hoverable';
import ScrollReveal from './ScrollReveal';
import './Hero.css';

const titles = [
  'Full Stack Developer',
  'Competitive Programmer',
  'MERN Stack Enthusiast',
  'Problem Solver',
];

export default function Hero() {
  const [titleIndex, setTitleIndex] = useState(0);
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const { normalizedPosition, isMobile } = useMouseContext();

  // Parallax styles at different depths
  const parallaxBg = useParallax(0.015);
  const parallaxContent = useParallax(0.025);
  const parallaxImage = useParallax(0.04, true);
  const parallaxFloat1 = useParallax(0.06);
  const parallaxFloat2 = useParallax(0.05);
  const parallaxFloat3 = useParallax(0.07);

  useEffect(() => {
    const currentTitle = titles[titleIndex];
    let timeout;

    if (!isDeleting && text === currentTitle) {
      timeout = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && text === '') {
      setIsDeleting(false);
      setTitleIndex((prev) => (prev + 1) % titles.length);
    } else {
      timeout = setTimeout(() => {
        setText(
          isDeleting
            ? currentTitle.substring(0, text.length - 1)
            : currentTitle.substring(0, text.length + 1)
        );
      }, isDeleting ? 40 : 80);
    }

    return () => clearTimeout(timeout);
  }, [text, isDeleting, titleIndex]);

  return (
    <section className="hero" id="hero">
      {/* Decorative elements with parallax */}
      <div className="hero__decoration hero__decoration--1" style={parallaxBg} />
      <div className="hero__decoration hero__decoration--2" style={parallaxBg} />
      <div className="hero__decoration hero__decoration--3" style={parallaxBg} />

      <div className="hero__inner container">
        <ScrollReveal variant="fadeLeft" duration={0.8}>
          <div className="hero__content" style={parallaxContent}>
            <motion.div
              className="hero__greeting"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              <span className="hero__greeting-line" />
              <span className="hero__greeting-text">Hello, I'm</span>
            </motion.div>

            <motion.h1
              className="hero__name"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.7 }}
            >
              Jash{' '}
              <span className="glow-text">Mandaliya</span>
            </motion.h1>

            <motion.div
              className="hero__title-wrapper"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.5 }}
            >
              <span className="hero__title-prefix">&gt; </span>
              <span className="hero__typed-text">{text}</span>
              <span className="hero__cursor">|</span>
            </motion.div>

            <motion.p
              className="hero__description"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.6 }}
            >
              B.Tech Computer Science student at Nirma University with a passion for
              building scalable web applications and solving complex algorithmic challenges.
              Rated <span className="glow-text">Pupil on Codeforces</span> with 400+ problems solved.
            </motion.p>

            <motion.div
              className="hero__actions"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1, duration: 0.5 }}
            >
              <Hoverable hoverType="click" as="span">
                <a href="#projects" className="btn btn-primary">
                  View Projects
                </a>
              </Hoverable>
              <Hoverable hoverType="click" as="span">
                <a href="#contact" className="btn btn-outline">
                  Contact Me
                </a>
              </Hoverable>
            </motion.div>

            <motion.div
              className="hero__socials"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.3, duration: 0.5 }}
            >
              {[
                { icon: <FaGithub />, url: 'https://github.com/Jashmandaliya18', label: 'GitHub' },
                { icon: <FaLinkedinIn />, url: 'https://www.linkedin.com/in/jash-mandaliya-800611296/', label: 'LinkedIn' },
                { icon: <SiCodeforces />, url: 'https://codeforces.com/profile/Jash_Mandaliya', label: 'Codeforces' },
                { icon: <SiCodechef />, url: 'https://www.codechef.com/users/k_h_o_n_s_h_u', label: 'CodeChef' },
                { icon: <SiLeetcode />, url: 'https://leetcode.com/u/Kya_Haal_Chaal/', label: 'LeetCode' },
              ].map((social, i) => (
                <Hoverable hoverType="default" as="span" key={i}>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hero__social-link"
                    aria-label={social.label}
                  >
                    {social.icon}
                  </a>
                </Hoverable>
              ))}
            </motion.div>
          </div>
        </ScrollReveal>

        <ScrollReveal variant="fadeRight" duration={0.8} delay={0.3}>
          <div className="hero__visual">
            <div className="hero__image-wrapper" style={parallaxImage}>
              <div className="hero__image-glow" />
              <div className="hero__image-ring hero__image-ring--1" />
              <div className="hero__image-ring hero__image-ring--2" />
              <motion.img
                src="/Jash_Photo.png"
                alt="Jash Mandaliya"
                className="hero__image"
                animate={{
                  y: [0, -8, 0],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
              {/* Removed floating badges for a cleaner portrait look */}
            </div>
          </div>
        </ScrollReveal>
      </div>

      <motion.a
        href="#about"
        className="hero__scroll-indicator"
        aria-label="Scroll down"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <HiArrowDown />
      </motion.a>
    </section>
  );
}
