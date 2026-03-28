import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import Sidebar from './components/Sidebar';

export default function AdminLayout() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    // 'w-screen' asegura que el layout use el 100% del ancho del navegador
    <div className="flex h-screen w-screen overflow-hidden bg-[#020d10]">
      
      {/* SIDEBAR FIJO */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-[#051e26] border-r border-white/5 
        transform transition-transform duration-300 ease-in-out
        md:relative md:translate-x-0 shrink-0
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <Sidebar closeMenu={() => setIsMobileMenuOpen(false)} />
      </aside>

      {/* CONTENIDO PRINCIPAL EXPANDIDO */}
      <main className="flex-1 flex flex-col min-w-0 h-full bg-[#020d10]">
        
        {/* HEADER MÓVIL */}
        <header className="md:hidden flex items-center justify-between p-4 bg-[#051e26] border-b border-white/5">
          <span className="text-white font-black italic tracking-tighter">SENK.</span>
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-blue-500 p-2 bg-blue-500/10 rounded-xl">
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </header>

        {/* ÁREA DE CONTENIDO SIN RESTRICCIONES */}
        <div className="flex-1 overflow-y-auto custom-scrollbar">
          {/* Eliminamos 'max-w-7xl' o similares. 
             'w-full' hace que se pegue a los bordes.
          */}
          <div className="p-4 md:p-8 w-full">
            <Outlet /> 
          </div>
        </div>

      </main>
    </div>
  );
}