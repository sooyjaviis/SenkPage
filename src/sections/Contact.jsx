import React, { useContext, useState } from 'react';
import { LanguageContext } from '../context/LanguageContext';
import { Send, Mail, MapPin, Loader2 } from 'lucide-react';

export default function Contact({ darkMode }) {
  const { t } = useContext(LanguageContext);
  
  // Estados para la lógica de envío
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: '', message: '' });

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: '', message: '' });

    const formData = new FormData(e.target);
    const data = {
      nombre: formData.get('nombre'),
      correo: formData.get('correo'),
      mensaje: formData.get('mensaje')
    };

    try {
      // Ajusta esta URL a tu dominio real de Hostinger
      const response = await fetch('https://senk.senk.host/api/v1/contactos.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (response.ok) {
        setStatus({ type: 'success', message: '¡Mensaje enviado! Nos contactaremos pronto.' });
        e.target.reset(); // Limpia el formulario
      } else {
        setStatus({ type: 'error', message: result.error || 'Hubo un error al guardar.' });
      }
    } catch (error) {
      console.error("Error:", error);
      setStatus({ type: 'error', message: 'No se pudo conectar con el servidor.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contacto" className="py-24 px-6 max-w-7xl mx-auto relative z-10">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className={`text-4xl md:text-7xl font-black mb-8 uppercase italic leading-none ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            {t.secTitles.contacto}
          </h2>
          <p className={`text-xl mb-12 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            Estamos listos para transformar tu idea en ingeniería de precisión.
          </p>

          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-600/10 rounded-full flex items-center justify-center text-blue-600">
                <Mail size={20} />
              </div>
              <span className="font-bold">senkreno@senk.host</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-600/10 rounded-full flex items-center justify-center text-blue-600">
                <MapPin size={20} />
              </div>
              <span className="font-bold">Zumpango, México</span>
            </div>
          </div>
        </div>

        {/* FORMULARIO CON LÓGICA DE ENVÍO */}
        <form 
          onSubmit={handleContactSubmit}
          className={`p-8 md:p-12 rounded-[2.5rem] border ${darkMode ? 'bg-white/5 border-white/10' : 'bg-white border-slate-200 shadow-2xl'}`}
        >
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <input 
              required
              name="nombre"
              type="text" 
              placeholder="Nombre" 
              className={`w-full p-4 rounded-xl border outline-none focus:border-blue-500 transition-colors ${darkMode ? 'bg-white/5 border-white/10 text-white' : 'bg-slate-50 border-slate-200'}`} 
            />
            <input 
              required
              name="correo"
              type="email" 
              placeholder="Email" 
              className={`w-full p-4 rounded-xl border outline-none focus:border-blue-500 transition-colors ${darkMode ? 'bg-white/5 border-white/10 text-white' : 'bg-slate-50 border-slate-200'}`} 
            />
          </div>
          <textarea 
            required
            name="mensaje"
            placeholder="Cuéntanos tu proyecto..." 
            rows="4" 
            className={`w-full p-4 rounded-xl border outline-none focus:border-blue-500 transition-colors mb-6 ${darkMode ? 'bg-white/5 border-white/10 text-white' : 'bg-slate-50 border-slate-200'}`}
          ></textarea>
          
          <button 
            disabled={loading}
            type="submit"
            className="w-full bg-blue-600 text-white py-4 rounded-xl font-black uppercase tracking-widest hover:bg-blue-500 transition-all flex items-center justify-center gap-3 disabled:opacity-50"
          >
            {loading ? (
              <>Enviando... <Loader2 className="animate-spin" size={18} /></>
            ) : (
              <>Enviar Mensaje <Send size={18} /></>
            )}
          </button>

          {/* MENSAJES DE ESTADO */}
          {status.message && (
            <div className={`mt-6 p-4 rounded-xl text-center text-sm font-bold ${
              status.type === 'success' ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'
            }`}>
              {status.message}
            </div>
          )}
        </form>
      </div>
    </section>
  );
}