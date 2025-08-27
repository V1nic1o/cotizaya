// Dashboard/GraficaPie.jsx
import React from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { COLORS } from './utils';

const GraficaPie = ({ data }) => (
  <div className="bg-white p-6 rounded-xl shadow border">
    <h2 className="text-xl font-semibold text-gray-800 mb-4">Distribución por Estado</h2>
    {data.length > 0 ? (
      <ResponsiveContainer width="100%" height={250}>
        <PieChart>
          <Pie data={data} cx="50%" cy="50%" outerRadius={80} label dataKey="value">
            {data.map((_, i) => (
              <Cell key={i} fill={COLORS[i % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    ) : (
      <p className="text-sm text-gray-500">Cargando estadísticas...</p>
    )}
  </div>
);

export default GraficaPie;