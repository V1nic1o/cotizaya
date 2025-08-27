import React, { useState } from 'react';
import { useLoader } from '../../../context/LoaderContext';
import { useNavigate } from 'react-router-dom';

const CrearCotizacion = () => {
  const { showLoader, hideLoader } = useLoader();
  const navigate = useNavigate();

  const [cliente, setCliente] = useState({
    nombre: '',
    nit: '',
    telefono: '',
    correo: '',
    direccion: '',
  });

  const [observaciones, setObservaciones] = useState('');

  const [productos, setProductos] = useState([
    { tipo: 'bien', descripcion: '', cantidad: 1, precioUnitario: 0 },
  ]);

  const handleClienteChange = (e) => {
    setCliente({ ...cliente, [e.target.name]: e.target.value });
  };

  const handleProductoChange = (index, field, value) => {
    const nuevos = [...productos];
    nuevos[index][field] = field === 'cantidad' || field === 'precioUnitario' ? Number(value) : value;
    setProductos(nuevos);
  };

  const agregarProducto = () => {
    setProductos([...productos, { tipo: 'bien', descripcion: '', cantidad: 1, precioUnitario: 0 }]);
  };

  const eliminarProducto = (index) => {
    const nuevos = productos.filter((_, i) => i !== index);
    setProductos(nuevos);
  };

  const calcularTotal = () =>
    productos.reduce((total, p) => total + p.cantidad * p.precioUnitario, 0);

  const handleSubmit = async () => {
    try {
      showLoader();

      const res = await fetch(`${import.meta.env.VITE_API_URL}/cotizaciones`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
        body: JSON.stringify({
          cliente,
          observaciones,
          productos: productos.map((p) => ({
            ...p,
            total: p.cantidad * p.precioUnitario,
          })),
          total: calcularTotal(),
        }),
      });

      const data = await res.json();

      if (res.ok) {
        const cotizacionId = data.cotizacionId;
        const nombreCliente = cliente.nombre || `cliente-${cotizacionId}`;
        const nombreArchivo = `cotizacion-${nombreCliente.replace(/\s+/g, '_')}.pdf`;

        const pdfRes = await fetch(`${import.meta.env.VITE_API_URL}/cotizaciones/${cotizacionId}/pdf`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        });

        if (pdfRes.ok) {
          const blob = await pdfRes.blob();
          const url = window.URL.createObjectURL(blob);
          const link = document.createElement('a');
          link.href = url;
          link.setAttribute('download', nombreArchivo);
          document.body.appendChild(link);
          link.click();
          link.remove();
          window.URL.revokeObjectURL(url);
        }

        alert('✅ Cotización creada y PDF descargado');
        navigate('/cotizaciones/historial');
      } else {
        alert(data.error || '❌ Error al crear cotización');
      }
    } catch (error) {
      console.error('❌ Error:', error);
      alert('❌ Error inesperado');
    } finally {
      hideLoader();
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-6">Crear Cotización</h2>

      {/* 🧾 DATOS DEL CLIENTE */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-2">Datos del cliente</h3>
        <p className="text-sm text-gray-500 mb-4">
          Ingresa los datos del cliente para asociarlos a esta cotización.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nombre del cliente</label>
            <input
              type="text"
              name="nombre"
              placeholder="Ej: Carlos López"
              value={cliente.nombre}
              onChange={handleClienteChange}
              className="border p-2 rounded w-full"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">NIT</label>
            <input
              type="text"
              name="nit"
              placeholder="Ej: 1234567-8"
              value={cliente.nit}
              onChange={handleClienteChange}
              className="border p-2 rounded w-full"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Teléfono</label>
            <input
              type="text"
              name="telefono"
              placeholder="Ej: 5555-1234"
              value={cliente.telefono}
              onChange={handleClienteChange}
              className="border p-2 rounded w-full"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Correo electrónico</label>
            <input
              type="email"
              name="correo"
              placeholder="Ej: cliente@email.com"
              value={cliente.correo}
              onChange={handleClienteChange}
              className="border p-2 rounded w-full"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Dirección</label>
            <input
              type="text"
              name="direccion"
              placeholder="Ej: 3a Avenida 12-45 Zona 1, Ciudad"
              value={cliente.direccion}
              onChange={handleClienteChange}
              className="border p-2 rounded w-full"
            />
          </div>
        </div>
      </div>

      {/* 📌 OBSERVACIONES */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-2">Observaciones</h3>
        <textarea
          value={observaciones}
          onChange={(e) => setObservaciones(e.target.value)}
          placeholder="Notas u observaciones relevantes sobre la cotización"
          className="border p-2 rounded w-full"
          rows={3}
        />
      </div>

      {/* PRODUCTOS */}
      <h3 className="text-lg font-semibold mb-4">Productos / Servicios</h3>
      {productos.map((p, index) => (
        <div key={index} className="grid grid-cols-6 gap-2 mb-4">
          <select
            value={p.tipo}
            onChange={(e) => handleProductoChange(index, 'tipo', e.target.value)}
            className="col-span-1 border p-2 rounded"
          >
            <option value="bien">Bien</option>
            <option value="servicio">Servicio</option>
          </select>
          <input
            type="text"
            placeholder="Descripción"
            value={p.descripcion}
            onChange={(e) => handleProductoChange(index, 'descripcion', e.target.value)}
            className="col-span-2 border p-2 rounded"
          />
          <input
            type="number"
            placeholder="Cantidad"
            value={p.cantidad}
            min={1}
            onChange={(e) => handleProductoChange(index, 'cantidad', e.target.value)}
            className="col-span-1 border p-2 rounded"
          />
          <input
            type="number"
            placeholder="Precio Unitario"
            value={p.precioUnitario}
            min={0}
            step="0.01"
            onChange={(e) => handleProductoChange(index, 'precioUnitario', e.target.value)}
            className="col-span-1 border p-2 rounded"
          />
          <button
            onClick={() => eliminarProducto(index)}
            className="bg-red-500 text-white px-2 rounded"
          >
            ✕
          </button>
        </div>
      ))}
      <button onClick={agregarProducto} className="bg-blue-500 text-white px-4 py-2 rounded mb-6">
        Agregar
      </button>

      <div className="text-right font-semibold text-xl mb-6">
        Total: Q{calcularTotal().toFixed(2)}
      </div>

      <button
        onClick={handleSubmit}
        className="bg-green-600 text-white px-6 py-3 rounded hover:bg-green-700 transition"
      >
        Guardar Cotización
      </button>
    </div>
  );
};

export default CrearCotizacion;