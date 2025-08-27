// src/pages/web/PagoExitoso/PagoExitoso.jsx
import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

const PagoExitoso = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white text-center px-6">
      <h1 className="text-3xl font-bold text-emerald-600 mb-4">¡Pago exitoso! 🎉</h1>
      <p className="text-gray-700 mb-6">
        Gracias por suscribirte al <strong>Plan Profesional CotizaYa</strong>. Ahora tienes acceso completo a todas las funcionalidades.
      </p>
      <Link
        to="/dashboard"
        className="bg-emerald-500 hover:bg-emerald-600 text-white font-semibold px-6 py-3 rounded-full transition"
      >
        Ir al panel principal
      </Link>
    </div>
  );
};

export default PagoExitoso;