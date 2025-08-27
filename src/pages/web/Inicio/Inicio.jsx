import React from 'react';
import { Link } from 'react-router-dom';
import videoDemo from '../../../assets/video-placeholder.png';
import Beneficios from './Beneficios';
import Precio from './Precio'; // 👈 nuevo componente importado

const Inicio = () => {
  return (
    <>
      {/* SECCIÓN PRINCIPAL */}
      <section className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        <div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-snug">
            Cotiza, comparte y cierra ventas en <span className="bg-gray-100 px-1 rounded">minutos</span> — no en horas.
          </h1>

          <p className="mt-6 text-lg text-gray-700">
            CotizaYa es la herramienta profesional para generar cotizaciones personalizadas, descargarlas en PDF y enviarlas por WhatsApp o correo en segundos. Ideal para freelancers, técnicos, agencias y pequeños negocios que quieren cotizar rápido y vender más.
          </p>

          <p className="mt-3 text-gray-500 text-sm">
            ✦ Accede al plan profesional por solo <span className="font-semibold text-emerald-600">$7.99 USD al mes</span>. Se requiere tarjeta de crédito o débito para activar la suscripción. Cancela en cualquier momento.
          </p>

          <div className="mt-8">
            <Link
              to="/login"
              className="bg-emerald-500 hover:bg-emerald-600 text-white font-medium px-6 py-3 rounded-full transition"
            >
              Comenzar ahora
            </Link>
          </div>
        </div>

        <div className="w-full">
          <img
            src={videoDemo}
            alt="Video demostrativo de CotizaYa"
            className="w-full rounded-2xl shadow-lg"
          />
        </div>
      </section>

      {/* SECCIÓN DE BENEFICIOS */}
      <Beneficios />

      {/* SECCIÓN DE PRECIO */}
      <Precio />
    </>
  );
};

export default Inicio;