// src/pages/Planes/DetallePlanProfesional/InformacionPago.jsx
import React, { useEffect, useState } from 'react';
import { FaCcVisa, FaCcMastercard, FaCreditCard } from 'react-icons/fa';
import axios from 'axios';

const InformacionPago = () => {
  const [info, setInfo] = useState(null);
  const [historial, setHistorial] = useState([]);
  const [mostrarHistorial, setMostrarHistorial] = useState(false);
  const [cargando, setCargando] = useState(true);
  const token = localStorage.getItem('token');

  const obtenerInformacionPago = async () => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/usuario/pago-info`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setInfo(res.data);
    } catch (error) {
      console.error('❌ Error al obtener info de pago:', error);
      setInfo(null);
    } finally {
      setCargando(false);
    }
  };

  const manejarAdminPago = async () => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/stripe/portal`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      window.location.href = res.data.url;
    } catch (error) {
      console.error('❌ Error al abrir portal de pago:', error);
      alert('Error al abrir el portal de pagos. Intenta más tarde.');
    }
  };

  const manejarHistorialPagos = async () => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/stripe/historial`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setHistorial(res.data);
      setMostrarHistorial(true);
    } catch (error) {
      console.error('❌ Error al obtener historial de pagos:', error);
      alert('No se pudo obtener el historial. Intenta más tarde.');
    }
  };

  useEffect(() => {
    obtenerInformacionPago();
  }, []);

  const iconoTarjeta = (marca) => {
    switch (marca?.toLowerCase()) {
      case 'visa':
        return <FaCcVisa className="text-blue-600" size={24} />;
      case 'mastercard':
        return <FaCcMastercard className="text-red-500" size={24} />;
      default:
        return <FaCreditCard className="text-gray-500" size={24} />;
    }
  };

  if (cargando) {
    return (
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm mt-10 p-6 text-gray-500 text-sm">
        Cargando información de pago...
      </div>
    );
  }

  const hayTarjeta = !!info?.ultimos4 && !!info?.marca;
  const fechaPago = info?.fechaRenovacion
    ? new Date(info.fechaRenovacion).toLocaleDateString('es-ES')
    : 'Próximamente';
  const ultimosDigitos = info?.ultimos4 ?? '****';

  if (!hayTarjeta) {
    return (
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm mt-10 p-6 text-yellow-600 text-sm">
        Aún no se ha registrado una forma de pago.
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm mt-10 p-6">
      <h3 className="text-xl font-semibold text-gray-900 mb-4">Información de pago</h3>

      <div className="mb-6">
        <p className="text-sm text-gray-500 mb-1">Próximo pago</p>
        <p className="text-gray-800 font-medium">{fechaPago}</p>

        <div className="flex items-center gap-2 mt-2">
          {iconoTarjeta(info.marca)}
          <span className="text-gray-700 text-sm">•••• •••• •••• {ultimosDigitos}</span>
        </div>
      </div>

      <div className="flex flex-col gap-3 text-sm mb-6">
        <button
          onClick={manejarAdminPago}
          className="text-left text-blue-600 hover:underline font-medium"
        >
          Administrar la forma de pago
        </button>
        <button
          onClick={manejarHistorialPagos}
          className="text-left text-blue-600 hover:underline font-medium"
        >
          Ver historial de pagos
        </button>
      </div>

      {mostrarHistorial && historial.length > 0 && (
        <div className="overflow-x-auto mt-4">
          <h4 className="text-md font-semibold text-gray-800 mb-2">Historial de pagos</h4>
          <table className="min-w-full text-sm text-left border border-gray-200 rounded-lg">
            <thead className="bg-gray-100 text-gray-700">
              <tr>
                <th className="px-4 py-2">Fecha</th>
                <th className="px-4 py-2">Monto</th>
                <th className="px-4 py-2">Estado</th>
                <th className="px-4 py-2">Método</th>
              </tr>
            </thead>
            <tbody>
              {historial.map((pago) => (
                <tr key={pago.id} className="border-t">
                  <td className="px-4 py-2">{pago.fecha}</td>
                  <td className="px-4 py-2">${pago.monto.toFixed(2)}</td>
                  <td className="px-4 py-2 capitalize">{pago.estado}</td>
                  <td className="px-4 py-2">
                    {pago.marca ? (
                      <span className="flex items-center gap-2">
                        {iconoTarjeta(pago.marca)}•••• {pago.ultimos4}
                      </span>
                    ) : (
                      'N/A'
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default InformacionPago;