import React, { useEffect, useContext, useRef } from 'react';
import { LanguageContext } from '../context/LanguageContext';

export default function Hero({ darkMode }) {
    const { t } = useContext(LanguageContext);
    const darkModeRef = useRef(darkMode);

    useEffect(() => { darkModeRef.current = darkMode; }, [darkMode]);

    return (
        <section id="inicio" className="relative flex flex-col items-center justify-center min-h-screen text-center overflow-hidden px-6">

            {/* Partículas de fondo */}
            <canvas id="particles" className="absolute inset-0 z-0 pointer-events-none opacity-40"></canvas>

            <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col items-center justify-center">
                {/* Badge superior */}
                <div className={`inline-block px-5 py-2 mb-8 border rounded-full text-[10px] font-bold tracking-[0.4em] uppercase backdrop-blur-sm ${darkMode ? 'border-blue-500/20 text-blue-400 bg-blue-500/5' : 'border-blue-600/10 text-blue-600 bg-blue-50/50'
                    }`}>
                    {t.hero.badge}
                </div>

                {/* TÍTULO CON EFECTO FORZADO */}
                <h1 className={`text-[9vw] md:text-[8vw] lg:text-[7.5vw] font-[1000] mb-8 uppercase italic leading-[0.85] tracking-tighter transition-all duration-700 ${darkMode ? 'text-metallic' : 'text-metallic-light'
                    }`}>
                    {t.hero.title}
                </h1>

                {/* Subtítulo */}
                <p className={`max-w-2xl mx-auto text-lg md:text-xl font-medium leading-relaxed mb-12 ${darkMode ? 'text-gray-400' : 'text-slate-500'
                    }`}>
                    {t.hero.subtitle}
                </p>

                {/* Botón Principal */}
                <button className="bg-blue-600 hover:bg-blue-500 text-white px-12 py-5 rounded-full font-black uppercase tracking-[0.2em] text-xs transition-all hover:scale-105 shadow-2xl shadow-blue-600/30">
                    {t.hero.cta}
                </button>
            </div>
        </section>
    );
}