import React, { useEffect, useState } from 'react';
import { Menu } from 'lucide-react';
import UserMenu from './UserMenu';
import { useNavigate } from 'react-router-dom';
import { useLoader } from '../../../context/LoaderContext';

const Header = ({ toggleSidebar }) => {
  const [nombreUsuario, setNombreUsuario] = useState(null);
  const token = localStorage.getItem('token');
  const navigate = useNavigate();
  const { showLoader, hideLoader } = useLoader();

  useEffect(() => {
    const obtenerUsuario = async () => {
      try {
        const res = await fetch(`${import.meta.env.VITE_API_URL}/usuario`, {
          method: 'GET',
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!res.ok) throw new Error('No se pudo obtener el usuario');
        const data = await res.json();
        setNombreUsuario(data.nombre);
      } catch (error) {
        console.error('❌ Error al obtener usuario en Header:', error);
      }
    };

    obtenerUsuario();
  }, [token]);

  const irAPlanProfesional = async () => {
    try {
      showLoader();
      await new Promise((resolve) => setTimeout(resolve, 300));
      navigate('/detalle-plan');
    } finally {
      hideLoader();
    }
  };

  return (
    <header className="bg-gradient-to-br from-blue-100 via-blue-50 to-slate-100 border-b border-gray-200 shadow-md px-4 py-3 flex items-center justify-between md:pl-72 relative z-50">
      {/* Botón menú móvil */}
      <button
        className="md:hidden hover:bg-gray-100 p-1.5 rounded-md transition"
        onClick={toggleSidebar}
      >
        <Menu className="w-6 h-6 text-gray-700" />
      </button>

      {/* Área derecha */}
      <div className="flex items-center gap-4 ml-auto">
        {/* Botón de plan */}
        <button
          onClick={irAPlanProfesional}
          className="border border-blue-600 text-blue-600 hover:bg-blue-50 hover:text-blue-700 font-medium text-sm px-4 py-1.5 rounded-md transition whitespace-nowrap shadow-sm hover:shadow-md"
        >
          Mi plan
        </button>

        {/* Nombre del usuario */}
        {nombreUsuario && (
          <span className="text-sm text-gray-800 font-semibold tracking-wide">
            Hola, {nombreUsuario}
          </span>
        )}

        {/* Menú de usuario */}
        <UserMenu />
      </div>
    </header>
  );
};

export default Header;