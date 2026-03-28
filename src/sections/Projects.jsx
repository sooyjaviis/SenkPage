import React, { useContext, useState, useEffect } from 'react';
import { LanguageContext } from '../context/LanguageContext';
import { ExternalLink, X, Globe, Cpu } from 'lucide-react';

export default function Projects({ darkMode }) {
  const { t } = useContext(LanguageContext);
  const [selectedProject, setSelectedProject] = useState(null);
  const [isAnimate, setIsAnimate] = useState(false);

  useEffect(() => {
    if (selectedProject) {
      setTimeout(() => setIsAnimate(true), 10);
      document.body.style.overflow = 'hidden';
    } else {
      setIsAnimate(false);
      document.body.style.overflow = 'unset';
    }
  }, [selectedProject]);

  if (!t) return null;

  const handleClose = () => {
    setIsAnimate(false);
    setTimeout(() => setSelectedProject(null), 400);
  };

  return (
    <section id="proyectos" className="py-20 md:py-32 px-4 md:px-6 max-w-7xl mx-auto relative z-10">
      <h2 className={`text-5xl md:text-7xl font-[1000] mb-12 md:mb-20 uppercase italic tracking-tighter text-center ${
        darkMode ? 'text-white' : 'text-slate-900'
      }`}>
        {t.secTitles.proyectos}
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-10">
        {t.projects.map((project, index) => (
          <div 
            key={index} 
            onClick={() => setSelectedProject(project)}
            className={`group cursor-pointer relative rounded-[2rem] md:rounded-[2.5rem] overflow-hidden border transition-all duration-500 hover:-translate-y-2 md:hover:-translate-y-4 shadow-xl ${
              darkMode 
                ? 'bg-white/[0.02] border-white/10 shadow-black/40 backdrop-blur-md hover:border-blue-500/50' 
                : 'bg-white border-slate-200 shadow-slate-200/50 hover:border-blue-500/50'
            }`}
          >
            <div className="h-48 md:h-64 overflow-hidden relative">
              <img src={project.img} alt={project.n} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                 <span className="bg-blue-600 text-white text-[10px] font-black px-6 py-2 rounded-full uppercase tracking-widest shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                   {t.buttons.demo}
                 </span>
              </div>
            </div>

            <div className="p-6 md:p-10">
              <span className="text-[9px] md:text-[10px] font-black text-blue-500 uppercase tracking-[0.3em] block mb-2 md:mb-4">{project.tech}</span>
              <h3 className={`text-xl md:text-2xl font-[1000] mb-2 md:mb-4 italic uppercase tracking-tighter ${darkMode ? 'text-white' : 'text-slate-900'}`}>{project.n}</h3>
              <p className="text-xs md:text-sm line-clamp-2 opacity-60 font-medium leading-relaxed">{project.d}</p>
            </div>
          </div>
        ))}
      </div>

      {/* --- MODAL RESPONSIVO --- */}
      {selectedProject && (
        <div 
          className={`fixed inset-0 z-[100] flex items-center justify-center p-2 md:p-6 transition-all duration-500 ease-in-out ${
            isAnimate ? 'bg-black/90 backdrop-blur-xl opacity-100' : 'bg-transparent backdrop-blur-0 opacity-0'
          }`}
          onClick={handleClose}
        >
          <div 
            className={`relative w-full max-w-4xl max-h-[95vh] md:max-h-none overflow-y-auto md:overflow-hidden rounded-[2rem] md:rounded-[2.5rem] border transition-all duration-500 ${
              darkMode ? 'bg-[#001a24] border-white/10' : 'bg-white border-slate-200'
            } ${
              isAnimate ? 'scale-100 translate-y-0 opacity-100' : 'scale-95 translate-y-10 opacity-0'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Botón cerrar mejorado para móvil */}
            <button 
              onClick={handleClose}
              className="absolute top-4 right-4 z-50 p-3 bg-black/40 hover:bg-red-500 text-white rounded-full transition-all duration-300"
            >
              <X size={20} />
            </button>

            <div className="flex flex-col md:flex-row">
              {/* Imagen: Menos altura en móvil */}
              <div className="w-full md:w-1/2 h-56 md:h-auto shrink-0">
                <img src={selectedProject.img} alt={selectedProject.n} className="w-full h-full object-cover" />
              </div>

              {/* Info: Paddings reducidos en móvil */}
              <div className="w-full md:w-1/2 p-6 md:p-14 flex flex-col">
                <div className="flex items-center gap-2 mb-4">
                  <div className="h-[2px] w-6 md:w-8 bg-blue-600"></div>
                  <span className="text-blue-500 text-[9px] md:text-[10px] font-black tracking-[0.3em] uppercase">
                    {selectedProject.tech}
                  </span>
                </div>
                
                <h3 className="text-3xl md:text-5xl font-[1000] italic uppercase tracking-tighter mb-4 md:mb-6 leading-[0.9] text-white">
                  {selectedProject.n}
                </h3>
                
                <p className={`text-xs md:text-sm leading-relaxed mb-8 md:mb-10 font-medium ${darkMode ? 'text-gray-400' : 'text-slate-600'}`}>
                  {selectedProject.desc || selectedProject.d}
                </p>

                <div className="flex flex-col gap-3 md:gap-4 mt-auto">
                  <a 
                    href={selectedProject.demo} 
                    target="_blank" 
                    rel="noreferrer" 
                    className="flex items-center justify-center gap-3 w-full py-4 md:py-5 bg-blue-600 text-white rounded-[1rem] md:rounded-[1.2rem] font-black uppercase text-[10px] tracking-[0.2em] hover:bg-blue-500 shadow-xl shadow-blue-600/30 transition-all active:scale-95"
                  >
                    <Globe size={18} /> {t.buttons.demo}
                  </a>
                  
                  <button 
                    onClick={handleClose}
                    className={`w-full py-4 md:py-5 rounded-[1rem] md:rounded-[1.2rem] font-black uppercase text-[10px] tracking-[0.2em] transition-all ${
                      darkMode ? 'bg-white/5 hover:bg-white/10 text-white' : 'bg-slate-100 hover:bg-slate-200 text-slate-900'
                    }`}
                  >
                    {t.buttons.close}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}