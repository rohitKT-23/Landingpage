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

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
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
      <BackgroundEffects isDarkMode={isDarkMode} />
      <Header isDarkMode={isDarkMode} onThemeToggle={toggleTheme} />
      <Hero isDarkMode={isDarkMode} />
      <NetworkNodes isDarkMode={isDarkMode} />
      <FloatingContact onThemeToggle={toggleTheme} isDarkMode={isDarkMode} />
    </div>
  );
}

export default App; 