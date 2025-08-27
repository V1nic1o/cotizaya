import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';
import { FiArrowRight } from 'react-icons/fi';

const GraficaBar = ({ data }) => (
  <div className="bg-white p-6 rounded-xl shadow border">
    <h2 className="text-xl font-semibold text-gray-800 mb-2">Totales</h2>

    {/* Indicador de scroll con ícono minimalista */}
    <div className="text-xs text-blue-500 mb-2 sm:hidden flex items-center gap-1 font-medium">
      <span>Desliza para ver</span>
      <FiArrowRight className="w-4 h-4" />
    </div>

    {data.length > 0 ? (
      <div className="w-full overflow-x-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
        <div className="min-w-[500px] h-[250px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="total" fill="#60a5fa" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    ) : (
      <p className="text-sm text-gray-500">Cargando estadísticas...</p>
    )}
  </div>
);

export default GraficaBar;