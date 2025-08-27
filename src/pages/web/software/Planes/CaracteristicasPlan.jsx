// DetallePlanProfesional/CaracteristicasPlan.jsx
import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const caracteristicas = [
  'Hasta 100 cotizaciones mensuales',
  'Clientes ilimitados',
  'Historial completo de cotizaciones',
  'Soporte prioritario',
  'Exportación PDF profesional',
  'Acceso multi-dispositivo',
  'Personalización del logo y colores',
  'Envío de cotización por WhatsApp',
];

const CaracteristicasPlan = () => {
  return (
    <section aria-label="Características del plan profesional" className="pt-4">
      <ul className="space-y-4">
        {caracteristicas.map((item, i) => (
          <li key={i} className="flex items-center gap-3">
            <CheckCircle2 className="text-emerald-500 w-5 h-5 flex-shrink-0" />
            <span className="text-gray-800 text-sm sm:text-base font-medium">{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default CaracteristicasPlan;