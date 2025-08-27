import React from 'react';
import { FaFileInvoice, FaMoneyBill, FaChartLine, FaUser } from 'react-icons/fa';

const DetalleFinancieroCotizacion = ({ resumen }) => {
  if (!resumen) return null;

  const { id, cliente, total, gastos, utilidad } = resumen;

  return (
    <div className="mt-6 bg-white rounded-2xl shadow-lg p-6 w-full max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
        Detalle Financiero de Cotización #{id}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-gray-700">
        <div className="flex items-center gap-3 border p-4 rounded-xl shadow-sm">
          <FaUser className="text-indigo-600 text-xl" />
          <div>
            <p className="text-sm">Cliente</p>
            <p className="font-bold">{cliente?.nombre}</p>
          </div>
        </div>

        <div className="flex items-center gap-3 border p-4 rounded-xl shadow-sm">
          <FaFileInvoice className="text-blue-600 text-xl" />
          <div>
            <p className="text-sm">Total</p>
            <p className="font-bold text-blue-600">Q{Number(total).toFixed(2)}</p>
          </div>
        </div>

        <div className="flex items-center gap-3 border p-4 rounded-xl shadow-sm">
          <FaMoneyBill className="text-yellow-500 text-xl" />
          <div>
            <p className="text-sm">Gastos</p>
            <p className="font-bold text-yellow-600">Q{Number(gastos).toFixed(2)}</p>
          </div>
        </div>

        <div className="flex items-center gap-3 border p-4 rounded-xl shadow-sm">
          <FaChartLine className="text-green-600 text-xl" />
          <div>
            <p className="text-sm">Utilidad</p>
            <p className="font-bold text-green-600">Q{Number(utilidad).toFixed(2)}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetalleFinancieroCotizacion;