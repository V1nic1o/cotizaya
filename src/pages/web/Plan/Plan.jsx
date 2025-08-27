// src/pages/web/Plan/Plan.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';

const Plan = () => {
  const navigate = useNavigate();

  const handlePago = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        alert('No has iniciado sesión');
        navigate('/login');
        return;
      }

      const res = await fetch(`${import.meta.env.VITE_API_URL}/stripe/checkout`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ planId: 1 }), // 👈 Puedes modificar este ID según tu sistema
      });

      if (!res.ok) {
        const error = await res.text();
        throw new Error(error);
      }

      const data = await res.json();
      if (data.url) {
        window.location.href = data.url; // ✅ Redirige a Stripe
      } else {
        alert('Ocurrió un error al redirigir al pago.');
      }
    } catch (err) {
      console.error('Error al iniciar el proceso de pago:', err);
      alert('Error al iniciar el proceso de pago.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-10 bg-white">
      <div className="max-w-xl w-full bg-gray-50 rounded-2xl shadow-xl p-8 text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          Plan Profesional CotizaYa
        </h2>
        <p className="text-gray-600 mb-6">
          Por solo <span className="font-semibold text-emerald-600">$7.99 USD</span> obtendrás acceso completo a nuestra plataforma:
        </p>

        <ul className="text-left text-sm text-gray-700 mb-6 space-y-2 list-disc pl-6">
          <li>Genera cotizaciones profesionales con tu logo</li>
          <li>Historial completo de tus cotizaciones</li>
          <li>Seguimiento automatizado de clientes</li>
          <li>Exporta en PDF y comparte vía WhatsApp</li>
          <li>Acceso al panel desde cualquier dispositivo</li>
        </ul>

        <button
          onClick={handlePago}
          className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-semibold py-3 rounded-full transition"
        >
          Activar cuenta por $7.99
        </button>

        <p className="text-[11px] text-gray-400 mt-4">
          pago mensualemnte para obtener todos los beneficios
        </p>
      </div>
    </div>
  );
};

export default Plan;