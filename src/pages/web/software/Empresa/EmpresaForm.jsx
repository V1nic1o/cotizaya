// src/pages/web/software/Empresa/EmpresaForm.jsx
import React from 'react';
import { createPortal } from 'react-dom';
import { useLoader } from '../../../../context/LoaderContext';

const EmpresaModal = ({
  isOpen,
  onClose,
  formulario,
  vistaLogo,
  handleChange,
  handleImagen,
  handleGuardar,
  empresaId,
}) => {
  const { isLoading } = useLoader();

  if (!isOpen) return null;

  return createPortal(
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-lg w-full max-w-xl max-h-[90vh] overflow-y-auto p-6 relative">
        {/* Botón cerrar */}
        <button
          onClick={onClose}
          className="absolute top-3 right-4 text-gray-400 hover:text-gray-600 text-xl font-bold"
        >
          ×
        </button>

        <h2 className="text-xl font-semibold mb-4 text-gray-800">Información de la empresa</h2>

        <div className="space-y-5">
          {/* Logo */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">Logo de la empresa</label>
            {vistaLogo && (
              <img
                src={vistaLogo}
                alt="Logo"
                className="h-24 w-auto mb-2 rounded border"
              />
            )}
            <input
              type="file"
              accept="image/*"
              onChange={handleImagen}
              className="w-full border px-4 py-2 rounded"
            />
          </div>

          {/* Nombre */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">Nombre</label>
            <input
              type="text"
              name="nombre"
              value={formulario.nombre}
              onChange={handleChange}
              className="w-full border px-4 py-2 rounded"
            />
          </div>

          {/* Correo */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">Correo</label>
            <input
              type="email"
              name="correo"
              value={formulario.correo}
              onChange={handleChange}
              className="w-full border px-4 py-2 rounded"
            />
          </div>

          {/* Teléfono */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">Teléfono</label>
            <input
              type="text"
              name="telefono"
              value={formulario.telefono}
              onChange={handleChange}
              className="w-full border px-4 py-2 rounded"
            />
          </div>

          {/* Dirección */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">Dirección</label>
            <input
              type="text"
              name="direccion"
              value={formulario.direccion}
              onChange={handleChange}
              className="w-full border px-4 py-2 rounded"
            />
          </div>

          {/* NIT */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">NIT</label>
            <input
              type="text"
              name="nit"
              value={formulario.nit}
              onChange={handleChange}
              className="w-full border px-4 py-2 rounded"
            />
          </div>

          {/* Botones de acción */}
          <div className="flex justify-end gap-3 pt-4">
            <button
              onClick={onClose}
              className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold px-4 py-2 rounded"
              disabled={isLoading}
            >
              Cancelar
            </button>
            <button
              onClick={handleGuardar}
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-4 py-2 rounded"
              disabled={isLoading}
            >
              {isLoading
                ? 'Guardando...'
                : empresaId
                ? 'Actualizar datos'
                : 'Guardar'}
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default EmpresaModal;