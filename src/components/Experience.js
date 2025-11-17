import React from 'react';
import { motion } from 'framer-motion';

const Experience = () => {
  const experiences = [
    {
      id: 1,
      company: "UBL Ameen Bank",
      position: "Relationship Executive",
      location: "Darya Khan",
      period: "July 2025 - September 2025",
      description: "Worked on web development projects and provided IT support services for banking operations.",
      achievements: [
        "Developed internal web applications",
        "Provided technical support for banking systems",
        "Maintained and updated existing web platforms"
      ]
    },
    {
      id: 2,
      company: "UBL Ameen Bank",
      position: "Web Developer & IT Support",
      location: "Darya Khan",
      period: "July 2025 - September 2025",
      description: "Worked on web development projects and provided IT support services for banking operations.",
      achievements: [
        "Developed internal web applications",
        "Provided technical support for banking systems",
        "Maintained and updated existing web platforms"
      ]
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        type: "spring",
        stiffness: 100
      }
    }
  };

  return (
    <section className="experience">
      <motion.div
        className="experience-container"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.h2 variants={itemVariants}>Professional Experience</motion.h2>
        
        <div className="timeline">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              className="timeline-item"
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
            >
              <div className="timeline-marker">
                <motion.div 
                  className="marker"
                  animate={{ 
                    scale: [1, 1.2, 1],
                    boxShadow: ["0 0 0px rgba(79, 209, 197, 0.5)", "0 0 20px rgba(79, 209, 197, 0.8)", "0 0 0px rgba(79, 209, 197, 0.5)"]
                  }}
                  transition={{ 
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
              </div>
              
              <div className="timeline-content">
                <h3>{exp.position}</h3>
                <h4>{exp.company} • {exp.location}</h4>
                <p className="period">{exp.period}</p>
                <p>{exp.description}</p>
                
                <ul className="achievements">
                  {exp.achievements.map((achievement, idx) => (
                    <motion.li 
                      key={idx}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 1 + idx * 0.2 }}
                    >
                      {achievement}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          className="future-goal"
          variants={itemVariants}
        >
          <h3>🚀 Looking Forward</h3>
          <p>
            Seeking new opportunities to leverage my skills in web development and design 
            to create innovative solutions and grow professionally in a dynamic environment.
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Experience;