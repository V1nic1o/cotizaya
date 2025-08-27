import React, { useEffect } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
  ResponsiveContainer
} from 'recharts';

import { FaFileInvoiceDollar, FaMoneyBillWave, FaChartLine } from 'react-icons/fa';

const GraficaComparativaGastos = ({ cotizaciones }) => {
  useEffect(() => {
    console.log('📦 Datos de gastos y utilidad recibidos:', cotizaciones);

    cotizaciones.forEach((c) => {
      console.log(
        `🧾 Cotización #${c.id} | Cliente: ${c.cliente?.nombre} | Total: ${c.total} | Gastos: ${c.gastos} | Utilidad: ${c.utilidad}`
      );
    });
  }, [cotizaciones]);

  const dataFiltrada = cotizaciones.map((c) => ({
    nombre: c.cliente?.nombre || `Cotización ${c.id}`,
    total: Number(c.total) || 0,
    gastos: Number(c.gastos) || 0,
    utilidad: Number(c.utilidad) || 0
  }));

  const totalGeneral = dataFiltrada.reduce((acc, c) => acc + c.total, 0);
  const gastosTotales = dataFiltrada.reduce((acc, c) => acc + c.gastos, 0);
  const utilidadTotal = dataFiltrada.reduce((acc, c) => acc + c.utilidad, 0);

  return (
    <div className="bg-white rounded-2xl shadow-md p-6 w-full">
      <h2 className="text-xl font-semibold text-gray-800 mb-6">
        Comparativa de gastos y utilidad por cotización entregada
      </h2>

      {dataFiltrada.length === 0 ? (
        <p className="text-sm text-gray-500">No hay cotizaciones entregadas con datos registrados.</p>
      ) : (
        <>
          <div className="w-full h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dataFiltrada} margin={{ top: 10, right: 30, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="nombre" />
                <YAxis />
                <Tooltip formatter={(value) => `Q${Number(value).toFixed(2)}`} />
                <Legend />
                <Bar dataKey="total" fill="#3b82f6" name="Total" />
                <Bar dataKey="gastos" fill="#facc15" name="Gastos" />
                <Bar dataKey="utilidad" fill="#22c55e" name="Utilidad" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Tarjeta resumen */}
          <div className="mt-6 p-4 bg-gray-50 border border-gray-200 rounded-xl flex flex-col md:flex-row gap-4 justify-between text-gray-700">
            <div className="flex-1 flex items-center gap-2">
              <FaFileInvoiceDollar className="text-blue-600 text-xl" />
              <div>
                <p className="text-sm font-semibold">Total de cotizaciones</p>
                <p className="text-xl text-blue-600 font-bold">Q{totalGeneral.toFixed(2)}</p>
              </div>
            </div>
            <div className="flex-1 flex items-center gap-2">
              <FaMoneyBillWave className="text-yellow-500 text-xl" />
              <div>
                <p className="text-sm font-semibold">Gastos totales</p>
                <p className="text-xl text-yellow-600 font-bold">Q{gastosTotales.toFixed(2)}</p>
              </div>
            </div>
            <div className="flex-1 flex items-center gap-2">
              <FaChartLine className="text-green-500 text-xl" />
              <div>
                <p className="text-sm font-semibold">Utilidad total acumulada</p>
                <p className="text-xl text-green-600 font-bold">Q{utilidadTotal.toFixed(2)}</p>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default GraficaComparativaGastos;