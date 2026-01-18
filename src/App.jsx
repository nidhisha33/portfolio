import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Navbar from './components/Navbar';
import MouseSpotlight from './components/MouseSpotlight';
import RobotCanvas from './components/RobotCanvas';
import Gallery from './components/Gallery';
import FloatingAiChat from './components/FloatingAiChat';
import { ArrowRight, Github, Linkedin, Mail } from 'lucide-react';
import './App.css';

const Footer = () => (
  <footer className="footer">
    <div className="social-links">
      <a href="https://github.com/nidhisha33" target="_blank" rel="noopener noreferrer" className="social-icon"><Github /></a>
      <a href="https://www.linkedin.com/in/nidhisha99/" target="_blank" rel="noopener noreferrer" className="social-icon"><Linkedin /></a>
      <a href="mailto:nidhisha.kira99@gmail.com" className="social-icon"><Mail /></a>
    </div>
    <p>&copy; 2026 Nidhisha. Built with React & Three.js.</p>
  </footer>
);

function App() {
  return (
    <div className="app-root">
      <MouseSpotlight />
      <Navbar />

      <main>
        {/* HERO SECTION */}
        <section id="home" className="hero-section">

          {/* Background Elements */}
          <div className="hero-bg">
            <div className="bg-glow bg-glow-primary" />
            <div className="bg-glow bg-glow-secondary" />
          </div>

          <div className="hero-content container">
            {/* Text Content */}
            <motion.div
              className="hero-text"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="hero-subtitle font-display">DIGITAL VISUAL ARTIST & UI/UX DESIGNER</h2>
              <h1 className="hero-title font-display">
                BRINGING <br />
                <span className="text-gradient">ARTISTIC</span> <br />
                VISIONS TO LIFE
              </h1>
              <p className="hero-desc">
                Aspiring Digital Artist with a strong foundation in Fine Arts (BFA). Passionate about blending traditional art principles with modern digital tools like 3D Modeling, UI/UX, and Motion Design.
              </p>
              <div className="hero-cta">
                <a href="/nidhi_resume.pdf" download className="btn btn-primary">
                  Download Resume <ArrowRight size={20} />
                </a>
                <a href="#contact" className="btn btn-outline">
                  Contact Me
                </a>
              </div>
            </motion.div>

            {/* 3D Model */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="hero-model"
            >
              <RobotCanvas />
            </motion.div>
          </div>
        </section>

        {/* EXPERIENCE & EDUCATION */}
        <section id="experience" className="skills-section" style={{ background: 'transparent' }}>
          <div className="container" style={{ maxWidth: '1000px' }}>
            <h2 className="section-title text-center font-display">JOURNEY & <span className="text-secondary-color">EXPERIENCE</span></h2>

            <div style={{ display: 'grid', gap: '2rem' }}>
              {/* Internship */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="skill-card"
                style={{ textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}
              >
                <h3 className="font-display" style={{ fontSize: '1.5rem', color: 'var(--primary)' }}>Product Designer Intern (UI/UX)</h3>
                <h4 style={{ fontSize: '1.2rem', color: 'white' }}>Xtown Company | Nov 2025 – Jan 2026</h4>
                <ul style={{ listStyle: 'disc', paddingLeft: '1.5rem', color: 'rgba(255,255,255,0.7)', marginTop: '0.5rem' }}>
                  <li>Created a 3D AI robot concept (Kiddo Shadow) using Blender.</li>
                  <li>Designed blinking and speaking animations for the company project.</li>
                  <li>Designed the company logo and assisted in branding visual tasks.</li>
                  <li>Learned and applied Figma, Rive, and Lottie for UI/UX and motion.</li>
                </ul>
              </motion.div>

              {/* Education */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="skill-card"
                style={{ textAlign: 'left' }}
              >
                <h3 className="font-display" style={{ fontSize: '1.5rem', color: 'var(--secondary)' }}>Bachelor of Fine Arts (Painting)</h3>
                <h4 style={{ fontSize: '1.2rem', color: 'white' }}>Alagappa University | 2022 – 2026</h4>
                <p style={{ color: 'rgba(255,255,255,0.7)', marginTop: '0.5rem' }}>
                  Final-year student specializing in Visual Composition, Color Theory, and Traditional Art.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* SKILLS SECTION */}
        <section id="skills" className="skills-section">
          <div className="container">
            <h2 className="section-title text-center font-display">CREATIVE <span className="text-primary-color">TOOLKIT</span></h2>
            <div className="skills-grid">
              {['Figma', 'Blender 3D', 'Rive', 'Lottie', 'UI/UX Design', 'Visual Art', 'Prototyping', 'Inkscape', 'Canva', 'Motion Design', 'Traditional Art', 'Color Theory'].map((skill, i) => (
                <motion.div
                  key={skill}
                  whileHover={{ scale: 1.1, backgroundColor: "rgba(255, 0, 51, 0.1)" }}
                  className="skill-card font-display"
                >
                  {skill}
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <Gallery />

        {/* CONTACT SECTION */}
        <section id="contact" className="contact-section">
          <h2 className="contact-title font-display">LET'S <span className="text-secondary-color">COLLABORATE</span></h2>
          <p className="contact-desc">Have a project in mind? Want to discuss the future of tech? Drop me a message.</p>
          <a href="mailto:nidhisha.kira99@gmail.com" className="btn btn-white">
            Get In Touch
          </a>
        </section>

      </main>

      <Footer />
      <FloatingAiChat />
    </div>
  );
}

export default App;
