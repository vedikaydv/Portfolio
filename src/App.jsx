import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Contributions from './components/Contributions';
import Education from './components/Education';
import Projects from './components/Projects';
import FunFacts from './components/FunFacts';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingDecorations from './components/FloatingDecorations';
import LoadingScreen from './components/LoadingScreen';
import './App.css';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <div className="portfolio-app-root">
      {/* Short initial loading screen */}
      {isLoading && <LoadingScreen onFinish={() => setIsLoading(false)} />}

      {/* Ambient background decorations */}
      <FloatingDecorations />

      {/* Sticky Navigation */}
      <Navbar />

      {/* Main Page Sections */}
      <main id="main-content">
        <Hero />
        <About />
        <Skills />
        <Contributions />
        <Education />
        <Projects />
        <FunFacts />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
