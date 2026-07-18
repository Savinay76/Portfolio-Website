import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer" role="contentinfo">
      <div className="app-container footer-content">
        <ul className="footer-links">
          <li><a href="#hero">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
        <div className="footer-rights">
          <p>&copy; {currentYear} Savinay Reddy Sathi. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;