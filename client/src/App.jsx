import './index.css';
import { MouseProvider } from './context/MouseContext';
import CustomCursor from './components/CustomCursor';
import Scene3D from './components/Scene3D';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import CompetitiveProgramming from './components/CompetitiveProgramming';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <MouseProvider>
      <CustomCursor />
      <Scene3D />
      <div className="grid-overlay" />
      <Navbar />
      <main style={{ position: 'relative', zIndex: 1 }}>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <CompetitiveProgramming />
        <Education />
        <Contact />
      </main>
      <Footer />
    </MouseProvider>
  );
}

