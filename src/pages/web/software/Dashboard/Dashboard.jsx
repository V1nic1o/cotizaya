import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { io } from 'socket.io-client';
import { useNavigate } from 'react-router-dom';

import HeaderDashboard from './HeaderDashboard';
import EstadisticasRapidas from './EstadisticasRapidas';
import GraficaPie from './GraficaPie';
import GraficaBar from './GraficaBar';
import GraficaArea from './GraficaArea';
import GraficaComparativaGastos from './GraficaComparativaGastos';

const Dashboard = () => {
  const [estadisticas, setEstadisticas] = useState(null);
  const [cotizaciones, setCotizaciones] = useState([]);
  const [datosGastosUtilidad, setDatosGastosUtilidad] = useState([]);
  const navigate = useNavigate();

  const manejarErrorPlan = (error) => {
    if (error.response?.status === 403) {
      navigate('/plan');
    } else {
      console.error('Error inesperado:', error);
    }
  };

  const obtenerEstadisticas = async () => {
    try {
      const token = localStorage.getItem('token');
      const url = `${import.meta.env.VITE_API_URL}/cotizaciones/estadisticas/resumen`;

      const { data } = await axios.get(url, {
        headers: { Authorization: `Bearer ${token}` }
      });

      setEstadisticas(data);
    } catch (error) {
      manejarErrorPlan(error);
    }
  };

  const obtenerCotizaciones = async () => {
    try {
      const token = localStorage.getItem('token');
      const url = `${import.meta.env.VITE_API_URL}/cotizaciones`;

      const { data } = await axios.get(url, {
        headers: { Authorization: `Bearer ${token}` }
      });

      setCotizaciones(data);
    } catch (error) {
      manejarErrorPlan(error);
    }
  };

  const obtenerDatosGastosUtilidad = async () => {
    try {
      const token = localStorage.getItem('token');
      const url = `${import.meta.env.VITE_API_URL}/cotizaciones/estadisticas/gastos-utilidad`;

      const { data } = await axios.get(url, {
        headers: { Authorization: `Bearer ${token}` }
      });

      setDatosGastosUtilidad(data);
    } catch (error) {
      manejarErrorPlan(error);
    }
  };

  useEffect(() => {
    obtenerEstadisticas();
    obtenerCotizaciones();
    obtenerDatosGastosUtilidad();

    const socket = io(import.meta.env.VITE_API_URL, {
      auth: { token: localStorage.getItem('token') }
    });

    const actualizarDatos = () => {
      obtenerEstadisticas();
      obtenerCotizaciones();
      obtenerDatosGastosUtilidad();
    };

    socket.on('cotizacion_creada', actualizarDatos);
    socket.on('cotizacion_editada', actualizarDatos);
    socket.on('cotizacion_estado_actualizado', actualizarDatos);

    return () => socket.disconnect();
  }, []);

  const pieData = estadisticas
    ? Object.entries(estadisticas.estados).map(([estado, valor]) => ({
        name: estado.charAt(0).toUpperCase() + estado.slice(1),
        value: valor
      }))
    : [];

  const barData = estadisticas
    ? [
        { name: 'Total', total: estadisticas.total },
        ...Object.entries(estadisticas.estados).map(([estado, valor]) => ({
          name: estado.charAt(0).toUpperCase() + estado.slice(1),
          total: valor
        }))
      ]
    : [];

  return (
    <div className="min-h-screen bg-gradient-to-tr from-gray-100 to-white p-6">
      <div className="max-w-7xl mx-auto">
        <HeaderDashboard />
        <EstadisticasRapidas estadisticas={estadisticas} cotizaciones={cotizaciones} />

        {/* ✅ Nueva gráfica comparativa debajo de las cartas */}
        <div className="mt-10">
          <GraficaComparativaGastos cotizaciones={datosGastosUtilidad} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-10">
          <GraficaPie data={pieData} />
          <GraficaBar data={barData} />
          <GraficaArea data={barData} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;