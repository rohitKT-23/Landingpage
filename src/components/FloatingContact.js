import React, { useState } from "react";
import "./FloatingContact.css";

const FloatingContact = ({ onThemeToggle, isDarkMode }) => {
  const [showContactForm, setShowContactForm] = useState(false);

  const handleContactClick = () => {
    setShowContactForm(true);
  };

  const closeContactForm = () => {
    setShowContactForm(false);
  };

  return (
    <>
      <div className="floating-contact">
        <button 
          className="floating-btn main-btn"
          onClick={handleContactClick}
          title="Contact Us"
        >
          💬
        </button>
      </div>

      {showContactForm && (
        <div className="contact-overlay" onClick={closeContactForm}>
          <div className="contact-modal" onClick={(e) => e.stopPropagation()}>
            <div className="contact-header">
              <h3>Contact Us</h3>
              <button className="close-btn" onClick={closeContactForm}>✕</button>
            </div>
            <div className="contact-content">
              <div className="contact-info">
                <div className="contact-item">
                  <span className="contact-icon">📧</span>
                  <span>hello@bma.com</span>
                </div>
                <div className="contact-item">
                  <span className="contact-icon">📞</span>
                  <span>+1 (555) 123-4567</span>
                </div>
                <div className="contact-item">
                  <span className="contact-icon">📍</span>
                  <span>123 Business Ave, Tech City</span>
                </div>
              </div>
              <div className="contact-form">
                <input type="text" placeholder="Your Name" />
                <input type="email" placeholder="Your Email" />
                <textarea placeholder="Your Message" rows="4"></textarea>
                <button className="send-btn">Send Message</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default FloatingContact;
