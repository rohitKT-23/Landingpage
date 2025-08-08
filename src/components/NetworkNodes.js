import React from "react";
import "./NetworkNodes.css";

const NetworkNodes = ({ isDarkMode }) => {
  return (
    <div className={`network-nodes ${isDarkMode ? 'dark' : 'light'}`}>
      {/* Network lines - dotted connections */}
      <svg
  className="network-lines"
  viewBox="0 0 1400 800"
  preserveAspectRatio="none"
>
  <defs>
    <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stopColor="#ff6600" stopOpacity="0.2" />
      <stop offset="50%" stopColor="#ff6600" stopOpacity="0.8" />
      <stop offset="100%" stopColor="#ff6600" stopOpacity="0.2" />
    </linearGradient>
  </defs>

  {/* Main horizontal flow */}
  <line x1="140" y1="624" x2="340" y2="500" stroke="url(#lineGradient)" strokeWidth="2" strokeDasharray="6,8" />
  <line x1="340" y1="500" x2="540" y2="400" stroke="url(#lineGradient)" strokeWidth="2" strokeDasharray="6,8" />
  <line x1="540" y1="400" x2="700" y2="360" stroke="url(#lineGradient)" strokeWidth="2" strokeDasharray="6,8" />
  <line x1="700" y1="360" x2="860" y2="400" stroke="url(#lineGradient)" strokeWidth="2" strokeDasharray="6,8" />
  <line x1="860" y1="400" x2="1060" y2="500" stroke="url(#lineGradient)" strokeWidth="2" strokeDasharray="6,8" />
  <line x1="1060" y1="500" x2="1260" y2="624" stroke="url(#lineGradient)" strokeWidth="2" strokeDasharray="6,8" />
</svg>




      {/* Network nodes with perfectly even positioning */}
      <div className="node secured" style={{ left: '10%', bottom: '22%' }}>
  <div className="node-dot"></div>
  <span className="node-label">HR Automation</span>
</div>

<div className="node encrypted" style={{ left: '24.2%', bottom: '37.5%' }}>
  <div className="node-dot"></div>
  <span className="node-label">Task Tracking</span>
</div>

<div className="node light-speed" style={{ left: '38.5%', bottom: '50%' }}>
  <div className="node-dot"></div>
  <span className="node-label">Lead Management</span>
</div>

<div className="node center-hub" style={{ left: '50%', bottom: '55%' }}>
  <div className="node-dot"></div>
  <span className="node-label">Productivity</span>
</div>

<div className="node local-hub" style={{ left: '61.4%', bottom: '50%' }}>
  <div className="node-dot"></div>
  <span className="node-label">Workflow</span>
</div>

<div className="node system" style={{ left: '75.7%', bottom: '37.5%' }}>
  <div className="node-dot"></div>
  <span className="node-label">Efficiency</span>
</div>



      {/* Floating geometric elements */}
      <div className="floating-element element-1"></div>
      <div className="floating-element element-2"></div>
      <div className="floating-element element-3"></div>
      <div className="floating-element element-4"></div>
      <div className="floating-element element-5"></div>
      <div className="floating-element element-6"></div>
    </div>
  );
};

export default NetworkNodes;
