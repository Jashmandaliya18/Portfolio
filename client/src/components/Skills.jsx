import { motion } from 'framer-motion';
import ScrollReveal from './ScrollReveal';
import IconCloud from './IconCloud';
import './Skills.css';

const slugs = [
  'javascript',
  'openjdk',
  'python',
  'html5',
  'css3',
  'tailwindcss',
  'react',
  'nodedotjs',
  'express',
  'mongodb',
  'git',
  'github',
  'postman',
  'docker',
  'linux',
  'amazonwebservices',
  'firebase',
  'vscode',
  'c',
  'cplusplus'
];

export default function Skills() {
  return (
    <section className="section" id="skills">
      <div className="container">
        <ScrollReveal>
          <div className="section-header">
            <span className="section-label">// what i know</span>
            <h2 className="section-title">Tech Stack</h2>
            <p className="section-subtitle">
              Technologies and tools I work with on a daily basis
            </p>
          </div>
        </ScrollReveal>

        <div className="skills__layout glass-card">
            <ScrollReveal variant="fadeLeft" delay={0.2} className="skills__content">
              <h3 className="skills__cloud-title">
                <span className="skills__category-dot" style={{ background: 'var(--clr-primary)', boxShadow: '0 0 10px rgba(0,240,255,0.5)' }} />
                Core Arsenal
              </h3>
              <p className="skills__cloud-desc">
                 I have cultivated a deep understanding of modern full-stack development, transitioning smoothly from low-level algorithms in <b>C/C++</b> to building scalable architectures in the <b>MERN Stack</b>. 
                 <br/><br/>
                 My day-to-day workflow heavily involves <b>React.js</b> for highly interactive user interfaces, powered by robust <b>Node.js & Express.js</b> backends handling secure <b>JWT-based</b> authentication and real-time <b>Socket.IO</b> communication.
              </p>
              
              <div className="skills__pills">
                 <span className="neon-badge neon-badge--cyan">MERN Stack</span>
                 <span className="neon-badge neon-badge--green">Full-Stack Development</span>
                 <span className="neon-badge neon-badge--purple">RESTful APIs</span>
                 <span className="neon-badge neon-badge--pink">Database Management</span>
              </div>
            </ScrollReveal>
            
            <ScrollReveal variant="fadeRight" delay={0.1} className="skills__visual">
               <div className="skills__sphere-wrapper">
                 <IconCloud iconSlugs={slugs} />
               </div>
            </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

