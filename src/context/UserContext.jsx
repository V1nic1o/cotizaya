// src/context/UserContext.jsx
import { createContext, useContext, useEffect, useState } from 'react';
import axios from 'axios';

const UserContext = createContext();

export const useUser = () => useContext(UserContext);

export const UserProvider = ({ children }) => {
  const [usuario, setUsuario] = useState(null);
  const [plan, setPlan] = useState(null);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem('token');

  const obtenerDatosUsuario = async () => {
    if (!token) {
      setLoading(false);
      return;
    }

    try {
      const [usuarioRes, planRes] = await Promise.all([
        axios.get(`${import.meta.env.VITE_API_URL}/usuario`, {
          headers: { Authorization: `Bearer ${token}` },
        }),
        axios.get(`${import.meta.env.VITE_API_URL}/usuario/plan`, {
          headers: { Authorization: `Bearer ${token}` },
        })
      ]);

      setUsuario(usuarioRes.data);
      setPlan(planRes.data);
    } catch (error) {
      console.error('❌ Error al cargar datos del usuario:', error);
      setUsuario(null);
      setPlan(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    obtenerDatosUsuario();
  }, []);

  return (
    <UserContext.Provider value={{ usuario, plan, loading, isPlanActivo: plan?.planActivo }}>
      {children}
    </UserContext.Provider>
  );
};
