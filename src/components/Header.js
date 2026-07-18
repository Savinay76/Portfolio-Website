import React, { useState, useEffect } from 'react';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  // Close menu if user presses Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') closeMenu();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <nav className="navbar" aria-label="Main Navigation">
        <a href="#hero" className="nav-logo" onClick={closeMenu}>
          SRS<span style={{ color: 'var(--accent-pink)' }}>.</span>
        </a>
        
        <button 
          className={`hamburger ${isOpen ? 'open' : ''}`} 
          onClick={toggleMenu}
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          aria-controls="nav-menu"
        >
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
        </button>

        <ul className={`nav-links ${isOpen ? 'open' : ''}`} id="nav-menu">
          <li>
            <a href="#hero" className="nav-link" onClick={closeMenu}>Home</a>
          </li>
          <li>
            <a href="#about" className="nav-link" onClick={closeMenu}>About</a>
          </li>
          <li>
            <a href="#skills" className="nav-link" onClick={closeMenu}>Skills</a>
          </li>
          <li>
            <a href="#projects" className="nav-link" onClick={closeMenu}>Projects</a>
          </li>
          <li>
            <a href="#contact" className="nav-link" onClick={closeMenu}>Contact</a>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;