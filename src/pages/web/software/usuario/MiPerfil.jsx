import React, { useState, useEffect } from 'react';
import { Pencil, X, Check } from 'lucide-react';
import { useLoader } from '../../../../context/LoaderContext';

const generarColorDesdeTexto = (texto) => {
  let hash = 0;
  for (let i = 0; i < texto.length; i++) {
    hash = texto.charCodeAt(i) + ((hash << 5) - hash);
  }
  const color = `hsl(${hash % 360}, 70%, 55%)`;
  return color;
};

const MiPerfil = () => {
  const [modoEdicion, setModoEdicion] = useState(false);
  const { showLoader, hideLoader } = useLoader();
  const [usuario, setUsuario] = useState(null);
  const [valoresEditados, setValoresEditados] = useState({ nombre: '', correo: '' });
  const token = localStorage.getItem('token');

  useEffect(() => {
    const obtenerDatosUsuario = async () => {
      try {
        showLoader();
        const res = await fetch(`${import.meta.env.VITE_API_URL}/usuario`, {
          method: 'GET',
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) throw new Error('Error al obtener usuario');
        const datos = await res.json();
        setUsuario(datos);
        setValoresEditados({ nombre: datos.nombre || '', correo: datos.correo || '' });
      } catch (err) {
        console.error('❌ Error al obtener usuario:', err);
      } finally {
        hideLoader();
      }
    };
    obtenerDatosUsuario();
  }, []);

  const handleChange = (e) =>
    setValoresEditados({ ...valoresEditados, [e.target.name]: e.target.value });

  const guardarCambios = async () => {
    try {
      showLoader();
      const res = await fetch(`${import.meta.env.VITE_API_URL}/usuario`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(valoresEditados),
      });
      if (!res.ok) throw new Error('Error al actualizar usuario');
      const data = await res.json();
      setUsuario(data.usuario);
      setModoEdicion(false);
    } catch (error) {
      console.error('❌ Error al actualizar usuario:', error);
    } finally {
      hideLoader();
    }
  };

  const cancelarEdicion = () => {
    setModoEdicion(false);
    setValoresEditados({
      nombre: usuario.nombre || '',
      correo: usuario.correo || '',
    });
  };

  if (!usuario) return null;

  const inicial = usuario.nombre?.charAt(0)?.toUpperCase() || '?';
  const bgColor = generarColorDesdeTexto(usuario.nombre || '');

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      {/* Cabecera superior */}
      <div className="flex justify-between items-center mb-6 flex-wrap gap-4">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Datos personales</h1>
        {!modoEdicion ? (
          <button
            onClick={() => setModoEdicion(true)}
            className="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-gray-50 transition"
          >
            <Pencil size={16} /> Editar
          </button>
        ) : (
          <div className="flex flex-col sm:flex-row sm:space-x-2 space-y-2 sm:space-y-0">
            <button
              onClick={cancelarEdicion}
              className="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg flex items-center justify-center gap-2 hover:bg-gray-50 transition"
            >
              <X size={16} /> Cancelar
            </button>
            <button
              onClick={guardarCambios}
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg flex items-center justify-center gap-2 transition"
            >
              <Check size={16} /> Guardar
            </button>
          </div>
        )}
      </div>

      {/* Tarjeta */}
      <div className="bg-white rounded-xl shadow-md border border-gray-200 px-6 py-10 overflow-hidden">
        {/* Avatar */}
        <div className="flex justify-center mb-8">
          <div
            className="w-28 h-28 md:w-32 md:h-32 rounded-full flex items-center justify-center text-white text-4xl font-bold shadow-lg border-4 border-white"
            style={{ backgroundColor: bgColor }}
          >
            {inicial}
          </div>
        </div>

        {/* Datos */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Correo */}
          <div>
            <p className="text-sm font-medium text-gray-500">Correo electrónico</p>
            {modoEdicion ? (
              <input
                type="email"
                name="correo"
                value={valoresEditados.correo || ''}
                onChange={handleChange}
                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-gray-900 shadow-sm focus:outline-none focus:ring focus:ring-purple-300"
              />
            ) : (
              <p className="text-base text-gray-900">{usuario.correo || 'Sin correo'}</p>
            )}
          </div>

          {/* Nombre */}
          <div>
            <p className="text-sm font-medium text-gray-500">Nombre</p>
            {modoEdicion ? (
              <input
                type="text"
                name="nombre"
                value={valoresEditados.nombre || ''}
                onChange={handleChange}
                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-gray-900 shadow-sm focus:outline-none focus:ring focus:ring-purple-300"
              />
            ) : (
              <p className="text-base text-gray-900">{usuario.nombre || 'Sin nombre'}</p>
            )}
          </div>

          {/* Contraseña */}
          <div>
            <p className="text-sm font-medium text-gray-500">Contraseña</p>
            <p className="mt-2 text-sm text-gray-900">••••••••</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MiPerfil;