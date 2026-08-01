import { motion } from 'framer-motion';
import { FaCode, FaBrain, FaServer } from 'react-icons/fa';
import { HiAcademicCap } from 'react-icons/hi';
import ScrollReveal, { StaggerContainer, StaggerItem } from './ScrollReveal';
import './About.css';

const stats = [
  { value: '400+', label: 'CF Problems', icon: <FaCode /> },
  { value: '500+', label: 'LC Problems', icon: <FaBrain /> },
  { value: '8.37', label: 'CGPA', icon: <HiAcademicCap /> },
  { value: '2', label: 'Projects Live', icon: <FaServer /> },
];

export default function About() {
  return (
    <section className="section" id="about">
      <div className="container">
        <ScrollReveal>
          <div className="section-header">
            <span className="section-label">// who am i</span>
            <h2 className="section-title">About Me</h2>
            <p className="section-subtitle">
              Developer, problem solver, and lifelong learner
            </p>
          </div>
        </ScrollReveal>

        <div className="about__grid">
          <ScrollReveal variant="fadeLeft" delay={0.1}>
            <div className="about__text glass-card">
              <div className="about__terminal-bar">
                <span className="about__dot about__dot--red" />
                <span className="about__dot about__dot--yellow" />
                <span className="about__dot about__dot--green" />
                <span className="about__terminal-title">about.js</span>
              </div>
              <div className="about__terminal-body">
                <p>
                  <span className="about__keyword">const</span>{' '}
                  <span className="about__var">developer</span> = {'{'} <br />
                  &nbsp;&nbsp;<span className="about__key">name</span>:{' '}
                  <span className="about__string">"Jash Mandaliya"</span>,<br />
                  &nbsp;&nbsp;<span className="about__key">university</span>:{' '}
                  <span className="about__string">"Nirma University"</span>,<br />
                  &nbsp;&nbsp;<span className="about__key">degree</span>:{' '}
                  <span className="about__string">"B.Tech in Computer Science"</span>,<br />
                  &nbsp;&nbsp;<span className="about__key">skills</span>: [
                  <span className="about__string">"MERN Stack"</span>,{' '}
                  <span className="about__string">"DSA"</span>,{' '}
                  <span className="about__string">"Backend Engineering"</span>,{' '}
                  <span className="about__string">"C++"</span>],<br />
                  &nbsp;&nbsp;<span className="about__key">strengths</span>: [
                  <span className="about__string">"Problem Solving"</span>,{' '}
                  <span className="about__string">"System Design"</span>],<br />
                  {'}'};
                </p>
              </div>
              <p className="about__bio">
                I'm a high-performance Computer Science student specializing in <strong className="glow-text" style={{ color: 'var(--clr-secondary)' }}>Data Structures & Backend Engineering</strong>.
                With a strong foundation in algorithmic thinking and modern web architecture, I build scalable applications that solve real-world challenges.
              </p>
              <p className="about__bio">
                Currently pursuing my B.Tech at <strong>Nirma University, Ahmedabad</strong> with
                a <strong>CGPA of 8.37/10</strong>. I'm proficient in the MERN stack and enjoy
                pushing my limits on platforms like Codeforces (Pupil), CodeChef (2-Star),
                and LeetCode.
              </p>
            </div>
          </ScrollReveal>

          <StaggerContainer className="about__stats" stagger={0.1}>
            {stats.map((stat, i) => (
              <StaggerItem variant="scale" key={i}>
                <motion.div
                  className="about__stat-card glass-card"
                  whileHover={{ y: -8, boxShadow: '0 0 25px rgba(0, 240, 255, 0.3)' }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  <div className="about__stat-icon">{stat.icon}</div>
                  <div className="about__stat-value">{stat.value}</div>
                  <div className="about__stat-label">{stat.label}</div>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}

