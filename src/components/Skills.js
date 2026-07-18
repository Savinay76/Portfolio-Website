import React from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const skillsData = [
  {
    category: 'Web Development',
    icon: (
      <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="1.2em" width="1.2em" xmlns="http://www.w3.org/2000/svg">
        <polyline points="16 18 22 12 16 6"></polyline>
        <polyline points="8 6 2 12 8 18"></polyline>
      </svg>
    ),
    skills: [
      { name: 'React.js & JavaScript (ES6+)', percentage: 90 },
      { name: 'HTML5 & CSS3 / Styling', percentage: 95 },
      { name: 'Node.js & RESTful APIs', percentage: 85 },
      { name: 'JWT Authentication', percentage: 80 },
      { name: 'MySQL / Database Design', percentage: 80 }
    ]
  },
  {
    category: 'Languages & AI Concepts',
    icon: (
      <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="1.2em" width="1.2em" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path>
      </svg>
    ),
    skills: [
      { name: 'Python (ML/DL Programming)', percentage: 85 },
      { name: 'Java Programming', percentage: 85 },
      { name: 'Machine Learning & Deep Learning', percentage: 75 },
      { name: 'SQL Query Tuning', percentage: 80 },
      { name: 'Object-Oriented Programming (OOP)', percentage: 85 }
    ]
  },
  {
    category: 'Tools & DevOps',
    icon: (
      <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="1.2em" width="1.2em" xmlns="http://www.w3.org/2000/svg">
        <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
        <line x1="8" y1="21" x2="16" y2="21"></line>
        <line x1="12" y1="17" x2="12" y2="21"></line>
      </svg>
    ),
    skills: [
      { name: 'Docker / Containerization', percentage: 80 },
      { name: 'Git & GitHub Workflows', percentage: 90 },
      { name: 'Containerized Development', percentage: 75 },
      { name: 'Responsive Web Layouts', percentage: 95 },
      { name: 'C Programming', percentage: 70 }
    ]
  }
];

const Skills = () => {
  const [sectionRef, isVisible] = useIntersectionObserver({ threshold: 0.1 });

  return (
    <section 
      id="skills" 
      className={`section animate-on-scroll ${isVisible ? 'in-view' : ''}`}
      ref={sectionRef}
    >
      <div className="app-container">
        <div className="section-header">
          <h2 className="section-title">My Skills</h2>
          <p className="section-subtitle">Proficiencies in modern web frameworks, AI/ML concepts, languages, and containerized development tools</p>
        </div>

        <div className="skills-grid">
          {skillsData.map((cat, idx) => (
            <div key={idx} className="skills-category">
              <h3 className="skills-category-title">
                {cat.icon}
                {cat.category}
              </h3>
              <div className="skills-list">
                {cat.skills.map((skill, sIdx) => (
                  <div className="skill-item" key={sIdx}>
                    <div className="skill-info">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-percentage">{skill.percentage}%</span>
                    </div>
                    <div className="skill-progress-bar">
                      <div 
                        className="skill-progress-fill" 
                        style={{ width: isVisible ? `${skill.percentage}%` : '0%' }}
                        role="progressbar"
                        aria-valuenow={skill.percentage}
                        aria-valuemin="0"
                        aria-valuemax="100"
                        aria-label={skill.name}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
