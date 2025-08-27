import React, { useState } from 'react';
import {
  FiEdit,
  FiTrash2,
  FiDownload,
  FiUser,
  FiMail,
  FiPhone,
  FiMapPin,
  FiClock,
  FiCheckCircle,
  FiXCircle,
} from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import { FaWhatsapp } from 'react-icons/fa';
import { BsReceipt } from 'react-icons/bs';
import { obtenerTokenPublico } from './cotizacionService';

const CotizacionCard = ({ c, onEliminar, onDescargar, onEstadoChange }) => {
  const navigate = useNavigate();
  const [estadoSeleccionado, setEstadoSeleccionado] = useState(c.estado);

  const enviarWhatsApp = async () => {
    const numero = c.cliente.telefono?.replace(/\D/g, '');
    if (!numero) return alert('El número del cliente no está disponible.');

    try {
      const token = await obtenerTokenPublico(c.id);
      if (!token) return alert('No se pudo obtener el token público.');

      const baseUrl = import.meta.env.VITE_API_URL;
      const url = `${baseUrl}/cotizaciones/visualizar/${token}`;
      const mensaje = `Hola ${c.cliente.nombre}, te comparto el enlace de tu cotización:\n\n${url}`;
      const link = `https://wa.me/502${numero}?text=${encodeURIComponent(mensaje)}`;

      console.log('✅ Enlace generado:', link);
      window.open(link, '_blank');
    } catch (error) {
      console.error('❌ Error al generar el enlace de WhatsApp:', error);
      alert('Error al generar el enlace de WhatsApp.');
    }
  };

  const manejarCambioEstado = (nuevoEstado) => {
    setEstadoSeleccionado(nuevoEstado);

    // 🧠 Mejora: calcular total con fallback si no existe 'total' en detalles
    const total = c.detalles?.reduce((acc, d) => {
      const subtotal = d.total ?? (d.cantidad * d.precioUnitario);
      return acc + subtotal;
    }, 0) || 0;

    onEstadoChange(c.id, nuevoEstado, total);
  };

  return (
    <div className="border shadow-sm hover:shadow-md transition rounded-xl p-5 bg-white">
      <h3 className="text-lg font-semibold text-blue-700 flex items-center gap-2">
        <FiUser /> Cliente: {c.cliente.nombre}
      </h3>
      <p className="text-sm text-gray-600 flex items-center gap-2">
        <BsReceipt /> NIT: {c.cliente.nit}
      </p>
      <p className="text-sm text-gray-600 flex items-center gap-2">
        <FiMail /> Correo: {c.cliente.correo}
      </p>
      <p className="text-sm text-gray-600 flex items-center gap-2">
        <FiPhone /> Teléfono: {c.cliente.telefono}
      </p>
      <p className="text-sm text-gray-600 flex items-center gap-2">
        <FiMapPin /> Dirección: {c.cliente.direccion}
      </p>

      <div className="mt-4">
        <label className="text-sm text-gray-500 block mb-1 font-medium">Estado:</label>
        <div className="relative">
          <select
            value={estadoSeleccionado}
            onChange={(e) => manejarCambioEstado(e.target.value)}
            className="w-full border px-3 py-1.5 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 appearance-none pr-10"
          >
            <option value="pendiente">Pendiente</option>
            <option value="entregada">Entregada</option>
            <option value="rechazada">Rechazada</option>
          </select>
          <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none">
            {estadoSeleccionado === 'entregada' ? (
              <FiCheckCircle className="text-green-500" />
            ) : estadoSeleccionado === 'rechazada' ? (
              <FiXCircle className="text-red-500" />
            ) : (
              <FiClock className="text-yellow-500" />
            )}
          </div>
        </div>
      </div>

      <div className="flex justify-between items-center pt-4">
        <div className="flex gap-4 text-lg">
          <button
            onClick={() => navigate(`/cotizaciones/editar/${c.id}`)}
            className="text-blue-600 hover:text-blue-800 transition"
            title="Editar cotización"
          >
            <FiEdit />
          </button>
          <button
            onClick={() => onEliminar(c.id)}
            className="text-red-500 hover:text-red-700 transition"
            title="Eliminar cotización"
          >
            <FiTrash2 />
          </button>
          <button
            onClick={() => onDescargar(c.id, c.cliente.nombre)}
            className="text-green-600 hover:text-green-800 transition"
            title="Descargar PDF"
          >
            <FiDownload />
          </button>
          <button
            onClick={enviarWhatsApp}
            className="text-green-500 hover:text-green-600 transition"
            title="Enviar por WhatsApp"
          >
            <FaWhatsapp />
          </button>
        </div>
        <span className="text-xs text-gray-400 whitespace-nowrap">
          {new Date(c.createdAt).toLocaleDateString()}
        </span>
      </div>
    </div>
  );
};

export default CotizacionCard;