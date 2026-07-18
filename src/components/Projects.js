import React from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const projectData = [
  {
    image: 'taskflow.png',
    title: 'Multi-Tenant SaaS Project Platform',
    description: 'A multi-tenant SaaS project management platform featuring secure organizational data isolation. Implemented JWT-based session security, role-based access control (RBAC), subscription quotas, and Docker containerized builds.',
    tags: ['React', 'Node.js', 'JWT', 'RBAC', 'Docker'],
    githubLink: 'https://github.com/Savinay76',
    liveLink: '#'
  },
  {
    image: 'ecoshop.png',
    title: 'High-Scale Payment Gateway',
    description: 'A robust processing system leveraging Redis background job queues for high-concurrency asynchronous transactions. Integrates secure webhooks with HMAC headers verification and a drop-in integration SDK.',
    tags: ['Node.js', 'Redis', 'Webhooks', 'HMAC', 'JavaScript SDK'],
    githubLink: 'https://github.com/Savinay76',
    liveLink: '#'
  },
  {
    image: 'devsearch.png',
    title: 'HustleHub Job Portal',
    description: 'A responsive digital board matching students with part-time job openings. Built using vanilla JS, featuring query-driven smart listings search, parameter filtering, and localStorage-persisted job savings.',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'LocalStorage'],
    githubLink: 'https://github.com/Savinay76',
    liveLink: '#'
  }
];

const Projects = () => {
  const [sectionRef, isVisible] = useIntersectionObserver({ threshold: 0.1 });

  return (
    <section 
      id="projects" 
      className={`section animate-on-scroll ${isVisible ? 'in-view' : ''}`}
      ref={sectionRef}
    >
      <div className="app-container">
        <div className="section-header">
          <h2 className="section-title">My Projects</h2>
          <p className="section-subtitle">Real-world systems highlighting scalable backend design, secure authentication, and responsive client layouts</p>
        </div>

        <div className="project-grid">
          {projectData.map((project, index) => (
            <div 
              className={`project-card animate-on-scroll delay-${index + 1} ${isVisible ? 'in-view' : ''}`} 
              key={index}
            >
              <div className="project-image-container">
                <img 
                  src={`${process.env.PUBLIC_URL}/${project.image}`} 
                  alt={`${project.title} Preview`} 
                  className="project-image"
                  loading="lazy"
                />
              </div>
              <div className="project-info">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-tags">
                  {project.tags.map((tag, tagIndex) => (
                    <span className="project-tag" key={tagIndex}>{tag}</span>
                  ))}
                </div>
                <div className="project-links">
                  <a 
                    href={project.githubLink} 
                    className="project-link" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    aria-label={`View ${project.title} source code on GitHub`}
                  >
                    <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 16 16" height="1.2em" width="1.2em" xmlns="http://www.w3.org/2000/svg">
                      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8z"></path>
                    </svg>
                    Source Code
                  </a>
                  {project.liveLink !== '#' && (
                    <a 
                      href={project.liveLink} 
                      className="project-link project-link-primary" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      aria-label={`View live demo of ${project.title}`}
                    >
                      Live Demo →
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;