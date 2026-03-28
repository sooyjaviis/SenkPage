import React, { useContext, useState, useEffect } from 'react';
import { LanguageContext } from '../context/LanguageContext';
import { Instagram, Facebook, Github, Mail, Send, X, Sun, Moon } from 'lucide-react';

// --- COMPONENTE NAVBAR ---
export function Navbar({ darkMode, setDarkMode }) {
  const { t, lang, setLang } = useContext(LanguageContext);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("inicio");
  const links = ["inicio", "servicios", "proyectos", "planes", "equipo", "contacto"];

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: '-50% 0px -50% 0px' }
    );

    links.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <nav className={`fixed w-full z-[100] top-0 left-0 transition-all duration-500 ${
      isScrolled ? (darkMode ? 'bg-[#000d12]/95 backdrop-blur-md shadow-xl' : 'bg-white/95 backdrop-blur-md shadow-xl') : 'bg-transparent'
    }`}>
      <div className={`max-w-7xl mx-auto px-6 md:px-10 transition-all duration-500 ${isScrolled ? 'py-4' : 'py-8'} flex justify-between items-center`}>
        <div className="text-2xl font-black tracking-tighter italic flex flex-col items-start leading-none cursor-pointer">
          <span className={darkMode ? 'text-white' : 'text-slate-900'}>SENK</span>
          <div className="h-1 w-6 bg-blue-600 mt-1"></div>
        </div>

        <div className="hidden md:flex gap-8">
          {t.nav.map((item, i) => (
            <a key={i} href={`#${links[i]}`} className={`text-[10px] font-bold uppercase tracking-[0.2em] relative group py-1 transition-all ${
              activeSection === links[i] ? 'text-blue-500' : (darkMode ? 'text-white/60 hover:text-white' : 'text-slate-900/60 hover:text-slate-900')
            }`}>
              {item}
              <span className={`absolute bottom-0 left-0 h-0.5 bg-blue-500 transition-all duration-500 ${activeSection === links[i] ? 'w-full' : 'w-0'}`}></span>
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <button onClick={() => setLang(lang === 'es' ? 'en' : 'es')} className="text-[10px] font-black tracking-widest opacity-80 hover:text-blue-500 transition-colors">
            {lang.toUpperCase()}
          </button>
          <button onClick={() => setDarkMode(!darkMode)} className="p-2 hover:bg-white/10 rounded-xl transition-all">
            {darkMode ? <Sun size={18} className="text-yellow-400" /> : <Moon size={18} />}
          </button>
        </div>
      </div>
    </nav>
  );
}


export default function Team({ darkMode }) {
  const { t } = useContext(LanguageContext);
  const [selectedMember, setSelectedMember] = useState(null);
  const [isAnimate, setIsAnimate] = useState(false);

  useEffect(() => {
    if (selectedMember) {
      setTimeout(() => setIsAnimate(true), 10);
      document.body.style.overflow = 'hidden';
    } else {
      setIsAnimate(false);
      document.body.style.overflow = 'unset';
    }
  }, [selectedMember]);

  if (!t) return null;

  const handleClose = () => {
    setIsAnimate(false);
    setTimeout(() => setSelectedMember(null), 400);
  };

  return (
    <section id="equipo" className="py-20 md:py-32 px-4 md:px-6 max-w-7xl mx-auto relative z-10">
      <h2 className={`text-4xl md:text-6xl font-[1000] mb-16 md:mb-24 text-center uppercase italic tracking-tighter ${darkMode ? 'text-white' : 'text-slate-900'}`}>
        {t.secTitles.equipo}
      </h2>

      {/* ESTE ES EL TAMAÑO QUE TE GUSTABA: aspect-[4/5] y grid-cols-2 */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-6 md:gap-16">
        {t.team.map((member, index) => (
          <div key={index} className="group flex flex-col items-center cursor-pointer" onClick={() => setSelectedMember(member)}>
            <div className="relative aspect-[4/5] w-full max-w-[280px] overflow-hidden rounded-[2.5rem] mb-6 shadow-2xl transition-all duration-500 group-hover:-translate-y-2">
              <div className="absolute inset-0 bg-gradient-to-t from-[#051e26]/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />
              {member.img ? (
                <img src={member.img} alt={member.n} className="w-full h-full object-cover object-top transition-all duration-700 group-hover:scale-110" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-6xl font-black text-white/10 bg-[#051e26]">{member.n[0]}</div>
              )}
            </div>
            <div className="text-center">
              <h3 className={`text-xl md:text-3xl font-[1000] uppercase italic tracking-tighter leading-tight ${darkMode ? 'text-white' : 'text-slate-900'}`}>{member.n}</h3>
              <p className="text-blue-500 font-black text-[9px] md:text-[11px] uppercase tracking-[0.3em]">{member.r}</p>
            </div>
          </div>
        ))}
      </div>

      {/* MODAL: Mantenemos la lógica de pantalla completa para evitar el espacio muerto */}
      {selectedMember && (
        <div 
          className={`fixed inset-0 z-[1000] flex items-end md:items-center justify-center transition-all duration-500 ${
            isAnimate ? 'bg-[#000d12]/90 backdrop-blur-md opacity-100' : 'opacity-0 pointer-events-none'
          }`}
          onClick={handleClose}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`relative w-full h-[90vh] md:h-auto md:max-w-5xl md:max-h-[85vh] flex flex-col md:flex-row transition-all duration-500 overflow-hidden ${
              darkMode ? 'bg-[#051e26]' : 'bg-white'
            } ${
              isAnimate ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
            } rounded-t-[3rem] md:rounded-[3.5rem]`}
          >
            <button 
              onClick={handleClose} 
              className="absolute top-6 right-6 z-[110] p-3 bg-black/40 backdrop-blur-xl border border-white/10 text-white rounded-2xl active:scale-90 transition-all"
            >
              <X size={24} />
            </button>

            <div className="absolute inset-0 md:relative md:w-1/2 h-full overflow-hidden shrink-0">
              {selectedMember.img ? (
                <img src={selectedMember.img} alt={selectedMember.n} className="w-full h-full object-cover object-top" />
              ) : (
                <div className="w-full h-full bg-slate-800 flex items-center justify-center text-8xl font-black text-white/5">{selectedMember.n[0]}</div>
              )}
              <div className={`absolute inset-0 bg-gradient-to-t md:hidden ${darkMode ? 'from-[#051e26] via-[#051e26]/60' : 'from-black/90 via-black/50'} to-transparent`} />
            </div>

            <div className="relative z-20 mt-auto md:mt-0 w-full md:w-1/2 p-6 md:p-16 flex flex-col justify-end md:justify-center">
              <div className="bg-white/10 md:bg-transparent backdrop-blur-xl md:backdrop-blur-none border border-white/20 md:border-none p-6 md:p-0 rounded-[2rem]">
                <span className="text-blue-400 text-[10px] font-black uppercase tracking-[0.4em] mb-2 block">{selectedMember.r}</span>
                <h3 className={`text-4xl md:text-6xl font-[1000] mb-4 tracking-tighter italic uppercase leading-none ${darkMode ? 'text-white' : 'text-white md:text-slate-900'}`}>{selectedMember.n}</h3>
                <p className={`text-sm md:text-lg leading-relaxed mb-6 md:mb-8 font-medium opacity-90 ${darkMode ? 'text-gray-200' : 'text-gray-200 md:text-slate-700'}`}>{selectedMember.bio || "Especialista clave en SENK Studio."}</p>
                <div className="flex flex-wrap gap-3 md:gap-4">
                  {selectedMember.fb && <SocialLink href={selectedMember.fb} icon={<Facebook size={18} />} darkMode={darkMode} color="hover:bg-blue-600" />}
                  {selectedMember.ig && <SocialLink href={selectedMember.ig} icon={<Instagram size={18} />} darkMode={darkMode} color="hover:bg-pink-600" />}
                  {selectedMember.github && <SocialLink href={selectedMember.github} icon={<Github size={18} />} darkMode={darkMode} color="hover:bg-white md:hover:text-black" />}
                  {selectedMember.whats && <SocialLink href={`https://wa.me/${selectedMember.whats}`} icon={<Send size={18} />} darkMode={darkMode} color="hover:bg-green-600" />}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
  
// Y ESTE COMPONENTE SE HABÍA QUEDADO FUERA
function SocialLink({ href, icon, darkMode, color }) {
  return (
    <a 
      href={href} 
      target="_blank" 
      rel="noreferrer" 
      // En móvil fuerzo colores oscuros para que contraste con la tarjeta de cristal
      className={`p-3 md:p-4 rounded-xl md:rounded-2xl transition-all duration-300 bg-black/40 md:${darkMode ? 'bg-white/5' : 'bg-black/5'} text-white md:${darkMode ? 'text-white' : 'text-slate-900'} ${color} shadow-xl border border-white/10 md:border-transparent`}
    >
      {icon}
    </a>
  );
}