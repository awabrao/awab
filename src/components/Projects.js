import React from 'react';
import { motion } from 'framer-motion';

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: "E-Commerce Website",
      description: "A full-stack e-commerce platform with React, Node.js, and MongoDB. Features user authentication, product management, and payment integration.",
      image: "/api/placeholder/400/250",
      technologies: ["React", "Node.js", "MongoDB", "Express", "JWT"],
      github: "#",
      live: "#",
      featured: true
    },
    {
      id: 2,
      title: "Banking Management System",
      description: "A web application developed during my tenure at UBL Ameen Bank for internal operations and customer management.",
      image: "/api/placeholder/400/250",
      technologies: ["React", "JavaScript", "CSS3", "REST APIs"],
      github: "#",
      live: "#",
      featured: true
    },
    {
      id: 3,
      title: "Portfolio Website",
      description: "A modern, responsive portfolio website with animated components and smooth interactions.",
      image: "/api/placeholder/400/250",
      technologies: ["React", "Framer Motion", "CSS3", "JavaScript"],
      github: "#",
      live: "#",
      featured: false
    },
    {
      id: 4,
      title: "Task Management App",
      description: "A drag-and-drop task management application with real-time updates and team collaboration features.",
      image: "/api/placeholder/400/250",
      technologies: ["React", "Firebase", "Material-UI", "Context API"],
      github: "#",
      live: "#",
      featured: false
    },
    {
      id: 5,
      title: "Weather Dashboard",
      description: "A beautiful weather application with location-based forecasts and interactive charts.",
      image: "/api/placeholder/400/250",
      technologies: ["JavaScript", "API Integration", "Chart.js", "CSS3"],
      github: "#",
      live: "#",
      featured: false
    },
    {
      id: 6,
      title: "Graphics Design Portfolio",
      description: "A collection of my graphics design work including logos, banners, and UI designs.",
      image: "/api/placeholder/400/250",
      technologies: ["Adobe Photoshop", "Figma", "UI/UX Design"],
      github: "#",
      live: "#",
      featured: false
    }
  ];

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
    <section className="projects">
      <div className="projects-container">
        <motion.h2
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 100 }}
        >
          My Projects
        </motion.h2>

        <motion.p 
          className="projects-subtitle"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          Here are some of the projects I've worked on, showcasing my skills in web development and design.
        </motion.p>

        <motion.div
          className="projects-grid"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              className={`project-card ${project.featured ? 'featured' : ''}`}
              variants={itemVariants}
              whileHover={{ 
                scale: 1.03, 
                y: -10,
                boxShadow: "0 20px 40px rgba(0, 0, 0, 0.3)"
              }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              {project.featured && (
                <div className="featured-badge">Featured</div>
              )}
              
              <div className="project-image">
                <div className="image-placeholder">
                  <span>Project Image</span>
                </div>
              </div>

              <div className="project-content">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                
                <div className="technologies">
                  {project.technologies.map((tech, techIndex) => (
                    <span key={techIndex} className="tech-tag">{tech}</span>
                  ))}
                </div>

                <div className="project-links">
                  <motion.a 
                    href={project.github}
                    className="btn-link"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    GitHub
                  </motion.a>
                  <motion.a 
                    href={project.live}
                    className="btn-link primary"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Live Demo
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div 
          className="cta-section"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
        >
          <h3>Interested in working together?</h3>
          <p>I'm always open to discussing new opportunities and exciting projects.</p>
          <motion.button 
            className="btn-primary"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Get In Touch
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;