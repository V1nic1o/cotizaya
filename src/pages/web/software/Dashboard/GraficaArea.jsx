import React from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';
import { FiArrowRight } from 'react-icons/fi';

const GraficaArea = ({ data }) => (
  <div className="bg-white p-6 rounded-xl shadow border col-span-1 lg:col-span-2">
    <h2 className="text-xl font-semibold text-gray-800 mb-2">Tendencia General</h2>

    {/* Indicador de scroll solo visible en móviles */}
    <div className="text-xs text-blue-500 mb-2 sm:hidden flex items-center gap-1 font-medium">
      <span>Desliza para ver</span>
      <FiArrowRight className="w-4 h-4" />
    </div>

    {data.length > 0 ? (
      <div className="w-full overflow-x-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
        <div className="min-w-[500px] h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <defs>
                <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#60a5fa" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#60a5fa" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="name" />
              <YAxis allowDecimals={false} />
              <CartesianGrid strokeDasharray="3 3" />
              <Tooltip />
              <Area
                type="monotone"
                dataKey="total"
                stroke="#60a5fa"
                fillOpacity={1}
                fill="url(#colorTotal)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    ) : (
      <p className="text-sm text-gray-500">Cargando estadísticas...</p>
    )}
  </div>
);

export default GraficaArea;