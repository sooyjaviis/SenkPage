import React, { useContext } from 'react';
import { LanguageContext } from '../context/LanguageContext';

export default function Services({ darkMode }) {
  const { t } = useContext(LanguageContext);

  return (
    <section id="servicios" className="py-24 px-6 max-w-7xl mx-auto relative z-10">
      <div className="text-center mb-16">
        <h2 className={`text-4xl md:text-6xl font-black mb-4 uppercase italic ${darkMode ? 'text-white' : 'text-slate-900'}`}>
          {t.secTitles.servicios}
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {t.servList.map((service, index) => (
          <div 
            key={index} 
            className={`p-8 rounded-3xl border transition-all hover:-translate-y-2 ${
              darkMode ? 'bg-white/5 border-white/10 hover:bg-white/10' : 'bg-white border-slate-200 shadow-xl'
            }`}
          >
            <div className="text-blue-500 mb-6">{service.icon}</div>
            <h3 className="text-xl font-bold mb-4">{service.t}</h3>
            <p className={darkMode ? 'text-gray-400' : 'text-gray-600'}>{service.d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}