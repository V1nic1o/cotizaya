// src/pages/Cotizaciones/Historial/HistorialCotizaciones.jsx

import React, { useEffect, useState } from 'react';
import { useLoader } from '../../../context/LoaderContext';
import {
  obtenerCotizaciones,
  eliminarCotizacion,
  cambiarEstado,
  cambiarEstadoConGastos,
  descargarPDF
} from './cotizacionService';
import CotizacionCard from './CotizacionCard';
import ModalGastos from './ModalGastos';
import { FiInfo } from 'react-icons/fi';
import { useLocation } from 'react-router-dom';

const HistorialCotizaciones = () => {
  const { showLoader, hideLoader, loading } = useLoader();
  const [cotizaciones, setCotizaciones] = useState([]);
  const [modalGastosVisible, setModalGastosVisible] = useState(false);
  const [cotizacionSeleccionada, setCotizacionSeleccionada] = useState(null);

  const location = useLocation();

  useEffect(() => {
    cargarCotizaciones();
  }, [location.pathname]); // 👈 esto asegura que se ejecute al cambiar de ruta

  const cargarCotizaciones = async () => {
    try {
      showLoader();
      const data = await obtenerCotizaciones();

      if (Array.isArray(data)) {
        setCotizaciones(data);
      } else {
        console.warn('⚠️ Respuesta inesperada al obtener cotizaciones:', data);
        setCotizaciones([]);
      }
    } catch (error) {
      console.error('Error al obtener cotizaciones:', error);
      setCotizaciones([]);
    } finally {
      hideLoader();
    }
  };

  const handleEliminar = async (id) => {
    if (!confirm('¿Estás seguro de eliminar esta cotización?')) return;
    try {
      showLoader();
      const res = await eliminarCotizacion(id);
      if (res.ok) {
        setCotizaciones(cotizaciones.filter(c => c.id !== id));
      }
    } catch (error) {
      console.error('Error al eliminar cotización:', error);
    } finally {
      hideLoader();
    }
  };

  const handleDescargar = async (id, nombreCliente) => {
    try {
      showLoader();
      const blob = await descargarPDF(id);
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `cotizacion-${nombreCliente.replace(/\s+/g, '_')}.pdf`;
      a.click();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Error al descargar PDF:', error);
    } finally {
      hideLoader();
    }
  };

  const handleEstadoChange = async (id, nuevoEstado, total) => {
    if (nuevoEstado === 'entregada') {
      setCotizacionSeleccionada({ id, total });
      setModalGastosVisible(true);
    } else {
      try {
        showLoader();
        const res = await cambiarEstado(id, nuevoEstado);
        if (res.ok) {
          setCotizaciones((prev) =>
            prev.map((c) => (c.id === id ? { ...c, estado: nuevoEstado } : c))
          );
        }
      } catch (error) {
        console.error('Error al cambiar estado:', error);
      } finally {
        hideLoader();
      }
    }
  };

  const handleGuardarGastos = (gastos, utilidad) => {
    return new Promise(async (resolve, reject) => {
      const { id } = cotizacionSeleccionada;

      try {
        showLoader();
        const res = await cambiarEstadoConGastos(id, 'entregada', gastos, utilidad);
        if (res.ok) {
          setCotizaciones((prev) =>
            prev.map((c) =>
              c.id === id ? { ...c, estado: 'entregada', gastos, utilidad } : c
            )
          );
          resolve();
        } else {
          reject(new Error('No se pudo cambiar el estado'));
        }
      } catch (error) {
        console.error('Error al guardar gastos y cambiar estado:', error);
        reject(error);
      } finally {
        setModalGastosVisible(false);
        setCotizacionSeleccionada(null);
        hideLoader();
      }
    });
  };

  if (loading) return null;

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">Historial de Cotizaciones</h2>

      <div className="flex items-start gap-3 bg-blue-50 border border-blue-200 p-4 rounded-lg mb-6">
        <FiInfo className="text-blue-500 text-xl mt-1" />
        <p className="text-sm md:text-base text-gray-700 leading-relaxed">
          Desde aquí puedes gestionar todas tus cotizaciones de forma eficiente: <span className="font-medium text-gray-800">editar, eliminar, cambiar su estado</span>, 
          <span className="font-medium text-gray-800"> descargar el PDF</span> o <span className="font-medium text-gray-800">compartirlo por WhatsApp</span> con tus clientes.
        </p>
      </div>

      {cotizaciones.length === 0 ? (
        <p className="text-gray-600">Aún no has creado ninguna cotización.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cotizaciones.map((c) => (
            <CotizacionCard
              key={c.id}
              c={c}
              onEliminar={handleEliminar}
              onDescargar={handleDescargar}
              onEstadoChange={(id, nuevoEstado, total) =>
                handleEstadoChange(id, nuevoEstado, total)
              }
            />
          ))}
        </div>
      )}

      {modalGastosVisible && cotizacionSeleccionada && (
        <ModalGastos
          cotizacionId={cotizacionSeleccionada.id}
          total={cotizacionSeleccionada.total}
          onGuardar={handleGuardarGastos}
          onClose={() => {
            setModalGastosVisible(false);
            setCotizacionSeleccionada(null);
          }}
        />
      )}
    </div>
  );
};

export default HistorialCotizaciones;