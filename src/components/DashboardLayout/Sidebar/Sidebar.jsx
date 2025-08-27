import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Building2,
  FileText,
  PlusCircle,
  History,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { useLoader } from '../../../context/LoaderContext';

const Sidebar = ({ isOpen, onClose }) => {
  const { showLoader } = useLoader();
  const [cotizacionesAbierto, setCotizacionesAbierto] = useState(false);

  const toggleCotizaciones = () => setCotizacionesAbierto(!cotizacionesAbierto);

  const linkBaseClass =
    'flex items-center gap-3 px-6 py-3 rounded-md text-base font-medium transition duration-200';
  const linkActiveClass =
    'bg-emerald-100 text-emerald-700 shadow-inner ring-1 ring-emerald-200';
  const linkInactiveClass =
    'text-gray-600 hover:bg-gray-50 hover:shadow-sm hover:ring-1 hover:ring-gray-200';

  const handleClick = () => {
    showLoader();
    onClose();
  };

  return (
    <>
      {/* 🔳 Overlay para móviles */}
      <div
        className={`fixed inset-0 bg-black bg-opacity-40 z-30 transition-opacity duration-300 md:hidden ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      />

      <aside
        className={`fixed top-0 left-0 h-full w-64 bg-gradient-to-br from-blue-100 via-blue-50 to-slate-100 border-r border-gray-200 shadow-lg z-40 transition-transform duration-300
        ${isOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0`}
      >
        <div className="p-6 text-2xl font-extrabold text-emerald-600 tracking-wide border-b border-gray-200">
          Cotiza<span className="text-emerald-500">Ya</span>
        </div>

        <nav className="mt-6 space-y-1">
          {/* Dashboard */}
          <NavLink
            to="/dashboard"
            className={({ isActive }) =>
              `${linkBaseClass} ${isActive ? linkActiveClass : linkInactiveClass}`
            }
            onClick={handleClick}
          >
            <LayoutDashboard size={20} />
            Dashboard
          </NavLink>

          {/* Empresa */}
          <NavLink
            to="/empresa"
            className={({ isActive }) =>
              `${linkBaseClass} ${isActive ? linkActiveClass : linkInactiveClass}`
            }
            onClick={handleClick}
          >
            <Building2 size={20} />
            Empresa
          </NavLink>

          {/* Cotizaciones */}
          <button
            onClick={toggleCotizaciones}
            className={`${linkBaseClass} w-full text-left ${
              cotizacionesAbierto ? linkActiveClass : linkInactiveClass
            }`}
          >
            <FileText size={20} />
            Cotizaciones
            <span className="ml-auto">
              {cotizacionesAbierto ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
            </span>
          </button>

          {cotizacionesAbierto && (
            <div className="ml-8 mt-1 space-y-1">
              <NavLink
                to="/cotizaciones/nueva"
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-2 text-sm rounded-md transition duration-200 ${
                    isActive
                      ? 'bg-emerald-50 text-emerald-700 shadow-inner ring-1 ring-emerald-100'
                      : 'text-gray-600 hover:bg-gray-50 hover:shadow-sm hover:ring-1 hover:ring-gray-200'
                  }`
                }
                onClick={handleClick}
              >
                <PlusCircle size={16} />
                Crear Cotización
              </NavLink>

              <NavLink
                to="/cotizaciones/historial"
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-2 text-sm rounded-md transition duration-200 ${
                    isActive
                      ? 'bg-emerald-50 text-emerald-700 shadow-inner ring-1 ring-emerald-100'
                      : 'text-gray-600 hover:bg-gray-50 hover:shadow-sm hover:ring-1 hover:ring-gray-200'
                  }`
                }
                onClick={handleClick}
              >
                <History size={16} />
                Historial
              </NavLink>
            </div>
          )}
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;