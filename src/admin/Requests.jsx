import React, { useState, useEffect } from 'react';
import { Mail, User, MessageSquare, RefreshCw, AlertCircle, Archive } from 'lucide-react';

export default function Requests() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchRequests = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('https://senk.senk.host/api/v1/contactos.php');
      if (!response.ok) throw new Error(`Error servidor: ${response.status}`);
      const data = await response.json();
      if (Array.isArray(data)) setRequests(data);
      else setError(data.error || "Formato no reconocido");
    } catch (err) {
      setError("Error de conexión con la API");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchRequests(); }, []);

  return (
    <div className="w-full">
      {/* Contenedor con límite de ancho para legibilidad */}
      <div className="max-w-[1400px] mx-auto">
        
        {/* HEADER: Más elegante, menos ruidoso */}
        <div className="flex justify-between items-end mb-10">
          <div>
            <h1 className="text-3xl font-black italic uppercase tracking-tighter text-white">
              SOLICITUDES DE <span className="text-blue-500">CONTACTO</span>
            </h1>
            <p className="text-[10px] text-blue-400/40 font-bold tracking-[0.3em] uppercase mt-1">
              Lead Management System / SENK v1.0
            </p>
          </div>
          
          <button 
            onClick={fetchRequests}
            disabled={loading}
            className="flex items-center gap-2 bg-blue-600/5 hover:bg-blue-600/10 text-blue-400 px-5 py-2.5 rounded-xl border border-blue-500/20 transition-all text-[10px] font-black uppercase tracking-widest disabled:opacity-50"
          >
            <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
            {loading ? 'Sincronizando...' : 'Actualizar'}
          </button>
        </div>

        {/* LISTADO DE SOLICITUDES */}
        <div className="grid gap-4">
          {loading && requests.length === 0 ? (
            <div className="py-20 flex flex-col items-center opacity-20">
              <RefreshCw size={40} className="animate-spin mb-4 text-blue-500" />
              <p className="text-xs font-black uppercase tracking-[0.4em]">Cargando base de datos...</p>
            </div>
          ) : (
            requests.map((req) => (
              <div 
                key={req.id} 
                className="bg-[#051e26]/40 border border-white/5 p-6 rounded-[2rem] hover:bg-[#051e26]/60 transition-all group relative overflow-hidden"
              >
                {/* Indicador de acento delgado */}
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-500 opacity-0 group-hover:opacity-100 transition-all duration-300"></div>
                
                <div className="flex flex-col lg:flex-row gap-6">
                  {/* LADO IZQUIERDO: Usuario e Info */}
                  <div className="lg:w-1/4 border-r border-white/5 pr-6">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 bg-blue-500/10 rounded-lg text-blue-500">
                        <User size={18} />
                      </div>
                      <span className="font-black text-lg text-white italic truncate uppercase">{req.nombre}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-500 group-hover:text-gray-300 transition-colors">
                      <Mail size={14} />
                      <span className="text-[11px] font-bold truncate">{req.correo}</span>
                    </div>
                    <div className="mt-4 text-[9px] font-black text-gray-600 uppercase tracking-tighter">
                      RECIBIDO: {req.fecha_registro}
                    </div>
                  </div>

                  {/* CENTRO: El Mensaje */}
                  <div className="flex-1">
                    <div className="bg-black/20 p-5 rounded-2xl border border-white/5 relative h-full">
                      <MessageSquare size={14} className="absolute top-4 right-4 text-white/5" />
                      <p className="text-sm text-gray-400 leading-relaxed italic">"{req.mensaje}"</p>
                    </div>
                  </div>

                  {/* LADO DERECHO: Acciones */}
                  <div className="flex lg:flex-col justify-end items-center gap-2">
                    <button className="p-3 bg-emerald-500/5 hover:bg-emerald-500 text-emerald-500 hover:text-white rounded-xl border border-emerald-500/10 transition-all">
                      <Archive size={18} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}