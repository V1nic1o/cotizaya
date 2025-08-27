import React from 'react';
import CaracteristicasPlan from './CaracteristicasPlan';

const PlanActivo = ({ plan, onDesactivar, onReactivar }) => {
  const nombrePlan = plan.plan?.nombre ?? 'Plan Profesional';
  const precio = plan.plan?.precio
    ? `USD $${(plan.plan.precio / 100).toFixed(2)} / mes`
    : 'USD $7.99 / mes';

  const fechaInicio = plan.fechaActivacion
    ? new Date(plan.fechaActivacion).toLocaleDateString('es-ES')
    : null;
  const fechaFin = plan.fechaRenovacion
    ? new Date(plan.fechaRenovacion).toLocaleDateString('es-ES')
    : null;

  const cancelAt = plan.cancelAt ? new Date(plan.cancelAt) : null;
  const hoy = new Date();

  const planVencido = cancelAt && cancelAt < hoy;

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-md p-8 mb-10">
      {planVencido ? (
        <>
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-red-600">Tu plan ha vencido</h2>
            <p className="text-gray-700 mt-2">
              La suscripción finalizó el{' '}
              <span className="font-medium text-gray-900">
                {cancelAt.toLocaleDateString('es-ES')}
              </span>
              . Puedes volver a suscribirte cuando quieras.
            </p>
          </div>
          <div className="text-center">
            <button
              onClick={onReactivar}
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-lg text-base font-medium"
            >
              Volver a suscribirme
            </button>
          </div>
        </>
      ) : (
        <>
          <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-6 mb-4">
            <div>
              <h2 className="text-2xl font-semibold text-gray-900">{nombrePlan}</h2>
              <p className="text-sm text-gray-500">{precio}</p>
              {fechaInicio && fechaFin && (
                <p className="text-sm text-gray-500 mt-1">
                  Vigente desde{' '}
                  <span className="font-medium text-gray-800">{fechaInicio}</span> hasta{' '}
                  <span className="font-medium text-gray-800">{fechaFin}</span>
                </p>
              )}

              {cancelAt && (
                <p className="text-sm text-red-500 mt-2">
                  La suscripción se cancelará el{' '}
                  <span className="font-medium text-red-600">
                    {cancelAt.toLocaleDateString('es-ES')}
                  </span>. Puedes reactivarla antes de esa fecha.
                </p>
              )}
            </div>

            {cancelAt ? (
              <button
                onClick={onReactivar}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg text-base font-medium"
              >
                Reactivar suscripción
              </button>
            ) : (
              <button
                onClick={onDesactivar}
                className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg text-base font-medium"
              >
                Cancelar renovación automática
              </button>
            )}
          </div>

          <p className="text-sm text-gray-500 mb-6">
            Tu acceso se mantendrá activo hasta la fecha de renovación. Puedes volver a activarlo en cualquier momento.
          </p>

          <CaracteristicasPlan />
        </>
      )}
    </div>
  );
};

export default PlanActivo;