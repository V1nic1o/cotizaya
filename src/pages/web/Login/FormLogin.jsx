import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import Loader from '../../../components/ui/Loader';

const FormLogin = ({ irARegistro }) => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [cargando, setCargando] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setCargando(true);

    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (res.ok) {
        localStorage.setItem('token', data.token);
        navigate('/dashboard');
      } else {
        alert(data.mensaje || 'Credenciales incorrectas');
      }
    } catch (err) {
      console.error('Error al iniciar sesión:', err);
      alert('Hubo un error al conectar con el servidor.');
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="bg-white shadow-2xl rounded-2xl px-8 py-10 sm:px-12 max-w-lg mx-auto w-full animate-fade-in">
      {/* Botón para ir a registro */}
      <div className="flex justify-end mb-6 text-sm text-gray-500">
        <span className="mr-2">¿Aún no tienes una cuenta?</span>
        <button
          onClick={irARegistro}
          className="border border-gray-300 rounded-full px-4 py-1 hover:bg-gray-100 text-gray-700 transition"
        >
          Crear cuenta 
        </button>
      </div>

      <h1 className="text-2xl font-bold text-gray-900 mb-1">Inicia sesión en CotizaYa</h1>
      <p className="text-gray-600 mb-6 text-sm leading-relaxed">
        Accede con tu correo y contraseña registrados para gestionar tus cotizaciones.
      </p>

      <form onSubmit={handleSubmit} className="space-y-4 text-sm">
        {/* Email */}
        <div>
          <label className="block text-gray-700 mb-1 font-medium">Correo electrónico</label>
          <input
            type="email"
            placeholder="correo@ejemplo.com"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-2.5 border rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-400 ring-1"
          />
        </div>

        {/* Contraseña */}
        <div>
          <div className="flex justify-between items-center mb-1">
            <label className="text-gray-700 font-medium">Contraseña</label>
            <Link to="/recuperar" className="text-emerald-600 text-sm hover:underline">
              ¿Olvidaste tu contraseña?
            </Link>
          </div>
          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="Mínimo 8 caracteres"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2.5 border rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-400 pr-10 ring-1"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute top-2.5 right-3 text-gray-500"
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>
        </div>

        {/* Botón login */}
        <button
          type="submit"
          disabled={cargando}
          className={`w-full flex justify-center items-center gap-2 ${
            cargando ? 'bg-gray-300 cursor-not-allowed' : 'bg-emerald-500 hover:bg-emerald-600'
          } text-white font-semibold py-2.5 rounded-full transition-all duration-150`}
        >
          {cargando ? (
            <>
              <Loader size={30} />
              Conectando...
            </>
          ) : (
            'Iniciar sesión'
          )}
        </button>
      </form>

      <p className="text-[11px] text-center text-gray-500 mt-6 leading-relaxed">
        Al continuar aceptas los{' '}
        <a href="#" className="text-emerald-600 underline">Términos y condiciones</a> y la{' '}
        <a href="#" className="text-emerald-600 underline">Política de privacidad</a>.
      </p>
    </div>
  );
};

export default FormLogin;