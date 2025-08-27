
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useLoader } from '../../../context/LoaderContext';

const EditarCotizacion = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showLoader, hideLoader } = useLoader();

  const [cliente, setCliente] = useState({
    nombre: '',
    nit: '',
    telefono: '',
    correo: '',
    direccion: '',
  });

  const [productos, setProductos] = useState([
    { tipo: 'bien', descripcion: '', cantidad: 1, precioUnitario: 0, total: 0 },
  ]);

  const [observaciones, setObservaciones] = useState('');

  const handleClienteChange = (e) => {
    setCliente({ ...cliente, [e.target.name]: e.target.value });
  };

  const handleProductoChange = (index, field, value) => {
    const nuevos = [...productos];
    nuevos[index][field] = field === 'cantidad' || field === 'precioUnitario' ? Number(value) : value;

    const cantidad = parseFloat(nuevos[index].cantidad) || 0;
    const precio = parseFloat(nuevos[index].precioUnitario) || 0;
    nuevos[index].total = parseFloat((cantidad * precio).toFixed(2));

    setProductos(nuevos);
  };

  const agregarProducto = () => {
    setProductos([
      ...productos,
      { tipo: 'bien', descripcion: '', cantidad: 1, precioUnitario: 0, total: 0 },
    ]);
  };

  const eliminarProducto = (index) => {
    const nuevos = productos.filter((_, i) => i !== index);
    setProductos(nuevos);
  };

  const calcularTotal = () =>
    productos.reduce((total, p) => total + (p.total || 0), 0);

  const obtenerCotizacion = async () => {
    try {
      showLoader();
      const res = await fetch(`${import.meta.env.VITE_API_URL}/cotizaciones`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });

      if (!res.ok) throw new Error('No se pudo obtener la cotización');

      const cotizaciones = await res.json();
      const data = cotizaciones.find((c) => c.id.toString() === id);

      if (!data) {
        alert('❌ Cotización no encontrada');
        return;
      }

      setCliente(data.cliente);
      const productosTransformados = Array.isArray(data.detalles)
        ? data.detalles.map((p) => ({
            tipo: p.tipo,
            descripcion: p.descripcion,
            cantidad: p.cantidad,
            precioUnitario: p.precioUnitario,
            total: p.total,
          }))
        : [];

      setProductos(productosTransformados);
      setObservaciones(data.observaciones || '');
    } catch (error) {
      console.error(error);
      alert('❌ Error al cargar cotización');
    } finally {
      hideLoader();
    }
  };

  useEffect(() => {
    obtenerCotizacion();
  }, []);

  const handleSubmit = async () => {
    try {
      showLoader();

      const res = await fetch(`${import.meta.env.VITE_API_URL}/cotizaciones/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
        body: JSON.stringify({
          cliente,
          productos,
          total: calcularTotal(),
          observaciones,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        alert('✅ Cotización actualizada correctamente');
        navigate('/dashboard/cotizaciones/historial');
      } else {
        alert(data.error || '❌ Error al actualizar cotización');
      }
    } catch (error) {
      console.error(error);
      alert('❌ Error inesperado');
    } finally {
      hideLoader();
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-6">Editar Cotización</h2>

      {/* 🧾 DATOS DEL CLIENTE */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-2">Datos del cliente</h3>
        <p className="text-sm text-gray-500 mb-4">
          Modifica los datos del cliente asociados a esta cotización.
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

      {/* 🗒️ OBSERVACIONES */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-1">Observaciones</label>
        <textarea
          value={observaciones}
          onChange={(e) => setObservaciones(e.target.value)}
          placeholder="Notas u observaciones adicionales..."
          className="border p-2 rounded w-full"
          rows={3}
        />
      </div>

      {/* 📦 PRODUCTOS */}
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
        ➕ Agregar Producto
      </button>

      <div className="text-right font-semibold text-xl mb-6">
        Total: Q{calcularTotal().toFixed(2)}
      </div>

      <button
        onClick={handleSubmit}
        className="bg-green-600 text-white px-6 py-3 rounded hover:bg-green-700 transition"
      >
        Guardar Cambios
      </button>
    </div>
  );
};

export default EditarCotizacion;