import React, { useContext } from 'react';
import { LanguageContext } from '../context/LanguageContext';

export default function CaseStudies({ darkMode }) {
  const { t } = useContext(LanguageContext);

  return (
    <section className={`py-24 px-6 ${darkMode ? 'bg-black/20' : 'bg-slate-100/50'}`}>
      <div className="max-w-7xl mx-auto">
        <h2 className={`text-4xl md:text-6xl font-black mb-16 uppercase italic ${darkMode ? 'text-white' : 'text-slate-900'}`}>
          Casos de Éxito
        </h2>

        <div className="space-y-8">
          {t.caseStudies.map((caseItem, index) => (
            <div key={index} className={`p-8 md:p-12 rounded-[2rem] border transition-all ${
              darkMode ? 'bg-white/5 border-white/10' : 'bg-white border-slate-200'
            }`}>
              <div className="grid md:grid-cols-3 gap-8 items-center">
                <div>
                  <h3 className="text-3xl font-black uppercase italic mb-4">{caseItem.title}</h3>
                  <div className="flex flex-wrap gap-2">
                    {caseItem.tech.map((tag, i) => (
                      <span key={i} className="text-[10px] font-bold px-3 py-1 bg-blue-600/10 text-blue-500 rounded-full uppercase">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="space-y-4">
                  <p className="text-sm"><strong className="text-blue-500 uppercase">Problema:</strong> <span className={darkMode ? 'text-gray-400' : 'text-gray-600'}>{caseItem.problem}</span></p>
                  <p className="text-sm"><strong className="text-blue-500 uppercase">Solución:</strong> <span className={darkMode ? 'text-gray-400' : 'text-gray-600'}>{caseItem.solution}</span></p>
                </div>
                <div className="bg-blue-600/5 p-6 rounded-2xl border border-blue-600/10">
                  <p className="text-sm font-bold uppercase mb-2 text-blue-500 italic">Resultado:</p>
                  <p className="text-lg font-black uppercase italic">{caseItem.result}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}