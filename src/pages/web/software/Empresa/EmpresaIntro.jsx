import React from 'react';

const EmpresaIntro = () => (
  <div className="bg-white/70 backdrop-blur-lg rounded-2xl shadow-2xl border border-gray-200 px-6 py-10 text-center max-w-4xl mx-auto mt-8">
    <h1 className="text-3xl font-bold text-gray-900 mb-4">
      Información de la empresa
    </h1>
    <p className="text-base text-gray-700 leading-relaxed">
      Estos datos representan tu identidad comercial y se usarán en tus cotizaciones y facturas generadas por <span className="font-semibold text-blue-600">CotizaYa</span>. 
      Mantenlos actualizados para ofrecer una imagen profesional.
    </p>
  </div>
);

export default EmpresaIntro;