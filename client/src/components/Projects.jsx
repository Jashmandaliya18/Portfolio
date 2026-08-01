import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import ScrollReveal, { StaggerContainer, StaggerItem } from './ScrollReveal';
import Hoverable from './Hoverable';
import './Projects.css';

const projects = [
  {
    title: 'Sampark',
    subtitle: 'Real-Time Chat Application | Live',
    description:
      'Designed and developed a real-time chat application supporting instant messaging with live user connectivity. Implemented WebSocket-based communication using Socket.IO for low-latency message delivery with secure user authentication and session handling via JWT.',
    tech: ['MERN Stack', 'Socket.IO', 'Tailwind CSS', 'DaisyUI', 'JWT'],
    github: 'https://github.com/Jashmandaliya18/Sampark',
    live: 'https://sampark-1.onrender.com/',
    color: 'cyan',
  },
  {
    title: 'SeatDekho',
    subtitle: 'Drama Ticket Booking Platform | Live',
    description:
      'Developed a full-stack drama ticket booking platform with separate user and admin modules using the MERN stack. Built a dynamic seat layout system allowing admins to create shows with custom seating arrangements and ticket pricing. Implemented seat booking, QR code ticket generation, JWT-based authentication and Razorpay payment integration (Test Mode).',
    tech: ['MERN Stack', 'MongoDB', 'Express.js', 'React.js', 'Node.js', 'Razorpay', 'JWT'],
    github: 'https://github.com/Jashmandaliya18/SeatDekho',
    live: 'https://seatdekho.vercel.app/',
    color: 'pink',
  },
  {
    title: 'VideoTube',
    subtitle: 'Backend REST API',
    description:
      'Developed a scalable RESTful API following MVC architecture and modular code structure. Implemented secure authentication and authorization using JWT and middleware-based access control. Designed REST endpoints for core video platform features such as user management and content handling.',
    tech: ['Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'JWT'],
    github: 'https://github.com/Jashmandaliya18/VideoTube-Backend',
    live: null,
    color: 'purple',
  },
];

export default function Projects() {
  return (
    <section className="section" id="projects">
      <div className="container">
        <ScrollReveal>
          <div className="section-header">
            <span className="section-label">// what i built</span>
            <h2 className="section-title">Projects</h2>
            <p className="section-subtitle">
              Featured projects showcasing my development skills
            </p>
          </div>
        </ScrollReveal>

        <StaggerContainer className="projects__grid" stagger={0.15}>
          {projects.map((project, i) => (
            <StaggerItem variant="fadeUp" key={i}>
              <Hoverable hoverType="view">
                <motion.div
                  className={`projects__card glass-card projects__card--${project.color}`}
                  whileHover={{
                    y: -10,
                    transition: { type: 'spring', stiffness: 300 },
                  }}
                >
                  <div className="projects__card-header">
                    <div>
                      <h3 className="projects__card-title">{project.title}</h3>
                      <p className="projects__card-subtitle">{project.subtitle}</p>
                    </div>
                    <div className="projects__card-links">
                      <Hoverable hoverType="click" as="span">
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="projects__card-link"
                          aria-label="GitHub"
                        >
                          <FaGithub />
                        </a>
                      </Hoverable>
                      {project.live && (
                        <Hoverable hoverType="click" as="span">
                          <a
                            href={project.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="projects__card-link"
                            aria-label="Live Demo"
                          >
                            <FaExternalLinkAlt />
                          </a>
                        </Hoverable>
                      )}
                    </div>
                  </div>

                  <p className="projects__card-desc">{project.description}</p>

                  <div className="projects__card-tech">
                    {project.tech.map((t, ti) => (
                      <motion.span
                        className={`neon-badge neon-badge--${project.color}`}
                        key={ti}
                        whileHover={{ scale: 1.1 }}
                        transition={{ type: 'spring', stiffness: 400 }}
                      >
                        {t}
                      </motion.span>
                    ))}
                  </div>

                  {}
                  <div className="projects__scan-line" />
                </motion.div>
              </Hoverable>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}

