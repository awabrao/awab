import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  const text = "Muhammad Awab Rao".split("");
  const title = "Full Stack Developer & Designer".split("");

  return (
    <section className="hero">
      <div className="hero-content">
        <motion.h1 className="hero-title">
          {text.map((letter, index) => (
            <motion.span
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, type: "spring", stiffness: 300 }}
            >
              {letter === " " ? "\u00A0" : letter}
            </motion.span>
          ))}
        </motion.h1>

        <motion.h2 className="hero-subtitle">
          {title.map((letter, index) => (
            <motion.span
              key={index}
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 + index * 0.05, type: "spring" }}
            >
              {letter === " " ? "\u00A0" : letter}
            </motion.span>
          ))}
        </motion.h2>

        <motion.p 
          className="hero-description"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          Crafting digital experiences with modern technologies and creative design
        </motion.p>

        <motion.div 
          className="hero-buttons"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8 }}
        >
          <motion.button 
            className="btn-primary"
            whileHover={{ scale: 1.05, boxShadow: "0 10px 30px rgba(79, 209, 197, 0.3)" }}
            whileTap={{ scale: 0.95 }}
          >
            View My Work
          </motion.button>
          <motion.button 
            className="btn-secondary"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Download CV
          </motion.button>
        </motion.div>
      </div>

      <motion.div 
        className="hero-visual"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1, type: "spring" }}
      >
        <div className="floating-card">
          <div className="card-content">
            <div className="code-window">
              <div className="window-header">
                <div className="window-dots">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
              <div className="code-content">
                <span className="code-keyword">const</span> developer = {'{'}
                <br/>
                <span className="code-property">  name:</span> "Muhammad Awab Rao",
                <br/>
                <span className="code-property">  role:</span> "Full Stack Developer",
                <br/>
                <span className="code-property">  passion:</span> "Creating amazing web experiences",
                <br/>
                {'}'}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;