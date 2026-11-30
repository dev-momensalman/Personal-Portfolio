import { MotionConfig } from 'framer-motion';
import { Toaster } from 'sonner';
import Navigation from './sections/Navigation';
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Experience from './sections/Experience';
import Certifications from './sections/Certifications';
import Education from './sections/Education';
import Projects from './sections/Projects';
import Contact from './sections/Contact';
import Footer from './sections/Footer';

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-background text-on-surface flex flex-col">
        <Navigation />
        <main className="flex-1 w-full">
          <Hero />
          <About />
          <Skills />
          <Experience />
          <Certifications />
          <Education />
          <Projects />
          <Contact />
        </main>
        <Footer />
        <Toaster position="bottom-right" richColors />
      </div>
    </MotionConfig>
  );
}

export default App;
