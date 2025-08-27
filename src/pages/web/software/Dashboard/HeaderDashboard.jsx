// Dashboard/HeaderDashboard.jsx
import React from 'react';
import { FaChartPie } from 'react-icons/fa';

const HeaderDashboard = () => (
  <div className="mb-8">
    <h1 className="text-4xl font-extrabold text-gray-800 flex items-center gap-3">
      <FaChartPie className="text-blue-500" />
      Bienvenido a tu Panel
    </h1>
    <p className="text-gray-500 mt-2">
      Visualiza tus métricas y gestiona tu negocio en tiempo real.
    </p>
  </div>
);

export default HeaderDashboard;