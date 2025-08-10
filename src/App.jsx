import React, { useState } from 'react';
import Header from './components/Header/Header';
import About from './components/About/About';
import Timeline from './components/Timeline/Timeline';
import PrizePool from './components/PrizePool/PrizePool';
import Sponsors from './components/Sponsors/Sponsors';
import PastEvents from './components/PastEvents/PastEvents';
import Footer from './components/Footer/Footer';
import './styles/global.css';

function App() {
  const [activeSection, setActiveSection] = useState('header');

  const handleNavigate = (section) => {
    setActiveSection(section);
    
    // Smooth scroll to section
    const element = document.getElementById(section);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="App">
      <div id="header">
        <Header onNavigate={handleNavigate} activeSection={activeSection} />
      </div>
      
      <div id="about">
        <About />
      </div>
      
      <div id="timeline">
        <Timeline />
      </div>
      
      <div id="prizepool">
        <PrizePool />
      </div>
      
      <div id="sponsors">
        <Sponsors />
      </div>
      
      <div id="pastevents">
        <PastEvents />
      </div>
      
      <div id="footer">
        <Footer onNavigate={handleNavigate} />
      </div>
    </div>
  );
}

export default App;
