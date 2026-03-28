import React, { useEffect, useState, useRef } from "react";

// Tu componente de lógica de conteo con el estilo aplicado
function Counter({ target, darkMode }) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const countRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );
    if (countRef.current) observer.observe(countRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;
    let startTime = null;
    const end = parseInt(target);
    const duration = 2000;
    if (isNaN(end)) return;

    const step = (currentTime) => {
      if (!startTime) startTime = currentTime;
      const progress = currentTime - startTime;
      const progressPercentage = Math.min(progress / duration, 1);
      const currentCount = Math.floor(progressPercentage * end);
      setCount(currentCount);
      if (progress < duration) {
        window.requestAnimationFrame(step);
      }
    };
    const animationFrame = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(animationFrame);
  }, [target, isVisible]);

  return <span ref={countRef}>{count.toLocaleString()}</span>;
}

export default function Metrics({ darkMode }) {
  const stats = [
    { label: "PROYECTOS", value: "10", suffix: "+" },
    { label: "INGENIEROS", value: "6", suffix: "" },
    { label: "AÑOS", value: "3", suffix: "+" },
    { label: "SATISFACCIÓN", value: "100", suffix: "%" }
  ];

  return (
    <section id="metricas" className="py-32 relative overflow-hidden bg-transparent">
      {/* Resplandor de fondo para que no se vea "apagado" */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-32 bg-blue-600/5 blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
          {stats.map((stat, i) => (
            <div key={i} className="flex flex-col items-center group">
              <div className="relative">
                {/* Aplicamos el estilo de fuente y el glow que pediste */}
                <span className={`text-5xl md:text-7xl font-[1000] italic tracking-tighter transition-all duration-500 ${
                  darkMode 
                    ? 'text-white drop-shadow-[0_0_15px_rgba(37,99,235,0.6)] group-hover:drop-shadow-[0_0_25px_rgba(37,99,235,0.9)]' 
                    : 'text-slate-900'
                }`}>
                  <Counter target={stat.value} darkMode={darkMode} />
                  {stat.suffix}
                </span>
                
                {/* Línea decorativa que crece al hacer hover */}
                <div className="h-1.5 w-0 group-hover:w-full bg-blue-600 transition-all duration-500 mt-2 mx-auto rounded-full shadow-[0_0_10px_rgba(37,99,235,0.5)]"></div>
              </div>

              <span className={`mt-6 text-[11px] font-black tracking-[0.4em] uppercase transition-all duration-300 ${
                darkMode ? 'text-gray-500 group-hover:text-blue-400' : 'text-slate-400 group-hover:text-blue-600'
              }`}>
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}