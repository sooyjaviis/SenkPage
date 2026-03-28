import { useContext } from "react"
import { LanguageContext } from "../context/LanguageContext"

export default function Testimonials({ darkMode }) {
  const { t } = useContext(LanguageContext)

  // Si por alguna razón el contexto no carga, no rompemos la app
  if (!t) return null;

  // Definimos el título. Si no existe en secTitles, usamos uno por defecto.
  const sectionTitle = t.secTitles?.testimonios || (t.en ? "Client Feedback" : "Feedback Clientes");

  return (
    <section id="testimonios" className="py-32 px-6 relative z-10">
      <div className="max-w-7xl mx-auto">
        {/* TÍTULO CORREGIDO */}
        <h2 className={`text-4xl md:text-7xl font-[1000] mb-20 tracking-tighter uppercase italic text-center ${
          darkMode ? 'text-white' : 'text-slate-900'
        }`}>
          {sectionTitle}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Usamos t.testimonios que es el nombre que tienes en tu objeto content */}
          {(t.testimonios || []).map((test, i) => (
            <div
              key={i}
              className={`p-10 rounded-[2.5rem] border transition-all duration-500 hover:scale-[1.03] ${
                darkMode
                  ? 'bg-white/[0.02] border-white/10 text-white shadow-2xl shadow-black/40 backdrop-blur-md'
                  : 'bg-white border-slate-200 text-slate-900 shadow-xl shadow-slate-200/50'
              }`}
            >
              {/* Estrellas */}
              <div className={`mb-6 text-sm tracking-widest ${
                darkMode ? 'text-blue-400 drop-shadow-[0_0_8px_rgba(59,130,246,0.5)]' : 'text-blue-600'
              }`}>
                {"★".repeat(test.rating)}
              </div>

              <p className={`text-lg italic leading-relaxed mb-10 opacity-90 ${
                darkMode ? 'text-gray-300' : 'text-slate-700'
              }`}>
                "{test.text}"
              </p>

              <div className="flex flex-col border-l-2 border-blue-600 pl-4">
                <span className="font-[1000] uppercase italic tracking-wider text-blue-500">
                  {test.name}
                </span>
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] opacity-50">
                  {test.role}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}