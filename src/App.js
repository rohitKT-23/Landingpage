import React, { useState, useEffect } from "react";
import "./App.css";
import Header from "./components/Header";
import Hero from "./components/Hero";
import BackgroundEffects from "./components/BackgroundEffects";
import NetworkNodes from "./components/NetworkNodes";
import FloatingContact from "./components/FloatingContact";

function App() {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [isLoading, setIsLoading] = useState(true);
  const [mousePosition, setMousePosition] = useState({ x: 50, y: 50 });

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e) => {
      const x = (e.clientX / window.innerWidth) * 100;
      const y = (e.clientY / window.innerHeight) * 100;
      setMousePosition({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  if (isLoading) {
    return (
      <div className={`loading-screen ${isDarkMode ? 'dark' : 'light'}`}>
        <div className="loading-content">
          <div className="loading-logo">
            <div className="logo-spinner"></div>
            <span className="logo-text">BMA</span>
          </div>
          <div className="loading-bar">
            <div className="loading-progress"></div>
          </div>
          <p className="loading-text">Loading amazing experience...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`App ${isDarkMode ? 'dark-mode' : 'light-mode'}`}>
      {/* Floating particles */}
      <div className="floating-particles">
        <div className="particle"></div>
        <div className="particle"></div>
        <div className="particle"></div>
        <div className="particle"></div>
        <div className="particle"></div>
      </div>
      
      {/* Enhanced cursor-following gradient */}
      <div 
        className="cursor-gradient"
        style={{
          background: isDarkMode 
            ? `radial-gradient(circle at ${mousePosition.x}% ${mousePosition.y}%, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 30%, transparent 60%)`
            : `radial-gradient(circle at ${mousePosition.x}% ${mousePosition.y}%, rgba(255,102,0,0.08) 0%, rgba(255,102,0,0.03) 30%, transparent 60%)`
        }}
      ></div>
      
      <BackgroundEffects isDarkMode={isDarkMode} />
      <Header isDarkMode={isDarkMode} onThemeToggle={toggleTheme} />
      <Hero isDarkMode={isDarkMode} />
      <NetworkNodes isDarkMode={isDarkMode} />
      <FloatingContact onThemeToggle={toggleTheme} isDarkMode={isDarkMode} />
    </div>
  );
}

export default App; 