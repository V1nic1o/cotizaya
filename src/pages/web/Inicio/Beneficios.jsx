import React from 'react';

const beneficios = [
  {
    valor: '70%',
    titulo: 'más rápido crear cotizaciones',
    descripcion: 'gracias a plantillas reutilizables y envíos automáticos.',
  },
  {
    valor: '50%',
    titulo: 'menos seguimiento manual',
    descripcion: 'al centralizar todo el historial en un solo lugar.',
  },
  {
    valor: '5',
    titulo: 'días promedio de cierre',
    descripcion: 'desde la primera cotización hasta cerrar la venta.',
  },
];

const Beneficios = () => {
  return (
    <section className="bg-white py-24 px-6">
      <h2 className="text-3xl md:text-4xl font-semibold text-center text-gray-900 mb-16">
        3 cosas que pasarán cuando uses <span className="text-emerald-600">CotizaYa</span>
      </h2>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
        {beneficios.map((item, i) => (
          <div
            key={i}
            className="bg-emerald-50 rounded-3xl text-center p-10 shadow-sm hover:shadow-md transition"
          >
            <div className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-4">{item.valor}</div>
            <h3 className="text-xl md:text-2xl font-semibold text-gray-800">{item.titulo}</h3>
            <p className="text-gray-600 text-base mt-3">{item.descripcion}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Beneficios;