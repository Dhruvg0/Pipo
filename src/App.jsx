import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import FeaturesSection from './components/FeaturesSection';
import AboutSection from './components/AboutSection';
import StatsSection from './components/StatsSection';
import Footer from './components/Footer';
import Login from './components/Login';
import Signup from './components/Signup';

function LandingPage() {
  return (
    <>
      <HeroSection />
      <div>
        <FeaturesSection />
        <AboutSection />
        <StatsSection />
        <Footer />
      </div>
    </>
  );
}

function App() {
  return (
    <Router>
      <div className="w-full min-h-screen relative">
        {/* Fixed Global Video Background */}
        <div className="fixed inset-0 z-0 pointer-events-none">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
          >
            <source src="/assets/n-01.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-black/45"></div>
        </div>

        <div className="relative z-10 flex flex-col min-h-screen">
          <Navbar />
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
