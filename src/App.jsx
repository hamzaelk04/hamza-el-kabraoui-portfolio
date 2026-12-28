import { useCallback, useEffect, useState } from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Skills from './components/Skills.jsx';
import Journey from './components/Journey.jsx';
import Experience from './components/Experience.jsx';
import Projects from './components/Projects.jsx';
import Certifications from './components/Certifications.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';

function getInitialTheme() {
  try {
    return localStorage.getItem('portfolio-theme') === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
}

export default function App() {
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {
      localStorage.setItem('portfolio-theme', theme);
    } catch {
      // Storage unavailable (private mode) — theme still works for the session.
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((current) => (current === 'dark' ? 'light' : 'dark'));
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-clip">
      {/* Dotted-grid + aurora backdrop */}
      <div aria-hidden="true" className="dot-grid pointer-events-none fixed inset-0 -z-10" />
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-32 left-1/2 h-[480px] w-[820px] -translate-x-1/2 animate-aurora rounded-full bg-accent-400/25 blur-3xl dark:bg-accent-600/25" />
        <div className="absolute right-[-180px] top-1/3 h-[380px] w-[380px] animate-aurora rounded-full bg-cyan-300/20 blur-3xl [animation-delay:3s] dark:bg-cyan-500/15" />
        <div className="absolute bottom-[-160px] left-[-140px] h-[360px] w-[360px] animate-aurora rounded-full bg-indigo-300/20 blur-3xl [animation-delay:6s] dark:bg-indigo-600/20" />
      </div>

      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      <main>
        <Hero />
        <About />
        <Skills />
        <Journey />
        <Experience />
        <Projects />
        <Certifications />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
