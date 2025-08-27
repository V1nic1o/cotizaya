import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import DropdownSoluciones from './DropdownSoluciones';
import DropdownProducto from './DropdownProducto';

const Header = () => {
  const [showSoluciones, setShowSoluciones] = useState(false);
  const [showProducto, setShowProducto] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileDropdown, setMobileDropdown] = useState({
    soluciones: false,
    producto: false,
  });

  // Scroll a la sección de precios
  const scrollToPrecio = () => {
    const precioSection = document.getElementById('precio');
    if (precioSection) {
      precioSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header className="bg-white shadow-sm sticky top-0 z-50 pt-4">
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between relative">
          {/* LOGO */}
          <Link to="/" className="flex items-center space-x-2 cursor-pointer group">
            <div className="w-8 h-8 bg-gradient-to-tr from-orange-300 via-pink-300 to-yellow-300 rounded-full transition group-hover:scale-105" />
            <span className="text-xl font-bold text-gray-800 group-hover:text-pink-400 transition">
              Cotiza<span className="text-pink-400 group-hover:text-pink-500">Ya</span>
            </span>
          </Link>

          {/* NAV - desktop */}
          <nav className="hidden md:flex space-x-10 text-gray-700 font-medium">
            <div
              className="relative flex items-center gap-1 cursor-pointer hover:text-pink-400 transition"
              onMouseEnter={() => setShowSoluciones(true)}
              onMouseLeave={() => setShowSoluciones(false)}
            >
              <span>Soluciones</span>
              <span className="text-xs mt-1">▼</span>
            </div>

            <div
              className="relative flex items-center gap-1 cursor-pointer hover:text-pink-400 transition"
              onMouseEnter={() => setShowProducto(true)}
              onMouseLeave={() => setShowProducto(false)}
            >
              <span>Producto</span>
              <span className="text-xs mt-1">▼</span>
            </div>

            <div
              className="cursor-pointer hover:text-pink-400 transition"
              onClick={scrollToPrecio}
            >
              Precio
            </div>
          </nav>

          {/* ACTIONS + MENU ICON */}
          <div className="flex items-center space-x-4">
            <div className="hidden md:flex items-center space-x-1 text-gray-600 cursor-pointer hover:text-pink-400">
              <span className="text-sm">ES</span>
            </div>

            <Link
              to="/login"
              className="hidden md:block bg-yellow-300 hover:bg-yellow-400 text-gray-900 font-semibold px-4 py-2 rounded-full shadow transition text-sm"
            >
              Comienza ahora
            </Link>

            {/* HAMBURGER ICON */}
            <button
              className="md:hidden text-gray-700 hover:text-pink-400 transition text-2xl"
              onClick={() => setMenuOpen(true)}
            >
              ☰
            </button>
          </div>
        </div>
      </header>

      {/* DROPDOWNS DESKTOP */}
      {showSoluciones && (
        <div
          className="absolute left-0 right-0 top-[90px] z-40"
          onMouseEnter={() => setShowSoluciones(true)}
          onMouseLeave={() => setShowSoluciones(false)}
        >
          <DropdownSoluciones />
        </div>
      )}

      {showProducto && (
        <div
          className="absolute left-0 right-0 top-[90px] z-40"
          onMouseEnter={() => setShowProducto(true)}
          onMouseLeave={() => setShowProducto(false)}
        >
          <DropdownProducto />
        </div>
      )}

      {/* MOBILE MENU FULL WIDTH PANEL */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 bg-white px-6 py-6 overflow-y-auto md:hidden transition-all">
          {/* CLOSE BUTTON */}
          <div className="flex justify-end mb-6">
            <button
              className="text-2xl text-gray-700 hover:text-pink-500"
              onClick={() => setMenuOpen(false)}
            >
              ×
            </button>
          </div>

          {/* MENU ITEMS */}
          <ul className="space-y-6 text-gray-800 font-medium text-lg">
            {/* Soluciones con desplegable */}
            <li>
              <div
                className="flex justify-between items-center cursor-pointer"
                onClick={() =>
                  setMobileDropdown(prev => ({
                    ...prev,
                    soluciones: !prev.soluciones,
                  }))
                }
              >
                <span>Soluciones</span>
                <span>{mobileDropdown.soluciones ? '▲' : '▼'}</span>
              </div>
              {mobileDropdown.soluciones && (
                <ul className="mt-2 ml-4 space-y-2 text-base text-gray-600">
                  <li>- Freelancers y Consultores</li>
                  <li>- Agencias de diseño</li>
                  <li>- Servicios técnicos</li>
                </ul>
              )}
            </li>

            {/* Producto con desplegable */}
            <li>
              <div
                className="flex justify-between items-center cursor-pointer"
                onClick={() =>
                  setMobileDropdown(prev => ({
                    ...prev,
                    producto: !prev.producto,
                  }))
                }
              >
                <span>Producto</span>
                <span>{mobileDropdown.producto ? '▲' : '▼'}</span>
              </div>
              {mobileDropdown.producto && (
                <ul className="mt-2 ml-4 space-y-2 text-base text-gray-600">
                  <li>- Generador de cotizaciones</li>
                  <li>- Plantillas reutilizables</li>
                  <li>- Exportación PDF</li>
                </ul>
              )}
            </li>

            {/* Precios */}
            <li className="cursor-pointer" onClick={() => {
              scrollToPrecio();
              setMenuOpen(false);
            }}>
              Precios
            </li>

            {/* Idioma */}
            <li className="cursor-pointer">ES</li>

            {/* CTA */}
            <li>
              <Link
                to="/login"
                className="block bg-yellow-300 hover:bg-yellow-400 text-gray-900 font-semibold w-full px-4 py-2 rounded-full shadow transition text-sm text-center"
              >
                Comienza ahora 
              </Link>
            </li>
          </ul>
        </div>
      )}
    </>
  );
};

export default Header;