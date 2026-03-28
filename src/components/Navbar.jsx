import React, { useContext, useState, useEffect } from 'react';
import { LanguageContext } from '../context/LanguageContext';
import { Sun, Moon } from 'lucide-react';

export default function Navbar({ darkMode, setDarkMode }) {
  const { t, lang, setLang } = useContext(LanguageContext);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("inicio");
  
  // 👇 1. AGREGAMOS 'api' A LA LISTA DE LINKS
  const links = ["inicio", "servicios", "proyectos", "planes", "equipo", "api", "contacto"];

  // --- LÓGICA DE DETECCIÓN DE SECCIÓN ---
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-50% 0px -50% 0px', 
      threshold: 0
    };

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    links.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // --- DETECTAR SCROLL PARA EL FONDO ---
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 top-0 left-0 transition-all duration-500 ${
      isScrolled 
        ? (darkMode ? 'bg-[#000d12]/95 backdrop-blur-md shadow-xl' : 'bg-white/95 backdrop-blur-md shadow-xl') 
        : 'bg-transparent'
    }`}>
      <div className={`max-w-7xl mx-auto px-10 transition-all duration-500 ${isScrolled ? 'py-4' : 'py-8'} flex justify-between items-center`}>
        
        {/* LOGO SENK */}
        <div className="text-2xl font-black tracking-tighter italic flex flex-col items-start leading-none group cursor-pointer">
          <span className={darkMode ? 'text-white' : 'text-slate-900'} >SENK</span>
          <div className="h-1 w-6 bg-blue-600 mt-1 transition-all duration-300 group-hover:w-10"></div>
        </div>

        {/* MENU CENTRAL */}
        <div className="hidden md:flex gap-8">
          {/* 👇 IMPORTANTE: Asegúrate de que en tu archivo de traducción (LanguageContext), 
              el array 'nav' tenga ahora 7 elementos: [..., "Equipo", "API", "Contacto"] */}
          {t.nav.map((item, i) => (
            <a 
              key={i} 
              href={`#${links[i]}`} 
              className={`text-[10px] font-bold uppercase tracking-[0.2em] transition-all relative group py-1
                ${activeSection === links[i] 
                  ? 'text-blue-500 opacity-100' 
                  : (darkMode ? 'text-white opacity-60 hover:opacity-100' : 'text-slate-900 opacity-60 hover:opacity-100')
                }
              `}
            >
              {item}
              <span className={`absolute bottom-0 left-0 h-0.5 bg-blue-500 shadow-[0_0_10px_#3b82f6] transition-all duration-500 ${
                activeSection === links[i] ? 'w-full opacity-100' : 'w-0 opacity-0 group-hover:w-1/2 group-hover:opacity-50'
              }`}></span>
            </a>
          ))}
        </div>

        {/* ACCIONES DERECHA */}
        <div className="flex items-center gap-6">
          <button 
            onClick={() => setLang(lang === 'es' ? 'en' : 'es')}
            className={`text-[10px] font-black tracking-widest opacity-80 hover:text-blue-500 transition-colors ${
              darkMode ? 'text-white' : 'text-slate-900'
            }`}
          >
            {lang.toUpperCase()}
          </button>
          
          <button 
            onClick={() => setDarkMode(!darkMode)} 
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 transition-all duration-300"
          >
            {darkMode ? (
              <Sun size={18} className="text-yellow-400" />
            ) : (
              <Moon size={18} className="text-slate-700" />
            )}
          </button>
        </div>
      </div>
    </nav>
  );
}