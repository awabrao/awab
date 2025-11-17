import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './App.css';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import FloatingElements from './components/FloatingElements';

function App() {
  const [currentSection, setCurrentSection] = useState('home');
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -(e.clientY / window.innerHeight) * 2 + 1
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const sections = {
    home: <Hero />,
    about: <About />,
    experience: <Experience />,
    skills: <Skills />,
    projects: <Projects />,
    contact: <Contact />
  };

  return (
    <div className="App">
      <FloatingElements mousePosition={mousePosition} />
      
      <Header 
        currentSection={currentSection} 
        setCurrentSection={setCurrentSection} 
      />

      <main>
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSection}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
          >
            {sections[currentSection]}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}

export default App;