import { useCallback, useState } from 'react';
import About from './components/About';
import Achievements from './components/Achievements';
import Background3D from './components/Background3D';
import Cursor from './components/Cursor';
import ScrollProgress from './components/ScrollProgress';
import Contact from './components/Contact';
import CVModal from './components/CVModal';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Learning from './components/Learning';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Story from './components/Story';

export default function App() {
  const [cvOpen, setCvOpen] = useState(false);
  const openCV = useCallback(() => setCvOpen(true), []);
  const closeCV = useCallback(() => setCvOpen(false), []);

  return (
    <>
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>
      <Loader />
      <ScrollProgress />
      <Cursor />
      <Background3D />
      <Navbar onOpenCV={openCV} />
      <main className="relative z-10">
        <Hero onOpenCV={openCV} />
        <Story />
        <About />
        <Achievements />
        <Skills />
        <Projects />
        <Learning />
        <Contact />
      </main>
      <div className="relative z-10">
        <Footer onOpenCV={openCV} />
      </div>
      <CVModal open={cvOpen} onClose={closeCV} />
    </>
  );
}
