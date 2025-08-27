import React from 'react';
import { Link } from 'react-router-dom';

const Precio = () => {
  return (
    <section id="precio" className="bg-white py-20 px-6">
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">
          Contamos con el <span className="text-emerald-600">plan perfecto</span> para ti
        </h2>
        <p className="text-lg text-gray-600 mb-12">
          Accede a todas las funciones de CotizaYa sin limitaciones.
        </p>

        {/* TARJETA DEL PLAN ÚNICO */}
        <div className="bg-white border border-gray-200 text-gray-800 max-w-xl mx-auto p-10 rounded-3xl shadow-md">
          <h3 className="text-2xl font-bold text-center text-emerald-600 mb-2">Plan Profesional</h3>
          <p className="text-center text-sm text-gray-500 mb-6">Ideal para freelancers y equipos pequeños</p>

          <div className="text-center mb-6">
            <span className="text-5xl font-extrabold text-gray-900">$7.99</span>
            <span className="text-gray-500 text-sm ml-1">/mes</span>
          </div>

          <ul className="text-sm text-gray-700 space-y-3">
            <li>✔ Crear y enviar cotizaciones ilimitadas</li>
            <li>✔ Descarga en PDF profesional</li>
            <li>✔ Envío directo por WhatsApp o correo</li>
            <li>✔ Historial completo de cotizaciones</li>
            <li>✔ Acceso desde cualquier dispositivo</li>
            <li>✔ Soporte por correo y chat</li>
          </ul>

          <div className="mt-8 text-center">
            <Link
              to="/login"
              className="bg-emerald-500 hover:bg-emerald-600 text-white font-semibold px-6 py-3 rounded-full transition"
            >
              Comenzar ahora
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Precio;