import React from 'react';
import { FiMenu, FiX } from 'react-icons/fi';
import {
  MdDashboard,
  MdBusiness,
  MdAddCircleOutline,
  MdHistory
} from 'react-icons/md';
import { Link } from 'react-router-dom';

const FloatingNavButton = ({ abierto, setAbierto }) => {
  const opciones = [
    { label: 'Dashboard', icono: <MdDashboard size={18} />, ruta: '/dashboard' },
    { label: 'Empresa', icono: <MdBusiness size={18} />, ruta: '/empresa' },
    { label: 'Crear Cotización', icono: <MdAddCircleOutline size={18} />, ruta: '/cotizaciones/nueva' },
    { label: 'Historial', icono: <MdHistory size={18} />, ruta: '/cotizaciones/historial' },
  ];

  return (
    <>
      {/* Fondo oscuro transparente cuando está abierto */}
      {abierto && (
        <div
          className="fixed inset-0 bg-black bg-opacity-40 z-40"
          onClick={() => setAbierto(false)}
        />
      )}

      {/* Burbujas flotantes */}
      {abierto && (
        <div className="fixed bottom-[100px] right-6 z-50 flex flex-col items-end gap-3 animate-fade-in">
          {opciones.map((opcion, index) => (
            <Link
              key={index}
              to={opcion.ruta}
              onClick={() => setAbierto(false)}
              className="flex items-center justify-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-full shadow-lg hover:bg-blue-700 transition-all duration-200 transform hover:scale-105 text-sm font-semibold min-w-[180px]"
            >
              <span className="flex-shrink-0">{opcion.icono}</span>
              <span className="whitespace-nowrap">{opcion.label}</span>
            </Link>
          ))}
        </div>
      )}

      {/* Botón principal flotante */}
      <button
        onClick={() => setAbierto(prev => !prev)}
        className="fixed bottom-6 right-6 z-50 bg-blue-600 hover:bg-blue-700 text-white rounded-full p-4 shadow-xl transition duration-300 ease-in-out"
      >
        {abierto ? <FiX size={24} /> : <FiMenu size={24} />}
      </button>
    </>
  );
};

export default FloatingNavButton;