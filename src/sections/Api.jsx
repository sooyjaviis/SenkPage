import React from 'react';
import { Link } from 'react-router-dom';

const Api = ({ darkMode }) => {
  return (
    <section className="py-20 px-6">
      <div className={`max-w-5xl mx-auto rounded-3xl p-10 text-center border overflow-hidden relative transition-all duration-500 ${
        darkMode 
          ? 'bg-slate-900/40 border-blue-500/30 shadow-[0_0_40px_rgba(0,212,255,0.1)]' 
          : 'bg-white border-slate-200 shadow-2xl'
      }`}>
        
        <div className="absolute top-0 left-0 opacity-5 select-none pointer-events-none p-4 text-left font-mono text-xs">
          <pre>{`fetch('https://senk.host/api/team')\n  .then(res => res.json())\n  .then(data => console.log(data));`}</pre>
        </div>

        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 text-blue-400 mb-6 border border-blue-500/20">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            <code className="text-xs font-bold uppercase tracking-widest">Public API Access</code>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-black mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-500">
            ¿Eres Developer? <br/> <span className="text-blue-400">Consume nuestro Team</span>
          </h2>
          
          <p className={`text-lg mb-10 max-w-2xl mx-auto leading-relaxed ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            Hemos liberado un endpoint público para que cualquier entusiasta del desarrollo pueda consumir la información de nuestro equipo. Estructura limpia, rápida y en tiempo real.
          </p>

          <Link 
            to="/api-equipo" 
            className="group relative inline-flex items-center gap-3 bg-white text-slate-950 font-black py-4 px-10 rounded-xl transition-all hover:bg-blue-400 hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(255,255,255,0.2)]"
          >
            <span>CONECTAR API</span>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 group-hover:translate-x-1 transition-transform" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </Link>
        </div>
      </div>
      
    </section>
  );
};

export default Api;