import { motion } from 'framer-motion';
import { HiAcademicCap, HiCloud, HiLightBulb } from 'react-icons/hi';
import ScrollReveal, { StaggerContainer, StaggerItem } from './ScrollReveal';
import Hoverable from './Hoverable';
import './Education.css';

const education = [
  {
    degree: 'B.Tech. in Computer Science',
    school: 'Nirma University, Ahmedabad, Gujarat',
    period: 'July 2023 — Present',
    details: 'CGPA: 8.25 / 10',
    color: 'cyan',
  },
  {
    degree: 'Higher Secondary Certificate',
    school: 'Oxford School of Science, Amreli, Gujarat',
    period: 'June 2021 — April 2023',
    details: 'GUJCET Score: 102.25/120 | Board Result Percentile: 98.31%',
    color: 'purple',
  },
];

const certifications = [
  {
    title: 'AWS Academy Graduate – Cloud Foundations',
    issuer: 'Amazon Web Services',
    description: 'Completed a foundational course in cloud computing covering AWS architecture, core services, pricing, and support models.',
    icon: <HiCloud />,
    color: 'orange',
  },
  {
    title: 'Smart India Hackathon (SIH) – College Level',
    issuer: 'Government of India',
    description: 'Selected among the Top 40 teams at the institute level in a nationwide innovation challenge; demonstrated strong problem-solving, teamwork, and solution design skills.',
    icon: <HiLightBulb />,
    color: 'green',
  },
];

const coursework = [
  'Data Structures & Algorithms',
  'Operating Systems',
  'Object-Oriented Programming',
  'System Design',
  'Database Management Systems',
  'Web Technologies',
];

export default function Education() {
  return (
    <section className="section" id="education">
      <div className="container">
        <ScrollReveal>
          <div className="section-header">
            <span className="section-label">// academic journey & achievements</span>
            <h2 className="section-title">Education & Certifications</h2>
            <p className="section-subtitle">
              My academic background and extracurricular accomplishments
            </p>
          </div>
        </ScrollReveal>

        <div className="edu__layout">
          {/* Timeline for Education */}
          <div className="edu__left-col">
            <h3 className="edu__section-title" style={{ color: 'var(--clr-cyan)', marginBottom: '2rem' }}>
              Education
            </h3>
            <StaggerContainer className="edu__timeline" stagger={0.2}>
              {education.map((edu, i) => (
                <StaggerItem variant="fadeLeft" key={i}>
                  <div className={`edu__item edu__item--${edu.color}`}>
                    <div className="edu__item-dot">
                      <HiAcademicCap />
                    </div>
                    <motion.div
                      className="edu__item-content glass-card"
                      whileHover={{ y: -5, boxShadow: `0 0 25px rgba(var(--clr-${edu.color}-rgb), 0.2)` }}
                      transition={{ type: 'spring', stiffness: 300 }}
                    >
                      <span className="edu__item-period">{edu.period}</span>
                      <h3 className="edu__item-degree">{edu.degree}</h3>
                      <p className="edu__item-school">{edu.school}</p>
                      <p className="edu__item-details">{edu.details}</p>
                    </motion.div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>

            {/* Coursework under Education */}
            <ScrollReveal variant="fadeUp" delay={0.3}>
              <div className="edu__coursework glass-card" style={{ marginTop: '3rem' }}>
                <h3 className="edu__coursework-title">
                  <span className="skills__category-dot" style={{ background: 'var(--clr-secondary)', boxShadow: '0 0 10px rgba(57,255,20,0.5)' }} />
                  Relevant Coursework
                </h3>
                <div className="edu__coursework-list">
                  {coursework.map((course, i) => (
                    <motion.div
                      className="edu__course-item"
                      key={i}
                      whileHover={{ x: 6, color: 'var(--clr-primary)' }}
                      transition={{ type: 'spring', stiffness: 300 }}
                    >
                      <span className="edu__course-bullet">▹</span>
                      {course}
                    </motion.div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Cards for Certifications */}
          <div className="edu__right-col">
             <h3 className="edu__section-title" style={{ color: 'var(--clr-secondary)', marginBottom: '2rem', paddingLeft: '1rem' }}>
              Certifications & Honors
            </h3>
            <StaggerContainer className="edu__cert-grid" stagger={0.2}>
              {certifications.map((cert, i) => (
                <StaggerItem variant="fadeRight" key={i}>
                  <Hoverable hoverType="view">
                    <motion.div
                      className="edu__cert-card glass-card"
                      whileHover={{ y: -8, scale: 1.02, boxShadow: '0 0 30px rgba(57,255,20, 0.15)' }}
                      transition={{ type: 'spring', stiffness: 300 }}
                    >
                      <div className="edu__cert-header">
                        <div className="edu__cert-icon">
                          {cert.icon}
                        </div>
                        <div>
                          <h4 className="edu__cert-title">{cert.title}</h4>
                          <span className="edu__cert-issuer">{cert.issuer}</span>
                        </div>
                      </div>
                      <p className="edu__cert-desc">
                        {cert.description}
                      </p>
                    </motion.div>
                  </Hoverable>
                </StaggerItem>
              ))}
           </StaggerContainer>
          </div>
        </div>
      </div>
    </section>
  );
}
