// src/context/LanguageContext.jsx
import React, { createContext, useState, useMemo } from 'react';
import { content } from '../utils/Content'; // Asegúrate que el archivo se llame content.jsx o content.js

export const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState('es');

  // Usamos useMemo para evitar renders innecesarios y asegurar que 't' siempre exista
  const t = useMemo(() => {
    if (!content) return null;
    return content[lang] || content['es'];
  }, [lang]);

  // Si por alguna razón crítica content no carga, evitamos el crash
  if (!t) {
    return <div style={{color: 'white', background: 'red', padding: '20px'}}>Error crítico: No se encontró el archivo de contenido.</div>;
  }

  return (
    <LanguageContext.Provider value={{ t, lang, setLang }}>
      {children}
    </LanguageContext.Provider>
  );
};