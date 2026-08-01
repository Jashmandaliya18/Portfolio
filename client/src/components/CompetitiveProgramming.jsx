import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SiCodeforces, SiCodechef, SiLeetcode } from 'react-icons/si';
import { FaExternalLinkAlt, FaTrophy, FaStar } from 'react-icons/fa';
import ScrollReveal from './ScrollReveal';
import Hoverable from './Hoverable';
import './CompetitiveProgramming.css';

const platforms = [
  {
    id: 'leetcode',
    name: 'LeetCode',
    icon: <SiLeetcode />,
    rating: 1782,
    maxRating: '1782',
    problems: '500+',
    color: 'purple',
    url: 'https://leetcode.com/u/Kya_Haal_Chaal/',
    description: 'Consistently solving algorithmic challenges and participating in weekly contests.',
    accent: '#a855f7'
  },
  {
    id: 'codeforces',
    name: 'Codeforces',
    icon: <SiCodeforces />,
    rating: 1232,
    maxRating: '1232',
    rank: 'Pupil',
    problems: '400+',
    color: 'cyan',
    url: 'https://codeforces.com/profile/Jash_Mandaliya',
    description: 'Active participant in Div. 2 and Div. 3 contests, focusing on advanced data structures.',
    accent: '#00f0ff'
  },
  {
    id: 'codechef',
    name: 'CodeChef',
    icon: <SiCodechef />,
    rating: 1542,
    maxRating: '1542',
    rank: '2-Star',
    color: 'orange',
    url: 'https://www.codechef.com/users/k_h_o_n_s_h_u',
    description: 'Participating in monthly contests and star challenges to sharpen speed and accuracy.',
    accent: '#f59e0b'
  }
];

export default function CompetitiveProgramming() {
  const [activePlatform, setActivePlatform] = useState(platforms[0]);

  return (
    <section className="section" id="competitive">
      <div className="container">
        <ScrollReveal>
          <div className="section-header">
            <span className="section-label">// competitive edge</span>
            <h2 className="section-title">Algorithmic Journey</h2>
            <p className="section-subtitle">
              Pushing my limits across top coding platforms and mastering complex data structures.
            </p>
          </div>
        </ScrollReveal>

        <div className="cp-dashboard">
          {}
          <ScrollReveal variant="fadeLeft" className="cp-menu">
            {platforms.map((p) => (
              <Hoverable hoverType="click" key={p.id}>
                <div
                  className={`cp-menu-item ${activePlatform.id === p.id ? 'cp-menu-item--active' : ''}`}
                  onClick={() => setActivePlatform(p)}
                  style={{ '--accent': p.accent }}
                >
                  <div className="cp-menu-icon" style={{ color: activePlatform.id === p.id ? p.accent : 'var(--clr-text-muted)' }}>
                    {p.icon}
                  </div>
                  <div className="cp-menu-info">
                    <h3>{p.name}</h3>
                    {p.rank && <span className="cp-menu-rank">{p.rank}</span>}
                  </div>
                  
                  {activePlatform.id === p.id && (
                    <motion.div 
                      className="cp-menu-active-bg" 
                      layoutId="activePlatformBg"
                      initial={false}
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                      style={{ background: `linear-gradient(90deg, transparent, ${p.accent}15, transparent)` }}
                    />
                  )}
                  {activePlatform.id === p.id && (
                    <motion.div 
                      className="cp-menu-active-indicator" 
                      layoutId="activePlatformIndicator"
                      style={{ backgroundColor: p.accent }}
                    />
                  )}
                </div>
              </Hoverable>
            ))}
          </ScrollReveal>

          {}
          <ScrollReveal variant="fadeRight" className="cp-details-wrapper" delay={0.2}>
            <div className="cp-details glass-card" style={{ '--active-accent': activePlatform.accent }}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePlatform.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  className="cp-details-content"
                >
                  <div className="cp-details-header">
                    <div className="cp-details-title-row">
                      <div className="cp-details-icon" style={{ color: activePlatform.accent, textShadow: `0 0 20px ${activePlatform.accent}60` }}>
                        {activePlatform.icon}
                      </div>
                      <div>
                        <h3 className="cp-details-name">{activePlatform.name}</h3>
                        <p className="cp-details-desc">{activePlatform.description}</p>
                      </div>
                    </div>
                    
                    <Hoverable hoverType="click" as="span">
                      <a 
                        href={activePlatform.url} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="cp-details-link"
                        style={{ color: activePlatform.accent, borderColor: activePlatform.accent }}
                      >
                        View Profile <FaExternalLinkAlt size={12} />
                      </a>
                    </Hoverable>
                  </div>

                  <div className="cp-stats-grid">
                    <div className="cp-stat-box glass-card">
                      <div className="cp-stat-icon" style={{ color: activePlatform.accent }}><FaTrophy /></div>
                      <div className="cp-stat-data">
                        <span className="cp-stat-val" style={{ textShadow: `0 0 15px ${activePlatform.accent}40` }}>
                          {activePlatform.maxRating}
                        </span>
                        <span className="cp-stat-label">Max Rating</span>
                      </div>
                    </div>

                    {activePlatform.rank && (
                      <div className="cp-stat-box glass-card">
                        <div className="cp-stat-icon" style={{ color: activePlatform.accent }}><FaStar /></div>
                        <div className="cp-stat-data">
                          <span className="cp-stat-val" style={{ textShadow: `0 0 15px ${activePlatform.accent}40` }}>
                            {activePlatform.rank}
                          </span>
                          <span className="cp-stat-label">Current Title</span>
                        </div>
                      </div>
                    )}

                    {activePlatform.problems && (
                      <div className="cp-stat-box glass-card">
                        <div className="cp-stat-icon" style={{ color: activePlatform.accent }}>{activePlatform.icon}</div>
                        <div className="cp-stat-data">
                          <span className="cp-stat-val" style={{ textShadow: `0 0 15px ${activePlatform.accent}40` }}>
                            {activePlatform.problems}
                          </span>
                          <span className="cp-stat-label">Problems Solved</span>
                        </div>
                      </div>
                    )}
                  </div>
                  
                  {}
                  <div className="cp-ambient-glow" style={{ background: `radial-gradient(circle at 80% 20%, ${activePlatform.accent}15, transparent 60%)` }} />
                </motion.div>
              </AnimatePresence>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

