import React from 'react';

const features = [
  {
    title: "Generador de cotizaciones",
    description: "Crea cotizaciones personalizadas con impuestos, totales y descuentos automáticos.",
    icon: "🧾",
  },
  {
    title: "Plantillas reutilizables",
    description: "Ahorra tiempo usando plantillas con servicios o productos frecuentes.",
    icon: "📄",
  },
  {
    title: "Exportación a PDF",
    description: "Descarga o imprime cotizaciones en un formato profesional al instante.",
    icon: "📤",
  },
  {
    title: "Historial completo",
    description: "Consulta, edita o duplica cotizaciones anteriores fácilmente.",
    icon: "🗂️",
  },
  {
    title: "Envío por WhatsApp",
    description: "Envía cotizaciones a tus clientes directamente desde CotizaYa.",
    icon: "📱",
  },
];

const DropdownProducto = () => {
  return (
    <div className="bg-white shadow-xl p-10 rounded-2xl mx-auto max-w-7xl border border-gray-100 flex justify-center">
      <div className="grid grid-cols-5 gap-8 w-full text-center">
        {features.map((item, idx) => (
          <div key={idx} className="flex flex-col items-center">
            <div className="text-4xl mb-3">{item.icon}</div>
            <h4 className="text-base font-semibold text-gray-800 mb-1">{item.title}</h4>
            <p className="text-sm text-gray-600 leading-snug">{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DropdownProducto;