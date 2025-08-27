import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, LogOut } from 'lucide-react';

const UserMenu = () => {
  const [open, setOpen] = useState(false);
  const [usuario, setUsuario] = useState(null);
  const menuRef = useRef(null);
  const navigate = useNavigate();

  const token = localStorage.getItem('token');

  const toggleMenu = () => setOpen(!open);

  const cerrarSesion = () => {
    localStorage.removeItem('token');
    window.location.href = '/login';
  };

  const irAMiPerfil = () => {
    setOpen(false);
    navigate('/mi-perfil');
  };

  useEffect(() => {
    const obtenerDatos = async () => {
      try {
        const res = await fetch(`${import.meta.env.VITE_API_URL}/usuario`, {
          method: 'GET',
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!res.ok) throw new Error('Error al obtener usuario');

        const data = await res.json();
        setUsuario(data);
      } catch (error) {
        console.error('❌ Error al obtener usuario desde UserMenu:', error);
      }
    };

    obtenerDatos();
  }, [token]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  if (!usuario) return null;

  return (
    <>
      {/* Botón del usuario */}
      <div className="relative z-50" ref={menuRef}>
        <button
          onClick={toggleMenu}
          className="w-8 h-8 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center hover:bg-blue-700 transition"
          title="Menú de usuario"
        >
          {usuario.nombre?.charAt(0).toUpperCase() || '?'}
        </button>

        {/* Menú flotante */}
        {open && (
          <div className="absolute right-0 top-12 w-64 rounded-lg shadow-lg text-gray-900 overflow-hidden z-50 border border-gray-200 bg-white">
            {/* Info del usuario */}
            <div className="px-4 py-3 border-b border-gray-200 bg-gray-50">
              <div className="font-semibold text-gray-900">{usuario.nombre || 'Usuario'}</div>
              <div className="text-sm text-gray-500">{usuario.correo || 'correo@ejemplo.com'}</div>
            </div>

            {/* Opción: Mi perfil */}
            <button
              onClick={irAMiPerfil}
              className="flex items-center gap-3 px-4 py-3 hover:bg-gray-100 w-full text-left text-sm text-gray-800 transition"
            >
              <User className="w-5 h-5 text-blue-600" />
              Mi perfil
            </button>

            {/* Opción: Cerrar sesión */}
            <button
              onClick={cerrarSesion}
              className="flex items-center gap-3 px-4 py-3 hover:bg-gray-100 w-full text-left text-sm text-red-600 transition border-t border-gray-200"
            >
              <LogOut className="w-5 h-5" />
              Cerrar sesión
            </button>
          </div>
        )}
      </div>

      {/* Fondo traslúcido oscuro */}
      {open && (
        <div
          className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40"
          onClick={() => setOpen(false)}
        />
      )}
    </>
  );
};

export default UserMenu;