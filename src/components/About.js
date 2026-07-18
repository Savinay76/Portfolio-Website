import React, { useState } from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const About = () => {
  const [sectionRef, isVisible] = useIntersectionObserver({ threshold: 0.1 });
  const [activeTab, setActiveTab] = useState('bio');

  const tabContents = {
    bio: (
      <div className="tab-pane">
        <p>
          I am a motivated <span className="about-highlight">B.Tech student specializing in Artificial Intelligence and Machine Learning</span> at Aditya Engineering College. I have strong foundations in full-stack development, system design, and building scalable backend architectures.
        </p>
        <p>
          My technical journey is driven by a passion for solving real-world challenges through code. I enjoy designing architectures that combine intelligent AI/ML algorithms with clean, highly performant web applications.
        </p>
        <p>
          Currently, I am looking for opportunities where I can apply my skills in React, Node.js, and containerized development to deploy production-grade software.
        </p>
      </div>
    ),
    experience: (
      <div className="tab-pane">
        <div className="timeline-item">
          <div className="timeline-header">
            <h4 className="timeline-title">Full Stack Development Intern</h4>
            <span className="timeline-date">May 2025 – June 2025</span>
          </div>
          <p className="timeline-org">Technical Hub Pvt Ltd</p>
          <ul className="timeline-details">
            <li>Developed and deployed <strong>HustleHub</strong>, a responsive part-time job portal.</li>
            <li>Implemented semantic HTML structure, advanced flexbox/grid layouts, and interactive UI components.</li>
            <li>Optimized user experience across diverse mobile, tablet, and desktop devices.</li>
          </ul>
        </div>
        <div className="certifications-box">
          <h4 className="sub-title">Certifications</h4>
          <div className="certs-grid">
            <div className="cert-card">
              <div className="cert-badge" aria-hidden="true">
                <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" height="1.2em" width="1.2em" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                </svg>
              </div>
              <div className="cert-info">
                <h5>Java Programming</h5>
                <p>NPTEL Certification</p>
              </div>
            </div>
            
            <div className="cert-card">
              <div className="cert-badge" aria-hidden="true">
                <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" height="1.2em" width="1.2em" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                </svg>
              </div>
              <div className="cert-info">
                <h5>HTML & CSS</h5>
                <p>Cisco Networking Academy</p>
              </div>
            </div>

            <div className="cert-card">
              <div className="cert-badge" aria-hidden="true">
                <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" height="1.2em" width="1.2em" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                </svg>
              </div>
              <div className="cert-info">
                <h5>JavaScript (1 & 2)</h5>
                <p>Cisco Networking Academy</p>
              </div>
            </div>

            <div className="cert-card">
              <div className="cert-badge" aria-hidden="true">
                <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" height="1.2em" width="1.2em" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                </svg>
              </div>
              <div className="cert-info">
                <h5>Deep Learning</h5>
                <p>NPTEL Certification</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    ),
    education: (
      <div className="tab-pane">
        <div className="timeline-item">
          <div className="timeline-header">
            <h4 className="timeline-title">B.Tech in Artificial Intelligence & Machine Learning</h4>
            <span className="timeline-date">2023 – Present</span>
          </div>
          <p className="timeline-org">Aditya Engineering College</p>
          <p className="timeline-gpa"><strong>Cumulative GPA:</strong> 7.58 / 10</p>
          <p className="timeline-desc">Specialized coursework in Deep Learning, Machine Learning, Database Management, and Object-Oriented Programming (OOP).</p>
        </div>
      </div>
    )
  };

  return (
    <section 
      id="about" 
      className={`section animate-on-scroll ${isVisible ? 'in-view' : ''}`}
      ref={sectionRef}
    >
      <div className="app-container">
        <div className="section-header">
          <h2 className="section-title">About Me</h2>
          <p className="section-subtitle">A look into my academic background, internship experience, and certifications</p>
        </div>

        <div className="about-grid">
          <div className={`about-text reveal-left ${isVisible ? 'in-view' : ''}`}>
            {/* Interactive Tab Headers */}
            <div className="about-tabs" role="tablist">
              {['bio', 'experience', 'education'].map((tab) => (
                <button
                  key={tab}
                  className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
                  onClick={() => setActiveTab(tab)}
                  role="tab"
                  aria-selected={activeTab === tab}
                  aria-controls={`${tab}-tab-panel`}
                >
                  {tab === 'bio' ? 'Bio' : tab === 'experience' ? 'Experience & Certs' : 'Education'}
                </button>
              ))}
            </div>

            {/* Render selected active tab */}
            <div id={`${activeTab}-tab-panel`} role="tabpanel" className="tab-panel-container">
              {tabContents[activeTab]}
            </div>
          </div>

          <div className={`about-image-wrapper reveal-right ${isVisible ? 'in-view' : ''}`}>
            <div className="about-image-border"></div>
            <div className="about-image-container">
              <img 
                src={`${process.env.PUBLIC_URL}/avatar.png`} 
                alt="Savinay Reddy Sathi Portrait" 
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;