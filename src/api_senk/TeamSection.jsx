import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import Swal from 'sweetalert2'; // <-- IMPORTANTE: Importar SweetAlert2

// --- CONFIGURACIÓN DEL MOVIMIENTO ---
const MAX_ROT = 20;
const SPRING_CONFIG = { stiffness: 100, damping: 20 };

const PhotoTilt = ({ src, alt }) => {
  const [isMobile, setIsMobile] = useState(false);
  const [permission, setPermission] = useState('none');

  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);

  const rotateX = useSpring(useTransform(y, [0, 1], [MAX_ROT, -MAX_ROT]), SPRING_CONFIG);
  const rotateY = useSpring(useTransform(x, [0, 1], [-MAX_ROT, MAX_ROT]), SPRING_CONFIG);

  useEffect(() => {
    const checkMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
    setIsMobile(checkMobile);

    if (checkMobile) {
      if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') {
        setPermission('prompt');
      } else {
        setPermission('granted');
      }
    }
  }, []);

  useEffect(() => {
    if (permission !== 'granted') return;
    const handleGyro = (e) => {
      const normX = (e.gamma + 30) / 60; 
      const normY = (e.beta - 20) / 60;
      x.set(Math.max(0, Math.min(1, normX)));
      y.set(Math.max(0, Math.min(1, normY)));
    };
    window.addEventListener('deviceorientation', handleGyro);
    return () => window.removeEventListener('deviceorientation', handleGyro);
  }, [permission, x, y]);

  const handleMouseMove = (e) => {
    if (isMobile) return;
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width);
    y.set((e.clientY - rect.top) / rect.height);
  };

  const requestPermission = async () => {
    try {
      const res = await DeviceOrientationEvent.requestPermission();
      setPermission(res === 'granted' ? 'granted' : 'denied');
    } catch (e) { console.error(e); }
  };

  return (
    <div className="relative group perspective-1000">
      {permission === 'prompt' && (
        <button 
          onClick={requestPermission}
          className="absolute inset-0 z-20 bg-black/70 backdrop-blur-md text-[10px] font-bold uppercase rounded-xl border border-cyan-500/50 text-cyan-400"
        >
          Activar Efecto 3D
        </button>
      )}
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={() => { x.set(0.5); y.set(0.5); }}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="w-full aspect-square rounded-xl overflow-hidden border border-slate-800/50 group-hover:border-cyan-500/50 shadow-2xl bg-black"
      >
        <img 
          src={src} 
          alt={alt} 
          className="w-full h-full object-cover scale-110 grayscale-[0.2] group-hover:grayscale-0 transition-all duration-700"
          onError={(e) => { e.target.src = 'https://via.placeholder.com/400x400?text=Senk+Member'; }}
        />
      </motion.div>
    </div>
  );
};

const SenkApiDocs = () => {
  const [team, setTeam] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('getting-started');

  useEffect(() => {
    fetch('https://senk.senk.host/api_senk/api_equipo.php')
      .then(res => res.json())
      .then(data => { 
        setTeam(data); 
        setLoading(false); 
      })
      .catch(err => {
        console.error("Error cargando API:", err);
        setLoading(false);
      });
  }, []);

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text).then(() => {
      const Toast = Swal.mixin({
        toast: true,
        position: 'top-end',
        showConfirmButton: false,
        timer: 2000,
        timerProgressBar: true,
        background: '#1a1a1a',
        color: '#fff',
        didOpen: (toast) => {
          toast.addEventListener('mouseenter', Swal.stopTimer)
          toast.addEventListener('mouseleave', Swal.resumeTimer)
        }
      });

      Toast.fire({
        icon: 'success',
        title: '¡Copiado al portapapeles!'
      });
    }).catch(() => {
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        text: 'No se pudo copiar el texto',
      });
    });
  };

  return (
    <div className="min-h-screen bg-[#010b10] text-slate-300 font-sans selection:bg-cyan-500/30">
      <nav className="flex justify-between items-center px-6 py-5 border-b border-white/5 bg-[#010b10]">
        <Link to="/" className="text-2xl font-black tracking-tighter flex items-center gap-2">
          <span className="text-white">SENK</span>
          <span className="text-cyan-400">API</span>
        </Link>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-10">
        {/* TABS */}
        <div className="flex gap-8 border-b border-white/5 mb-10 overflow-x-auto whitespace-nowrap scrollbar-hide">
          {['getting-started', 'team', 'endpoints'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-4 text-[11px] font-bold uppercase tracking-widest transition-all relative ${
                activeTab === tab ? 'text-cyan-400' : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              {tab.replace('-', ' ')}
              {activeTab === tab && (
                <motion.div layoutId="underline" className="absolute bottom-0 left-0 right-0 h-[2px] bg-cyan-400" />
              )}
            </button>
          ))}
        </div>

        {/* GUÍA DE INICIO */}
        {activeTab === 'getting-started' && (
          <div className="max-w-4xl animate-in fade-in duration-500">
            <h2 className="text-3xl font-bold text-white mb-4">Guía de Inicio</h2>
            <p className="mb-8 text-slate-400">
              Pon en marcha la API de SENK en minutos. <br/>
              <span className="text-cyan-400/80 font-medium italic">Protocolo de acceso público activado.</span>
            </p>

            <h3 className="text-lg font-bold text-white mb-4 uppercase tracking-tight">URL Base</h3>
            <div className="bg-[#02121a] p-5 rounded-xl border border-white/5 mb-10 flex justify-between items-center group">
              <code className="text-cyan-400 font-mono text-sm">https://senk.senk.host/api_senk/</code>
              <button 
                onClick={() => copyToClipboard('https://senk.senk.host/api_senk/')} 
                className="text-slate-600 hover:text-cyan-400 transition-colors text-xl"
              >
                <span role="img" aria-label="copy">📋</span>
              </button>
            </div>
          </div>
        )}

       {/* EQUIPO */}
{activeTab === 'team' && (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 animate-in slide-in-from-bottom-4 duration-500">
    {loading ? (
      <div className="col-span-full py-20 text-center text-cyan-500 font-mono animate-pulse">
        CARGANDO PROTOCOLO...
      </div>
    ) : (
      // QUITAMOS LAS LLAVES QUE ESTABAN AQUÍ
      team.map((member) => (
        <div
          key={member.id}
          className="bg-[#02121a] border border-white/5 p-6 rounded-2xl shadow-2xl flex flex-col hover:border-cyan-500/20 transition-all duration-300 group"
        >
          {/* Efecto Tilt en la foto */}
          <PhotoTilt src={member.foto} alt={member.nombre} />

          <div className="mt-6 flex flex-col flex-1">
            {/* Nombre del Ingeniero */}
            <h3 className="text-xl font-bold text-white mb-1">{member.nombre}</h3>

            {/* Rol en Cyan */}
            <p className="text-cyan-400 font-mono text-[10px] uppercase tracking-[0.2em] font-black mb-6">
              {member.rol_empresa || "OPERATIVO SENK"}
            </p>

            {/* Sección STACK */}
            <div className="bg-black/40 p-4 rounded-xl border border-white/5 mb-6">
              <p className="text-[9px] text-slate-500 font-bold uppercase tracking-widest mb-2">Stack</p>
              <p className="text-[10px] font-mono text-cyan-200/90 leading-relaxed">
                {member.lenguajes_pistola || "Cargando módulos..."}
              </p>
            </div>

            {/* Frase / Biografía con borde cian tenue */}
            <p className="text-slate-400 text-[11px] italic leading-relaxed border-l-2 border-cyan-500/30 pl-4 mb-6 line-clamp-3">
              "{member.biografia || member.descripcion}"
            </p>

            
          </div>
        </div>
      ))
    )}
  </div>
)}

        {/* ENDPOINTS */}
        {activeTab === 'endpoints' && (
          <div className="max-w-4xl space-y-6 animate-in fade-in duration-500">
            <h2 className="text-xl font-bold text-white uppercase tracking-widest mb-6">Recursos Disponibles</h2>
            {[
              { method: 'GET', path: '/api_equipo.php', desc: 'Lista completa del equipo' },
              { method: 'GET', path: '/api_equipo.php?id={id}', desc: 'Ficha individual por ID' }
            ].map((route, i) => (
              <div key={i} className="bg-[#02121a] p-4 rounded-xl border border-white/5 flex items-center gap-4">
                <span className="text-[10px] font-black bg-green-500/10 text-green-400 px-3 py-1 rounded border border-green-500/20">{route.method}</span>
                <code className="text-sm font-mono text-white flex-1">{route.path}</code>
                <span className="text-xs text-slate-500">{route.desc}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      <footer className="text-center py-20 border-t border-white/5 text-[10px] uppercase tracking-[0.3em] text-slate-600">
        &copy; {new Date().getFullYear()} Senk Team | Protocolo de Datos Externos
      </footer>
    </div>
  );
};

export default SenkApiDocs;