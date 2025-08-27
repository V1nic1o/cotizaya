import React, { useEffect, useState } from 'react';
import { useLoader } from '../../../../context/LoaderContext';
import EmpresaIntro from './EmpresaIntro';
import EmpresaInfo from './EmpresaInfo';
import EmpresaModal from './EmpresaForm';

const Empresa = () => {
  const { showLoader, hideLoader } = useLoader();

  const [formulario, setFormulario] = useState({
    nombre: '',
    correo: '',
    telefono: '',
    direccion: '',
    nit: '',
    logo: '',
  });

  const [vistaLogo, setVistaLogo] = useState('');
  const [empresaId, setEmpresaId] = useState(null);
  const [modalAbierto, setModalAbierto] = useState(false);

  useEffect(() => {
    obtenerDatosEmpresa();
  }, []);

  const obtenerDatosEmpresa = async () => {
    try {
      showLoader();
      const res = await fetch(`${import.meta.env.VITE_API_URL}/empresa`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });
      const data = await res.json();
      if (res.ok && data) {
        setFormulario(data);
        setVistaLogo(data.logo);
        setEmpresaId(data.id);
      }
    } catch (error) {
      console.error('Error al obtener datos de empresa:', error);
    } finally {
      hideLoader();
    }
  };

  const handleChange = (e) => {
    setFormulario({ ...formulario, [e.target.name]: e.target.value });
  };

  const handleImagen = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormulario({ ...formulario, logo: file });
      setVistaLogo(URL.createObjectURL(file));
    }
  };

  const handleGuardar = async () => {
    const formData = new FormData();
    formData.append('nombre', formulario.nombre);
    formData.append('correo', formulario.correo);
    formData.append('telefono', formulario.telefono);
    formData.append('direccion', formulario.direccion);
    formData.append('nit', formulario.nit);
    if (formulario.logo instanceof File) {
      formData.append('logo', formulario.logo);
    }

    try {
      showLoader();
      const metodo = empresaId ? 'PUT' : 'POST';
      const url = empresaId
        ? `${import.meta.env.VITE_API_URL}/empresa/${empresaId}`
        : `${import.meta.env.VITE_API_URL}/empresa`;

      const res = await fetch(url, {
        method: metodo,
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
        body: formData,
      });

      const data = await res.json();
      if (res.ok) {
        setEmpresaId(data.id);
        setModalAbierto(false);
        obtenerDatosEmpresa();
      } else {
        alert(data.mensaje || 'Error al guardar');
      }
    } catch (error) {
      console.error('Error al guardar:', error);
      alert('Error inesperado');
    } finally {
      hideLoader();
    }
  };

  return (
    <>
      <div className="max-w-6xl mx-auto px-4 lg:px-0 py-10 space-y-16">
        {/* Intro */}
        <EmpresaIntro />

        {/* Info de empresa */}
        <EmpresaInfo
          empresaId={empresaId}
          formulario={formulario}
          vistaLogo={vistaLogo}
          setModalAbierto={setModalAbierto}
        />
      </div>

      {/* Modal de edición */}
      <EmpresaModal
        isOpen={modalAbierto}
        onClose={() => setModalAbierto(false)}
        formulario={formulario}
        vistaLogo={vistaLogo}
        handleChange={handleChange}
        handleImagen={handleImagen}
        handleGuardar={handleGuardar}
        empresaId={empresaId}
      />
    </>
  );
};

export default Empresa;