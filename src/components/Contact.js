import React, { useState } from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const Contact = () => {
  const [sectionRef, isVisible] = useIntersectionObserver({ threshold: 0.1 });
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState(null); // 'sending', 'success', 'error'

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('sending');

    // Simulate sending email
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
      // Reset status after a few seconds
      setTimeout(() => setStatus(null), 5000);
    }, 1200);
  };

  return (
    <section 
      id="contact" 
      className={`section animate-on-scroll ${isVisible ? 'in-view' : ''}`}
      ref={sectionRef}
    >
      <div className="app-container">
        <div className="section-header">
          <h2 className="section-title">Get In Touch</h2>
          <p className="section-subtitle">Have an opportunity, project in mind, or just want to connect? Reach out using the form or links below.</p>
        </div>

        <div className="contact-container">
          {/* Contact details links cards */}
          <div className={`contact-info-cards reveal-left ${isVisible ? 'in-view' : ''}`}>
            <a href="mailto:savinayreddysathi172@gmail.com" className="contact-info-card">
              <div className="contact-icon-box" aria-hidden="true">
                <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="1.5em" width="1.5em" xmlns="http://www.w3.org/2000/svg">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                  <polyline points="22,6 12,13 2,6"></polyline>
                </svg>
              </div>
              <div className="contact-detail">
                <h4>Email Me</h4>
                <p>savinayreddysathi172@gmail.com</p>
              </div>
            </a>

            <a href="tel:+917013655868" className="contact-info-card">
              <div className="contact-icon-box" aria-hidden="true">
                <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="1.5em" width="1.5em" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                </svg>
              </div>
              <div className="contact-detail">
                <h4>Call Me</h4>
                <p>+91 7013655868</p>
              </div>
            </a>

            <a href="https://github.com/Savinay76" target="_blank" rel="noopener noreferrer" className="contact-info-card">
              <div className="contact-icon-box" aria-hidden="true">
                <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 16 16" height="1.5em" width="1.5em" xmlns="http://www.w3.org/2000/svg">
                  <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8z"></path>
                </svg>
              </div>
              <div className="contact-detail">
                <h4>GitHub Profile</h4>
                <p>github.com/Savinay76</p>
              </div>
            </a>
          </div>

          {/* Contact form */}
          <div className={`contact-form-wrapper reveal-right ${isVisible ? 'in-view' : ''}`}>
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-group">
                <label htmlFor="name-input">Your Name</label>
                <input 
                  type="text" 
                  id="name-input"
                  name="name"
                  placeholder="John Doe" 
                  className="form-control"
                  value={formData.name}
                  onChange={handleChange}
                  required 
                />
              </div>

              <div className="form-group">
                <label htmlFor="email-input">Your Email</label>
                <input 
                  type="email" 
                  id="email-input"
                  name="email"
                  placeholder="john@example.com" 
                  className="form-control"
                  value={formData.email}
                  onChange={handleChange}
                  required 
                />
              </div>

              <div className="form-group">
                <label htmlFor="message-input">Message</label>
                <textarea 
                  id="message-input"
                  name="message"
                  placeholder="Tell me about your project details..." 
                  className="form-control"
                  value={formData.message}
                  onChange={handleChange}
                  required 
                ></textarea>
              </div>

              <button 
                type="submit" 
                className="btn btn-primary"
                disabled={status === 'sending'}
              >
                {status === 'sending' ? 'Sending Message...' : 'Send Message'}
              </button>

              {status === 'success' && (
                <div className="form-status success" role="alert">
                  Thank you! Your message has been sent successfully.
                </div>
              )}

              {status === 'error' && (
                <div className="form-status error" role="alert">
                  Oops! Something went wrong. Please try again.
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;