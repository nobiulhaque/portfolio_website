import GlassNavbar from './components/GlassNavbar';
import Hero from './sections/Hero';
import Projects from './sections/Projects';
import Skills from './sections/Skills';
import Contact from './sections/Contact';
import Footer from './components/Footer';
import './index.css';

function App() {
  return (
    <div style={{
      position: 'relative',
      minHeight: '100vh',
      width: '100%',
      backgroundColor: 'var(--bg)',
      color: 'var(--text)',
      display: 'flex',
      flexDirection: 'column',
      overflowX: 'hidden'
    }}>
      <div className="bg-glow" />
      <GlassNavbar />
      <div id="about" style={{ scrollMarginTop: '6rem' }}>
        <Hero />
      </div>
      <div id="projects" style={{ scrollMarginTop: '6rem' }}>
        <Projects />
      </div>
      <div id="skills" style={{ scrollMarginTop: '6rem' }}>
        <Skills />
      </div>
      <div id="contact" style={{ scrollMarginTop: '6rem' }}>
        <Contact />
      </div>
      <Footer />
    </div>
  );
}

export default App;
