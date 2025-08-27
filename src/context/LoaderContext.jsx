// src/context/LoaderContext.jsx
import React, { createContext, useContext, useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Loader from '../components/ui/Loader';

const LoaderContext = createContext();

export const LoaderProvider = ({ children }) => {
  const [loading, setLoading] = useState(false);
  const location = useLocation();

  const showLoader = () => setLoading(true);
  const hideLoader = () => setLoading(false);

  // Detecta cambios de ruta y oculta automáticamente el loader
  useEffect(() => {
    if (loading) {
      const timer = setTimeout(() => {
        hideLoader();
      }, 1000); // Oculta el loader después de 1 segundo
      return () => clearTimeout(timer);
    }
  }, [location.pathname]);

  return (
    <LoaderContext.Provider value={{ showLoader, hideLoader }}>
      {loading && <Loader />}
      {children}
    </LoaderContext.Provider>
  );
};

export const useLoader = () => {
  const context = useContext(LoaderContext);
  if (!context) {
    throw new Error('useLoader debe usarse dentro de LoaderProvider');
  }
  return context;
};