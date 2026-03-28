import React, { useContext } from 'react';
import { LanguageContext } from '../context/LanguageContext';
import { Check } from 'lucide-react';

export default function Planes({ darkMode }) {
  const { t } = useContext(LanguageContext);

  const handleWhatsApp = (planName) => {
    const phone = "+5215665794133";
    const message = encodeURIComponent(`¡Hola SENK! Me interesa el ${planName}. ¿Podemos platicar?`);
    window.open(`https://wa.me/${phone}?text=${message}`, '_blank');
  };

  return (
    <section id="planes" className="py-32 px-6 max-w-7xl mx-auto relative z-10">
      <div className="text-center mb-20">
        <h2 className={`text-4xl md:text-7xl font-[1000] mb-4 uppercase italic tracking-tighter ${
          darkMode ? 'text-white' : 'text-slate-900'
        }`}>
          {t.secTitles.planes}
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
        {t.planesInfo.map((plan, index) => (
          <div 
            key={index} 
            className={`relative p-10 rounded-[2.5rem] border transition-all duration-500 flex flex-col ${
              plan.popular 
                ? (darkMode 
                    ? 'border-blue-500 bg-[#001a24] shadow-[0_0_50px_-10px_rgba(37,99,235,0.4)] md:-translate-y-4 scale-[1.02]' 
                    : 'border-blue-500 bg-white shadow-2xl shadow-blue-500/20 md:-translate-y-4 scale-[1.02]')
                : (darkMode 
                    ? 'border-white/10 bg-white/[0.02] backdrop-blur-sm' 
                    : 'border-slate-200 bg-white shadow-lg')
            }`}
          >
            {plan.popular && (
              <span className="absolute -top-5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-blue-700 to-blue-500 text-white text-[10px] font-black px-6 py-2 rounded-full uppercase tracking-[0.2em] shadow-xl z-20">
                Más Popular
              </span>
            )}

            <h3 className="text-2xl font-[1000] uppercase mb-2 italic tracking-tighter">{plan.n}</h3>
            <p className="text-[10px] font-bold uppercase tracking-widest opacity-50 mb-8">{plan.d}</p>
            
            <div className="text-5xl font-[1000] mb-10 text-blue-500 italic tracking-tighter">
              {plan.price}
            </div>
            
            <ul className="space-y-5 mb-12 flex-grow">
              {plan.features.map((feature, i) => (
                <li key={i} className="flex items-start gap-3 text-sm font-bold uppercase tracking-tight leading-tight">
                  <Check size={18} className="text-blue-500 shrink-0 mt-0.5" />
                  <span className={darkMode ? 'text-gray-300' : 'text-slate-700'}>{feature}</span>
                </li>
              ))}
            </ul>

            <button 
              onClick={() => handleWhatsApp(plan.n)}
              className={`w-full py-5 rounded-2xl font-black uppercase tracking-[0.2em] text-[10px] transition-all duration-300 ${
                plan.popular 
                  ? 'bg-blue-600 text-white hover:bg-blue-500 shadow-xl shadow-blue-600/40 hover:scale-[1.02]' 
                  : (darkMode 
                      ? 'bg-white/5 hover:bg-white/10 text-white border border-white/10' 
                      : 'border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white')
              }`}
            >
              Seleccionar Plan
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}