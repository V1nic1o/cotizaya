import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';

import PlanActivo from './PlanActivo';
import InformacionPago from './InformacionPago';

const DetallePlanProfesional = () => {
  const [plan, setPlan] = useState(null);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem('token');
  const navigate = useNavigate();

  const obtenerPlan = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/usuario/plan`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setPlan(res.data);
    } catch (err) {
      console.error('❌ Error al obtener el plan:', err);
      setPlan(null);
    } finally {
      setLoading(false);
    }
  };

  const desactivarPlan = async () => {
    try {
      await axios.post(
        `${import.meta.env.VITE_API_URL}/stripe/cancelar`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success('✅ Renovación automática cancelada correctamente');
      await obtenerPlan();
    } catch (err) {
      console.error('❌ Error al cancelar la renovación:', err);
      toast.error('Error al cancelar la renovación');
    }
  };

  const reactivarPlan = async () => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/stripe/portal`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      window.location.href = res.data.url;
    } catch (err) {
      console.error('❌ Error al redirigir al portal de pagos:', err);
      toast.error('Error al reactivar el plan');
    }
  };

  useEffect(() => {
    obtenerPlan();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-white py-10 px-4 md:px-10">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-6">Plan Profesional</h1>
        <p className="text-lg text-gray-600 mb-10">
          Consulta las características y estado actual de tu suscripción.
        </p>

        {loading ? (
          <div className="text-center text-gray-500 text-lg" aria-live="polite">
            Cargando información del plan...
          </div>
        ) : plan?.planActivo ? (
          <>
            <PlanActivo
              plan={plan}
              onDesactivar={desactivarPlan}
              onReactivar={reactivarPlan}
            />
            <InformacionPago plan={plan} />
          </>
        ) : (
          <div className="text-center mt-20">
            <p className="text-gray-600 text-lg mb-4">No tienes un plan profesional activo.</p>
            <button
              onClick={() => navigate('/plan')}
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-lg text-lg font-medium"
            >
              Ver planes disponibles
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default DetallePlanProfesional;