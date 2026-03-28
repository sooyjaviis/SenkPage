import React from 'react';

export default function Footer({ darkMode }) {
  return (
    <footer className={`py-12 border-t ${darkMode ? 'border-white/5 bg-[#000d12]' : 'border-black/5 bg-gray-50'}`}>
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
        <div>
          <div className="text-2xl font-black tracking-tighter italic mb-2">
            SENK<span className="text-blue-600">.</span>
          </div>
          <p className="text-xs opacity-50 font-medium uppercase tracking-widest">
            © 2026 Senk Software Studio. Built with Precision.
          </p>
        </div>

        <div className="flex gap-8 text-[10px] font-bold uppercase tracking-widest opacity-60">
          <a href="#inicio" className="hover:text-blue-600 transition-colors">Inicio</a>
          <a href="#servicios" className="hover:text-blue-600 transition-colors">Servicios</a>
          <a href="mailto:contacto@senk.host" className="hover:text-blue-600 transition-colors">Contacto</a>
        </div>
      </div>
    </footer>
  );
}