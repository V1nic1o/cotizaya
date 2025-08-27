import React from 'react';

const ModalCotizaciones = ({ isOpen, onClose, filtro, cotizaciones }) => {
  if (!isOpen) return null;

  const filtrarCotizaciones = () => {
    let resultado = [];

    if (filtro === 'total') {
      resultado = cotizaciones;
    } else {
      resultado = cotizaciones.filter(c => c.estado === filtro);
    }

    // Ordenar cronológicamente por fecha de creación (más reciente primero)
    return resultado.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  };

  const cotizacionesFiltradas = filtrarCotizaciones();

  return (
    <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center px-4">
      <div className="bg-white w-full max-w-2xl sm:max-w-xl rounded-xl shadow-lg p-6 relative flex flex-col max-h-[90vh]">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4 capitalize text-center">
          {filtro === 'total' ? 'Todas las Cotizaciones' : `Cotizaciones ${filtro}`}
        </h2>

        <div className="space-y-4 overflow-y-auto flex-1 pr-1">
          {cotizacionesFiltradas.length > 0 ? (
            cotizacionesFiltradas.map((c, idx) => (
              <div
                key={c.id || idx}
                className="p-4 border rounded-lg shadow-sm hover:shadow transition bg-gray-50"
              >
                <p className="text-sm text-gray-600">
                  <strong>Cliente:</strong> {c.cliente?.nombre || ''}
                </p>
                <p className="text-sm text-gray-600">
                  <strong>NIT:</strong> {c.cliente?.nit || ''}
                </p>
                <p className="text-sm text-gray-600">
                  <strong>Teléfono:</strong> {c.cliente?.telefono || ''}
                </p>
                <p className="text-sm text-gray-600">
                  <strong>Correo:</strong> {c.cliente?.correo || ''}
                </p>
                <p className="text-sm text-gray-600">
                  <strong>Dirección:</strong> {c.cliente?.direccion || ''}
                </p>
                <p className="text-sm text-gray-600">
                  <strong>Estado:</strong>{' '}
                  <span
                    className={`font-semibold ${
                      c.estado === 'pendiente'
                        ? 'text-blue-500'
                        : c.estado === 'entregada'
                        ? 'text-green-500'
                        : 'text-red-500'
                    }`}
                  >
                    {c.estado}
                  </span>
                </p>
                <p className="text-sm text-gray-400 mt-1">
                  <strong>Creada:</strong>{' '}
                  {new Date(c.createdAt).toLocaleString('es-GT', {
                    dateStyle: 'short',
                    timeStyle: 'short'
                  })}
                </p>
              </div>
            ))
          ) : (
            <p className="text-sm text-gray-500">No hay cotizaciones en esta categoría.</p>
          )}
        </div>

        <div className="mt-6 flex justify-center">
          <button
            onClick={onClose}
            className="text-sm bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-full shadow"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
};

export default ModalCotizaciones;