// src/pages/Cotizaciones/Historial/cotizacionService.js

// 🔧 Corrección para evitar https://localhost en desarrollo
let API_URL = import.meta.env.VITE_API_URL;
if (API_URL.startsWith('https://localhost')) {
  API_URL = API_URL.replace('https://', 'http://');
}

// ✅ Nueva función para obtener headers dinámicos
const getHeaders = () => {
  const token = localStorage.getItem('token');
  return {
    Authorization: `Bearer ${token}`,
    'Content-Type': 'application/json'
  };
};

// 📥 Obtener todas las cotizaciones
export const obtenerCotizaciones = async () => {
  const res = await fetch(`${API_URL}/cotizaciones`, {
    headers: getHeaders()
  });
  return await res.json();
};

// 🗑️ Eliminar cotización por ID
export const eliminarCotizacion = async (id) => {
  return await fetch(`${API_URL}/cotizaciones/${id}`, {
    method: 'DELETE',
    headers: getHeaders()
  });
};

// 🔄 Cambiar estado simple: pendiente, entregada, rechazada
export const cambiarEstado = async (id, estado) => {
  return await fetch(`${API_URL}/cotizaciones/${id}/estado`, {
    method: 'PUT',
    headers: getHeaders(),
    body: JSON.stringify({ estado })
  });
};

// ✅ Cambiar estado a entregada y guardar gastos + utilidad
export const cambiarEstadoConGastos = async (id, estado, gastos, utilidad) => {
  return await fetch(`${API_URL}/cotizaciones/${id}/estado`, {
    method: 'PUT',
    headers: getHeaders(),
    body: JSON.stringify({
      estado,
      gastos: Number(gastos),
      utilidad: Number(utilidad)
    })
  });
};

// 📄 Descargar PDF como blob
export const descargarPDF = async (id) => {
  const res = await fetch(`${API_URL}/cotizaciones/${id}/pdf`, {
    headers: getHeaders()
  });
  return res.blob();
};

// 🌐 Obtener token público para enlace compartido
export const obtenerTokenPublico = async (id) => {
  try {
    const res = await fetch(`${API_URL}/cotizaciones/${id}`, {
      headers: getHeaders()
    });

    if (!res.ok) {
      console.error(`❌ Error al obtener token: código ${res.status}`);
      return null;
    }

    const data = await res.json();
    if (!data.token) {
      console.warn('⚠️ La respuesta no contiene token:', data);
      return null;
    }

    return data.token;
  } catch (error) {
    console.error('❌ Error al obtener token público:', error);
    return null;
  }
};