import React, { useState, useEffect } from 'react';
import { LanguageProvider } from './context/LanguageContext';

// Estilos
import "./styles/animations.css";

// Componentes Globales
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Particles from "./components/Particles";

// Secciones
import Hero from "./sections/Hero";
import Stats from "./sections/Stats";
import Services from "./sections/Services";
import Tecnologies from './sections/Tecnologies';
import Process from "./sections/Process";
import Projects from "./sections/Projects";
import Testimonials from "./sections/Testimonials";
import CaseStudies from "./sections/CaseStudies";
import Planes from "./sections/Planes";
import Team from "./sections/Team";
import Contact from "./sections/Contact";

// 👇 NUEVA SECCIÓN IMPORTADA
import ApiSection from "./sections/Api"; 

export default function LandingPage() {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('senk-theme');
    return saved !== null ? JSON.parse(saved) : true;
  });

  useEffect(() => {
    localStorage.setItem('senk-theme', JSON.stringify(darkMode));
  }, [darkMode]);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-visible');
        }
      });
    }, { threshold: 0.1 });

    const elements = document.querySelectorAll('.reveal');
    elements.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <LanguageProvider>
      <div className={`${darkMode ? 'bg-[#00171f] text-white' : 'bg-[#f5f7fa] text-slate-900'
        } min-h-screen transition-colors duration-500 relative overflow-x-hidden`}>

        <Particles darkMode={darkMode} />

        <div className="aurora-bg">
          <span className="aurora1"></span>
          <span className="aurora2"></span>
          <span className="aurora3"></span>
        </div>

        <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

        <main className="relative z-10">
          <Hero darkMode={darkMode} />

          <div className="reveal"><Stats darkMode={darkMode} /></div>
          <div className="reveal"><Services darkMode={darkMode} /></div>
          <div className="reveal"><Tecnologies darkMode={darkMode} /></div>
          <div className="reveal"><Process darkMode={darkMode} /></div>
          <div className="reveal"><Projects darkMode={darkMode} /></div>
          <div className="reveal"><Testimonials darkMode={darkMode} /></div>
          <div className="reveal"><CaseStudies darkMode={darkMode} /></div>
          <div className="reveal"><Planes darkMode={darkMode} /></div>
          <div className="reveal"><Team darkMode={darkMode} /></div>
          
          {/* En tu LandingPage.jsx */}
<div id="api" className="reveal">
  <ApiSection darkMode={darkMode} />
</div>

          <div className="reveal"><Contact darkMode={darkMode} /></div>
        </main>

        <Footer darkMode={darkMode} />
      </div>
      
      {/* Estilos Aurora (Mantenidos igual) */}
      <style>{`
        .aurora-bg { position: fixed; inset: 0; z-index: 0; overflow: hidden; pointer-events: none; }
        .aurora-bg span { position: absolute; width: 600px; height: 600px; border-radius: 50%; filter: blur(120px); opacity: ${darkMode ? '0.15' : '0.1'}; animation: auroraMove 20s infinite ease-in-out alternate; }
        .aurora1 { background: #2563eb; top: -10%; left: -10%; }
        .aurora2 { background: #00d9ff; bottom: -10%; right: -10%; animation-delay: -5s; }
        .aurora3 { background: #3b82f6; top: 40%; left: 30%; animation-delay: -10s; }
        @keyframes auroraMove { 0% { transform: translate(0, 0) scale(1); } 50% { transform: translate(15%, 10%) scale(1.1); } 100% { transform: translate(-5%, 5%) scale(0.9); } }
        .reveal { opacity: 0; transform: translateY(40px); transition: all 0.8s cubic-bezier(0.22, 1, 0.36, 1); }
        .reveal-visible { opacity: 1; transform: translateY(0); }
      `}</style>
    </LanguageProvider>
  );
}