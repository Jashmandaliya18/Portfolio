import { useState } from 'react';
import { motion } from 'framer-motion';
import { HiMail, HiPhone, HiLocationMarker } from 'react-icons/hi';
import { FaPaperPlane } from 'react-icons/fa';
import axios from 'axios';
import ScrollReveal from './ScrollReveal';
import Hoverable from './Hoverable';
import './Contact.css';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      await axios.post('http://localhost:5000/api/contact', form);
      setStatus('success');
      setForm({ name: '', email: '', message: '' });
      setTimeout(() => setStatus(''), 4000);
    } catch {
      setStatus('error');
      setTimeout(() => setStatus(''), 4000);
    }
  };

  return (
    <section className="section" id="contact">
      <div className="container">
        <ScrollReveal>
          <div className="section-header">
            <span className="section-label">// get in touch</span>
            <h2 className="section-title">Contact Me</h2>
            <p className="section-subtitle">
              Have a project in mind or just want to say hi? Let's connect!
            </p>
          </div>
        </ScrollReveal>

        <div className="contact__grid">
          {/* Info cards */}
          <ScrollReveal variant="fadeLeft" delay={0.1}>
            <div className="contact__info">
              {[
                { icon: <HiMail />, title: 'Email', value: 'mandaliyajash@gmail.com', href: 'mailto:mandaliyajash@gmail.com', color: 'cyan' },
                { icon: <HiPhone />, title: 'Phone', value: '+91 95109 60788', href: 'tel:+919510960788', color: 'green' },
                { icon: <HiLocationMarker />, title: 'Location', value: 'Ahmedabad, Gujarat, India', href: null, color: 'purple' },
              ].map((info, i) => (
                <Hoverable hoverType={info.href ? 'click' : 'default'} key={i}>
                  <motion.div
                    className="contact__info-card glass-card"
                    whileHover={{ y: -4, boxShadow: '0 0 20px rgba(0, 240, 255, 0.15)' }}
                    transition={{ type: 'spring', stiffness: 300 }}
                  >
                    <div className={`contact__info-icon contact__info-icon--${info.color}`}>
                      {info.icon}
                    </div>
                    <div>
                      <h4 className="contact__info-title">{info.title}</h4>
                      {info.href ? (
                        <a href={info.href} className="contact__info-value">{info.value}</a>
                      ) : (
                        <span className="contact__info-value">{info.value}</span>
                      )}
                    </div>
                  </motion.div>
                </Hoverable>
              ))}

              {/* Decorative terminal */}
              <div className="contact__terminal glass-card">
                <div className="about__terminal-bar">
                  <span className="about__dot about__dot--red" />
                  <span className="about__dot about__dot--yellow" />
                  <span className="about__dot about__dot--green" />
                </div>
                <pre className="contact__terminal-code">
{`> const response = await
    fetch('/api/hire-me');

> console.log(response);
  { status: 200,
    message: "Let's build
    something amazing!" }`}
                </pre>
              </div>
            </div>
          </ScrollReveal>

          {/* Form */}
          <ScrollReveal variant="fadeRight" delay={0.2}>
            <form className="contact__form glass-card" onSubmit={handleSubmit}>
              <div className="contact__form-group">
                <label htmlFor="contact-name" className="contact__label">Name</label>
                <input
                  type="text"
                  id="contact-name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  placeholder="Jash Mandaliya"
                  className="contact__input"
                />
              </div>

              <div className="contact__form-group">
                <label htmlFor="contact-email" className="contact__label">Email</label>
                <input
                  type="email"
                  id="contact-email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  placeholder="mandaliyajash@gmail.com"
                  className="contact__input"
                />
              </div>

              <div className="contact__form-group">
                <label htmlFor="contact-message" className="contact__label">Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  required
                  placeholder="Your message here..."
                  rows={5}
                  className="contact__input contact__textarea"
                />
              </div>

              <Hoverable hoverType="click">
                <motion.button
                  type="submit"
                  className="btn btn-primary contact__submit"
                  disabled={status === 'sending'}
                  whileHover={{ scale: 1.02, boxShadow: '0 0 35px rgba(0, 240, 255, 0.4)' }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: 'spring', stiffness: 400 }}
                >
                  {status === 'sending' ? (
                    <>Sending...</>
                  ) : (
                    <>
                      Send Message <FaPaperPlane />
                    </>
                  )}
                </motion.button>
              </Hoverable>

              {status === 'success' && (
                <motion.div
                  className="contact__toast contact__toast--success"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  ✓ Message sent successfully! I'll get back to you soon.
                </motion.div>
              )}
              {status === 'error' && (
                <motion.div
                  className="contact__toast contact__toast--error"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  ✕ Something went wrong. Please try again or email me directly.
                </motion.div>
              )}
            </form>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
