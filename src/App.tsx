import { Suspense, lazy } from 'react';
import { MotionConfig } from 'framer-motion';
import { Toaster } from 'sonner';
import Navigation from './sections/Navigation';
import Hero from './sections/Hero';

const About = lazy(() => import('./sections/About'));
const Skills = lazy(() => import('./sections/Skills'));
const Experience = lazy(() => import('./sections/Experience'));
const Certifications = lazy(() => import('./sections/Certifications'));
const Education = lazy(() => import('./sections/Education'));
const Projects = lazy(() => import('./sections/Projects'));
const Contact = lazy(() => import('./sections/Contact'));
const Footer = lazy(() => import('./sections/Footer'));

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-background text-on-surface flex flex-col">
        <Navigation />
        <main className="flex-1 w-full">
          <Hero />
          <Suspense fallback={<div className="min-h-[40vh]" aria-hidden="true" />}>
            <About />
            <Skills />
            <Experience />
            <Certifications />
            <Education />
            <Projects />
            <Contact />
          </Suspense>
        </main>
        <Suspense fallback={null}>
          <Footer />
        </Suspense>
        <Toaster position="bottom-right" richColors />
      </div>
    </MotionConfig>
  );
}

export default App;
