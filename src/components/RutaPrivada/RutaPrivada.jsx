import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import axios from 'axios';

const RutaPrivada = ({ children }) => {
  const token = localStorage.getItem('token');
  const [cargando, setCargando] = useState(true);
  const [permitido, setPermitido] = useState(false);

  useEffect(() => {
    const verificarPlan = async () => {
      if (!token) {
        setPermitido(false);
        setCargando(false);
        return;
      }

      try {
        const { data } = await axios.get(`${import.meta.env.VITE_API_URL}/usuario/plan`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        // ✅ Solo permitir si planActivo es true
        if (data.planActivo) {
          setPermitido(true);
        } else {
          setPermitido(false);
        }
      } catch (error) {
        console.error('❌ Error al verificar plan:', error);
        setPermitido(false);
      } finally {
        setCargando(false);
      }
    };

    verificarPlan();
  }, []);

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (cargando) {
    return <div className="text-center mt-20 text-gray-600">Verificando suscripción...</div>;
  }

  if (!permitido) {
    return <Navigate to="/plan" replace />;
  }

  return children;
};

export default RutaPrivada;