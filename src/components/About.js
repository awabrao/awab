import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100
      }
    }
  };

  return (
    <section className="about">
      <motion.div
        className="about-container"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div className="about-content" variants={itemVariants}>
          <h2>About Me</h2>
          <motion.div 
            className="education-card"
            whileHover={{ scale: 1.02, y: -5 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <h3>🎓 Education</h3>
            <p><strong>Bachelor of Science in Computer Science</strong></p>
            <p>Gomal University, Dera Ismail Khan</p>
            <p className="date">Graduated: September 2024</p>
          </motion.div>

          <motion.p variants={itemVariants}>
            I'm a passionate full-stack developer with expertise in modern web technologies 
            and a keen eye for design. My journey in computer science has equipped me with 
            strong problem-solving skills and the ability to create efficient, scalable solutions.
          </motion.p>

          <motion.p variants={itemVariants}>
            Beyond coding, I have experience in graphics design, allowing me to create 
            visually appealing and user-friendly interfaces that provide exceptional user experiences.
          </motion.p>

          <motion.div 
            className="stats-grid"
            variants={containerVariants}
          >
            <motion.div 
              className="stat-card"
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
            >
              <h3>2+</h3>
              <p>Years Experience</p>
            </motion.div>
            <motion.div 
              className="stat-card"
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
            >
              <h3>15+</h3>
              <p>Projects Completed</p>
            </motion.div>
            <motion.div 
              className="stat-card"
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
            >
              <h3>5+</h3>
              <p>Technologies</p>
            </motion.div>
          </motion.div>
        </motion.div>

        <motion.div 
          className="about-visual"
          variants={itemVariants}
        >
          <div className="floating-shapes">
            <motion.div 
              className="shape shape-1"
              animate={{ 
                y: [0, -20, 0],
                rotate: [0, 5, 0]
              }}
              transition={{ 
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            <motion.div 
              className="shape shape-2"
              animate={{ 
                y: [0, 15, 0],
                rotate: [0, -5, 0]
              }}
              transition={{ 
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1
              }}
            />
            <motion.div 
              className="shape shape-3"
              animate={{ 
                y: [0, -10, 0],
                rotate: [0, 8, 0]
              }}
              transition={{ 
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 2
              }}
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default About;