// src/components/DashboardLayout/DashboardLayout.jsx
import React, { useState } from 'react';
import Header from './Header/Header';
import Sidebar from './Sidebar/Sidebar';
import FloatingNavButton from './Sidebar/FloatingNavButton';
import { Outlet } from 'react-router-dom';

const DashboardLayout = () => {
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [menuAbierto, setMenuAbierto] = useState(false); // Estado para las burbujas de navegación

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Sidebar clásico */}
      <Sidebar isOpen={isSidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="md:pl-64">
        {/* Header superior */}
        <Header toggleSidebar={() => setSidebarOpen(!isSidebarOpen)} />

        {/* Contenido central */}
        <main className="p-6 min-h-screen bg-white">
          <Outlet />
        </main>
      </div>

      {/* 🔘 Botón flotante y navegación con burbujas */}
      <FloatingNavButton abierto={menuAbierto} setAbierto={setMenuAbierto} />
    </div>
  );
};

export default DashboardLayout;