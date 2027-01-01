import { useEffect } from 'react';
import { ScrollTrigger } from './lib/gsap';
import { initScroll } from './lib/scroll';
import Navbar from './components/Navbar';
import Cursor from './components/Cursor';
import Hero from './components/Hero';
import About from './components/About';
import Credentials from './components/Credentials';
import ProjectsShowcase from './components/ProjectsShowcase';
import Contact from './components/Contact';

export default function App() {
  useEffect(() => {
    const off = initScroll();
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    void document.fonts?.ready.then(refresh);
    return () => {
      window.removeEventListener('load', refresh);
      off();
    };
  }, []);

  return (
    <>
      <Navbar />
      <Cursor />
      <main>
        <Hero />
        <About />
        <Credentials />
        <ProjectsShowcase />
        <Contact />
      </main>
    </>
  );
}
