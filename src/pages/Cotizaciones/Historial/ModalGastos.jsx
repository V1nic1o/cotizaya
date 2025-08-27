import React, { useState, useEffect } from 'react';
import { FiDollarSign, FiXCircle } from 'react-icons/fi';

const ModalGastos = ({ cotizacionId, total, onGuardar, onClose }) => {
  const [gastos, setGastos] = useState('');
  const [utilidad, setUtilidad] = useState(null);
  const [guardando, setGuardando] = useState(false);

  useEffect(() => {
    const gastosNum = parseFloat(gastos);
    if (!isNaN(gastosNum) && gastosNum >= 0) {
      setUtilidad(total - gastosNum);
    } else {
      setUtilidad(null);
    }
  }, [gastos, total]);

  const manejarGuardar = async () => {
    const gastosNumber = Number(gastos);

    if (!gastos || isNaN(gastosNumber) || gastosNumber < 0) {
      alert('Por favor ingresa un valor válido de gastos');
      return;
    }

    try {
      setGuardando(true);
      await onGuardar(gastosNumber, total - gastosNumber);
    } catch (error) {
      console.error('❌ Error al guardar:', error);
      alert('Ocurrió un error al guardar los datos.');
    } finally {
      setGuardando(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black bg-opacity-60 flex items-center justify-center px-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6 relative animate-fade-in-down">
        {/* Encabezado */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
            <FiDollarSign className="text-blue-600" />
            Registrar gastos
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-red-500 transition text-xl"
            disabled={guardando}
            title="Cerrar"
          >
            <FiXCircle />
          </button>
        </div>

        {/* Total cotización */}
        <div className="bg-blue-50 text-blue-800 text-sm rounded-md px-4 py-2 mb-4 border border-blue-100">
          Total de la cotización: <span className="font-semibold">Q{total.toFixed(2)}</span>
        </div>

        {/* Campo de gastos */}
        <label className="block text-sm font-medium text-gray-600 mb-1">
          Gastos estimados:
        </label>
        <input
          type="number"
          value={gastos}
          onChange={(e) => setGastos(e.target.value)}
          className="w-full border border-gray-300 px-4 py-2 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
          placeholder="Ejemplo: 1250.00"
          disabled={guardando}
        />

        {/* Utilidad */}
        {utilidad !== null && (
          <div className="mt-3 text-sm text-green-600 bg-green-50 border border-green-100 rounded-md px-3 py-2 font-medium">
            Utilidad estimada: Q{utilidad.toFixed(2)}
          </div>
        )}

        {/* Botones */}
        <div className="flex justify-between mt-6 gap-3">
          <button
            onClick={onClose}
            className="w-1/2 px-4 py-2 rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-100 transition"
            disabled={guardando}
          >
            Cancelar
          </button>
          <button
            onClick={manejarGuardar}
            className={`w-1/2 px-4 py-2 rounded-lg text-white font-medium transition ${
              guardando
                ? 'bg-blue-400 cursor-not-allowed'
                : 'bg-blue-600 hover:bg-blue-700'
            }`}
            disabled={guardando}
          >
            {guardando ? 'Guardando...' : 'Guardar'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ModalGastos;