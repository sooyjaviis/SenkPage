import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  FolderKanban, 
  MessageSquare, 
  LogOut, 
  Terminal,
  ChevronRight,
  X
} from 'lucide-react';

export default function Sidebar({ closeMenu }) {
  // 1. Buscamos el nombre real (Columna 'nombre' en tu BD)
  // 2. Si no hay sesión, usamos 'Invitado' por seguridad
  const fullName = localStorage.getItem('user_real_name') || 'Invitado';
  const userInitial = fullName.charAt(0).toUpperCase();

  const menuItems = [
    { path: '/admin/dashboard', icon: <LayoutDashboard size={20}/>, label: 'Dashboard' },
    { path: '/admin/projects', icon: <FolderKanban size={20}/>, label: 'Proyectos' },
    { path: '/admin/requests', icon: <MessageSquare size={20}/>, label: 'Mensajes' },
  ];

  const handleLogout = () => {
    // Limpiamos todo el rastro de la sesión
    localStorage.removeItem('senk_admin_token');
    localStorage.removeItem('user_real_name');
    window.location.href = '/admin/login';
  };

  return (
    <div className="flex flex-col h-full bg-[#051e26] border-r border-white/5 relative">
      
      {/* GLOW AMBIENTAL */}
      <div className="absolute top-0 left-0 w-full h-32 bg-blue-600/5 blur-[80px] pointer-events-none"></div>

      {/* BOTÓN CERRAR (Móvil) */}
      <div className="md:hidden absolute top-6 right-6 z-50">
        <button onClick={closeMenu} className="p-2 text-gray-500 hover:text-white transition-colors">
          <X size={24} />
        </button>
      </div>

      {/* LOGO SENK CORE */}
      <div className="p-8 mb-4">
        <div className="flex items-center gap-3 group">
          <div className="bg-blue-600 p-2 rounded-xl shadow-lg shadow-blue-600/40 group-hover:rotate-12 transition-transform duration-300">
            <Terminal size={24} className="text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-black italic tracking-tighter text-white leading-none">
              SENK<span className="text-blue-500">.</span>
            </h2>
            <span className="text-[8px] font-black uppercase tracking-[0.3em] text-blue-500/50">Core System</span>
          </div>
        </div>
      </div>

      {/* NAVEGACIÓN PRINCIPAL */}
      <nav className="flex-1 px-4 space-y-2">
        <div className="px-4 mb-4 text-[10px] font-black uppercase tracking-[0.2em] text-gray-600">
          Main Console
        </div>

        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            onClick={closeMenu}
            className={({ isActive }) => 
              `flex items-center justify-between px-5 py-4 rounded-[1.5rem] transition-all duration-300 group ${
                isActive 
                ? 'bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-xl shadow-blue-600/20 translate-x-1' 
                : 'text-gray-500 hover:bg-white/5 hover:text-gray-300'
              }`
            }
          >
            <div className="flex items-center gap-4">
              <span className="transition-transform group-hover:scale-110">{item.icon}</span>
              <span className="font-black text-[11px] uppercase tracking-widest">{item.label}</span>
            </div>
            <ChevronRight size={14} className="opacity-0 group-hover:opacity-50 transition-all" />
          </NavLink>
        ))}
      </nav>

      {/* FOOTER - USUARIO CONECTADO */}
      <div className="p-4 mt-auto">
        <div className="bg-black/20 border border-white/5 rounded-[2rem] p-4">
          <div className="flex items-center gap-3 mb-4 px-2">
            {/* Círculo con Inicial del 'nombre' en la BD */}
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-600 to-blue-400 flex items-center justify-center border-2 border-white/10 shadow-lg shadow-blue-500/10">
              <span className="text-white font-black text-sm uppercase">
                {userInitial}
              </span>
            </div>
            
            <div className="overflow-hidden">
              {/* Muestra "Administrador" si es Jeyvo, o el nombre de Harold */}
              <p className="text-[10px] font-black text-white uppercase truncate">
                {fullName}
              </p>
              <p className="text-[8px] font-bold text-emerald-500 uppercase tracking-widest animate-pulse">
                Online
              </p>
            </div>
          </div>
          
          <button 
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-3 px-4 py-3 rounded-xl bg-red-500/5 hover:bg-red-500 text-red-500 hover:text-white transition-all duration-300 font-black text-[10px] uppercase tracking-widest border border-red-500/10"
          >
            <LogOut size={16} />
            Cerrar Sesión
          </button>
        </div>
      </div>
    </div>
  );
}