import React from 'react';

export default function Technologies({ darkMode }) {
  const techs = ["REACT", "TAILWIND", "NODE.JS", "PYTHON", "NEXT.JS", "TYPESCRIPT", "MONGODB", "PHP", "JAVASCRIPT"];

  const TechGroup = () => (
    <div className="flex gap-16 md:gap-24 px-12 items-center">
      {techs.map((t, i) => (
        <span 
          key={i} 
          className={`text-2xl md:text-4xl font-[1000] transition-all duration-700 cursor-default tracking-tighter italic uppercase whitespace-nowrap
            ${darkMode 
              ? 'opacity-20 hover:opacity-100 hover:text-white' 
              : 'opacity-30 hover:opacity-100 hover:text-blue-600'
            }`}
          style={{ 
            WebkitTextStroke: darkMode 
              ? '1px rgba(255,255,255,0.05)' 
              : '1px rgba(0,0,0,0.05)' 
          }}
        >
          {t}
        </span>
      ))}
    </div>
  );

  return (
    <section id="tecnologias" className="py-16 relative z-10 overflow-hidden">
      {/* CONTENEDOR DE FONDO DINÁMICO */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className={`w-full h-28 backdrop-blur-md border-y transition-colors duration-500 relative
          ${darkMode 
            ? 'bg-[#000d14]/80 border-blue-500/10 shadow-[0_0_50px_rgba(0,13,20,1)]' 
            : 'bg-white/60 border-black/5 shadow-[0_0_50px_rgba(255,255,255,0.8)]'
          }`}
        >
          {/* Degradados laterales dinámicos */}
          <div className={`absolute inset-y-0 left-0 w-32 z-20 transition-all
            ${darkMode ? 'bg-gradient-to-r from-[#000d14] to-transparent' : 'bg-gradient-to-r from-white to-transparent'}`}>
          </div>
          <div className={`absolute inset-y-0 right-0 w-32 z-20 transition-all
            ${darkMode ? 'bg-gradient-to-l from-[#000d14] to-transparent' : 'bg-gradient-to-l from-white to-transparent'}`}>
          </div>
          
          {/* Brillo radial (solo en modo oscuro para profundidad) */}
          {darkMode && (
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-900/10 via-transparent to-transparent"></div>
          )}
        </div>
      </div>

      {/* CONTENIDO DEL CARRUSEL */}
      <div className={`relative flex animate-infinite-scroll py-6 z-10 ${!darkMode ? 'text-slate-900' : ''}`}>
        <TechGroup />
        <TechGroup />
        <TechGroup />
      </div>
    </section>
  );
}