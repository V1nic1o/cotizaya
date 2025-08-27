import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-white text-gray-800 py-12 px-6 border-t border-gray-200">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Marca */}
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-2">
            Cotiza<span className="text-pink-500">Ya</span>
          </h2>
          <p className="text-sm text-gray-500">
            Cotizaciones profesionales en segundos. Hecho para freelancers y equipos ágiles.
          </p>
        </div>

        {/* Navegación */}
        <div>
          <h3 className="text-sm font-semibold text-gray-900 mb-4">Navegación</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/" className="hover:text-emerald-600 transition">Inicio</Link>
            </li>
            <li>
              <a href="#precio" className="hover:text-emerald-600 transition">Precio</a>
            </li>
            <li>
              <Link to="/login" className="hover:text-emerald-600 transition">Ingresar</Link>
            </li>
          </ul>
        </div>

        {/* Redes sociales */}
        <div>
          <h3 className="text-sm font-semibold text-gray-900 mb-4">Síguenos</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="https://www.facebook.com/" target="_blank" rel="noreferrer" className="hover:text-emerald-600 transition">
                Facebook
              </a>
            </li>
            <li>
              <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" className="hover:text-emerald-600 transition">
                Instagram
              </a>
            </li>
            <li>
              <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" className="hover:text-emerald-600 transition">
                LinkedIn
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Línea inferior */}
      <div className="border-t border-gray-200 mt-10 pt-6 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} CotizaYa. Todos los derechos reservados.
      </div>
    </footer>
  );
};

export default Footer;