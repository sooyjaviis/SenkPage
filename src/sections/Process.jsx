import React, { useContext } from 'react';
import { LanguageContext } from '../context/LanguageContext';

export default function Process({ darkMode }) {
  const { t } = useContext(LanguageContext);

  return (
    <section className="py-20 md:py-32 px-6 max-w-7xl mx-auto relative z-10">
      {/* Header Centrado Total */}
      <div className="mb-20 text-center">
        <h2 className={`text-5xl md:text-7xl font-[1000] uppercase italic tracking-tighter ${darkMode ? 'text-white' : 'text-slate-900'}`}>
          Nuestra <span className="text-blue-500">Ruta</span>
        </h2>
        <div className="h-1.5 w-24 bg-blue-600 mx-auto mt-6 shadow-[0_0_15px_rgba(37,99,235,0.5)]"></div>
      </div>

      {/* Grid Centrada: 'justify-items-center' asegura el centrado en PC */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-16 lg:gap-8 justify-items-center">
        {t.process.map((item, index) => (
          <div 
            key={index} 
            className="relative group text-center flex flex-col items-center max-w-[280px] w-full"
          >
            {/* Número de paso: Centrado con 'left-1/2' y '-translate-x-1/2' */}
            <div className="text-8xl md:text-9xl font-black opacity-10 absolute -top-12 md:-top-16 left-1/2 transform -translate-x-1/2 group-hover:text-blue-600 group-hover:opacity-20 transition-all duration-500 italic tracking-tighter select-none">
              {item.step}
            </div>

            <div className="relative z-10 pt-4">
              <h3 className={`text-2xl font-black uppercase mb-4 italic tracking-tight ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                {item.title}
              </h3>
              <p className={`text-sm leading-relaxed font-medium ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                {item.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}