import React from 'react';

const DropdownSoluciones = () => {
  return (
    <div className="bg-white shadow-xl p-10 rounded-2xl mx-auto max-w-7xl border border-gray-100 flex justify-center">
      <div className="grid grid-cols-3 gap-12 w-full">
        {/* Rubros */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Por rubros</h3>
          <ul className="space-y-2 text-gray-600 text-[15px] leading-relaxed">
            <li>Freelancers y Consultores</li>
            <li>Agencias de diseño y desarrollo</li>
            <li>Servicios técnicos</li>
            <li>Empresas de construcción</li>
            <li>Pequeños negocios</li>
          </ul>
        </div>

        {/* Casos de uso */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Casos de uso</h3>
          <ul className="space-y-2 text-gray-600 text-[15px] leading-relaxed">
            <li>Envío de propuestas por WhatsApp</li>
            <li>Cotización rápida en PDF</li>
            <li>Seguimiento de solicitudes</li>
            <li>Personalización por cliente</li>
            <li>Historial centralizado</li>
          </ul>
        </div>

        {/* Beneficios */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Beneficios</h3>
          <ul className="space-y-2 text-gray-600 text-[15px] leading-relaxed">
            <li>Mejora tu tiempo de respuesta</li>
            <li>Incrementa tu tasa de cierre</li>
            <li>Ahorra tiempo en edición manual</li>
            <li>Envía desde tu celular</li>
            <li>Todo almacenado en la nube</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default DropdownSoluciones;