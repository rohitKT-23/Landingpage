import React, { useState, useEffect } from "react";
import "./Header.css";

const Header = ({ isDarkMode, onThemeToggle }) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setIsScrolled(scrollTop > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`header ${isDarkMode ? 'dark' : 'light'} ${isScrolled ? 'scrolled' : ''}`}>
      <div className="header-container">
        <div className="logo">
          <img src="/favicon.svg" alt="BMA Logo" className="logo-icon" />
          <span className="logo-text">BMA</span>
        </div>

        <nav className="nav">
          <a href="#home" className="nav-link">
            Home
          </a>
          <a href="#hr" className="nav-link">
            HR
          </a>
          <a href="#leads" className="nav-link">
            Leads
          </a>
          <a href="#tasks" className="nav-link">
            Tasks
          </a>
          <a href="#pricing" className="nav-link">
            Pricing
          </a>
          <a href="#contact" className="nav-link">
            Contact
          </a>
        </nav>

        <div className="header-actions">
          <button 
            className="theme-toggle-btn"
            onClick={onThemeToggle}
            title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
          >
            {isDarkMode ? "☀️" : "🌙"}
          </button>
          <button className="join-beta-btn">Get Started</button>
        </div>
      </div>
    </header>
  );
};

export default Header;
