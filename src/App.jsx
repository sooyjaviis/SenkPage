import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Vistas
import LandingPage from './LandingPage'; 
import Login from './admin/Login';
import Dashboard from './admin/Dashboard';
import Requests from './admin/Requests';
import Proyectos from './admin/Proyectos';
import AdminLayout from './admin/AdminLayout';
import TeamApi from './api_senk/TeamSection'; // <--- 1. Importa tu componente
const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('senk_admin_token');
  return token ? children : <Navigate to="/admin/login" replace />;
};

export default function App() {
  return (
    <Router>
      <Routes>
        {/* Pública */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/admin/login" element={<Login />} />
        {/* 👇 2. ESTA ES LA RUTA QUE HACE QUE EL BOTÓN FUNCIONE */}
        <Route path="/api-equipo" element={<TeamApi />} />
        {/* --- CONFIGURACIÓN MAESTRA --- */}
        <Route 
          path="/admin" 
          element={<ProtectedRoute><AdminLayout /></ProtectedRoute>}
        >
          {/* Estas son las rutas que el Outlet va a renderizar */}
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="projects" element={<Proyectos />} />
          <Route path="requests" element={<Requests />} />
          
          {/* Redirección interna: si entras a /admin te manda al dashboard */}
          <Route index element={<Navigate to="dashboard" replace />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}