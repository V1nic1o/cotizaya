import React from 'react';
import { FaUser, FaEnvelope, FaPhone, FaMapMarkerAlt, FaIdCard, FaEdit } from 'react-icons/fa';

const EmpresaInfo = ({ empresaId, formulario, vistaLogo, setModalAbierto }) => {
  if (!empresaId) {
    return (
      <div className="flex justify-center mt-10">
        <button
          onClick={() => setModalAbierto(true)}
          className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 px-6 rounded-lg shadow-md transition-all duration-200"
        >
          Registrar empresa
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto mt-10 p-6 relative bg-white/70 backdrop-blur-lg shadow-2xl rounded-2xl border border-gray-200 flex flex-col sm:flex-row gap-10 transition-all">
      
      {/* LOGO empresa cuadrado */}
      <div className="flex-shrink-0 flex flex-col items-center sm:items-start px-4">
        <img
          src={vistaLogo}
          alt="Logo de la empresa"
          className="w-36 h-36 rounded-lg border-4 border-white shadow-md object-cover bg-white"
        />
        <button
          onClick={() => setModalAbierto(true)}
          className="mt-4 flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium shadow transition-all"
        >
          <FaEdit /> Editar
        </button>
      </div>

      {/* INFORMACIÓN */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-gray-700 text-sm sm:text-base w-full">
        <div className="flex items-start gap-3">
          <FaUser className="text-blue-600 mt-1" />
          <div>
            <p className="font-medium text-gray-500">Nombre</p>
            <p>{formulario.nombre}</p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <FaEnvelope className="text-blue-600 mt-1" />
          <div>
            <p className="font-medium text-gray-500">Correo</p>
            <a href={`mailto:${formulario.correo}`} className="text-blue-700 underline">
              {formulario.correo}
            </a>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <FaPhone className="text-blue-600 mt-1" />
          <div>
            <p className="font-medium text-gray-500">Teléfono</p>
            <p>{formulario.telefono}</p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <FaMapMarkerAlt className="text-blue-600 mt-1" />
          <div>
            <p className="font-medium text-gray-500">Dirección</p>
            <p>{formulario.direccion}</p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <FaIdCard className="text-blue-600 mt-1" />
          <div>
            <p className="font-medium text-gray-500">NIT</p>
            <p>{formulario.nit}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmpresaInfo;