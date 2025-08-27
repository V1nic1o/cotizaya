import React, { useState } from 'react';
import { COLORS } from './utils';
import ModalCotizaciones from './ModalCotizaciones';
import { FaFileAlt, FaClock, FaCheckCircle, FaTimesCircle } from 'react-icons/fa';

const EstadisticasRapidas = ({ estadisticas, cotizaciones }) => {
  const [modalAbierto, setModalAbierto] = useState(false);
  const [filtro, setFiltro] = useState(null);

  const abrirModal = (estado) => {
    setFiltro(estado); // 'total', 'pendiente', 'entregada', 'rechazada'
    setModalAbierto(true);
  };

  const cerrarModal = () => {
    setModalAbierto(false);
    setFiltro(null);
  };

  const total = cotizaciones || [];

  return (
    <>
      <div className="mb-4 text-sm text-gray-600 text-center sm:text-left">
        Presiona sobre cualquier tarjeta para ver el detalle de las cotizaciones.
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {/* TOTAL */}
        <div
          onClick={() => abrirModal('total')}
          className="cursor-pointer bg-white rounded-lg shadow p-5 border hover:shadow-lg transition flex flex-col items-center justify-center h-40 text-center"
        >
          <FaFileAlt className="text-4xl text-gray-500 mb-2" />
          <p className="text-sm text-gray-500">Total Cotizaciones</p>
          <p className="text-3xl font-bold text-gray-800">{estadisticas?.total || 0}</p>
        </div>

        {/* PENDIENTE */}
        <div
          onClick={() => abrirModal('pendiente')}
          className="cursor-pointer bg-white rounded-lg shadow p-5 border hover:shadow-lg transition flex flex-col items-center justify-center h-40 text-center"
        >
          <FaClock className="text-4xl mb-2" style={{ color: COLORS[0] }} />
          <p className="text-sm text-gray-500 capitalize">Pendiente</p>
          <p className="text-3xl font-bold" style={{ color: COLORS[0] }}>
            {estadisticas?.estados?.pendiente || 0}
          </p>
        </div>

        {/* ENTREGADA */}
        <div
          onClick={() => abrirModal('entregada')}
          className="cursor-pointer bg-white rounded-lg shadow p-5 border hover:shadow-lg transition flex flex-col items-center justify-center h-40 text-center"
        >
          <FaCheckCircle className="text-4xl mb-2" style={{ color: COLORS[1] }} />
          <p className="text-sm text-gray-500 capitalize">Entregada</p>
          <p className="text-3xl font-bold" style={{ color: COLORS[1] }}>
            {estadisticas?.estados?.entregada || 0}
          </p>
        </div>

        {/* RECHAZADA */}
        <div
          onClick={() => abrirModal('rechazada')}
          className="cursor-pointer bg-white rounded-lg shadow p-5 border hover:shadow-lg transition flex flex-col items-center justify-center h-40 text-center"
        >
          <FaTimesCircle className="text-4xl mb-2" style={{ color: COLORS[2] }} />
          <p className="text-sm text-gray-500 capitalize">Rechazada</p>
          <p className="text-3xl font-bold" style={{ color: COLORS[2] }}>
            {estadisticas?.estados?.rechazada || 0}
          </p>
        </div>
      </div>

      <ModalCotizaciones
        isOpen={modalAbierto}
        onClose={cerrarModal}
        filtro={filtro}
        cotizaciones={total}
      />
    </>
  );
};

export default EstadisticasRapidas;