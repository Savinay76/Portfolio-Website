import React, { useState, useEffect } from 'react';

const Hero = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="hero" className="section hero">
      {/* Decorative Parallax Background Shapes */}
      <div className="parallax-bg" aria-hidden="true">
        <div 
          className="parallax-shape shape-1"
          style={{ transform: `translateY(${scrollY * 0.3}px)` }}
        />
        <div 
          className="parallax-shape shape-2"
          style={{ transform: `translateY(${scrollY * -0.2}px)` }}
        />
        <div 
          className="parallax-shape shape-3"
          style={{ transform: `translateY(${scrollY * 0.1}px)` }}
        />
      </div>

      <div className="app-container hero-content">
        <span className="hero-tagline">AI / ML & Full Stack Developer</span>
        <h1 className="hero-title">
          Hi, I'm <span>Savinay Reddy Sathi</span>
        </h1>
        <p className="hero-subtitle">
          I am a B.Tech student specializing in Artificial Intelligence and Machine Learning, with strong foundations in building full-stack web applications, secure system designs, and scalable asynchronous backend architectures.
        </p>
        <div className="hero-buttons">
          <a href="#projects" className="btn btn-primary">
            View My Work
          </a>
          <a href="#contact" className="btn btn-secondary">
            Get In Touch
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;