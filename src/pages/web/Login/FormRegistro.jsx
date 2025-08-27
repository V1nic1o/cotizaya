import React, { useState } from 'react';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import api from '../../../services/api';
import { useNavigate } from 'react-router-dom';

const FormRegistro = ({ volver }) => {
  const [nombreUsuario, setNombreUsuario] = useState('');
  const [email, setEmail] = useState('');
  const [emailValido, setEmailValido] = useState(false);
  const [password, setPassword] = useState('');
  const [mostrarPassword, setMostrarPassword] = useState(false);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState('');

  const navigate = useNavigate();

  const handleEmailChange = (e) => {
    const value = e.target.value;
    setEmail(value);
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    setEmailValido(regex.test(value));
  };

  const validarPassword = (pass) => ({
    largo: pass.length >= 8,
    especial: /[^A-Za-z0-9]/.test(pass),
    mayusMinus: /(?=.*[a-z])(?=.*[A-Z])/.test(pass),
    numero: /\d/.test(pass),
  });

  const validarNombre = (nombre) => /^[a-zA-Z0-9_-]{3,20}$/.test(nombre);

  const requisitos = validarPassword(password);
  const passwordFuerte = Object.values(requisitos).every(Boolean);
  const nombreValido = validarNombre(nombreUsuario);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (cargando) return;

    setCargando(true);
    setError('');

    try {
      const res = await api.post('/auth/register', {
        nombre: nombreUsuario.trim(),
        email: email.trim(),
        password,
      });

      const { token } = res.data;
      if (token) {
        localStorage.setItem('token', token);
        navigate('/plan');
      } else {
        setError('No se recibió token de autenticación.');
      }
    } catch (err) {
      const msg = err.response?.data?.message;
      const status = err.response?.status;

      if (status === 409) {
        setError('Este correo ya está registrado.');
      } else if (status === 400) {
        setError('Datos inválidos. Revisa los campos.');
      } else if (err.code === 'ERR_NETWORK') {
        setError('No se pudo conectar al servidor. Revisa el backend.');
      } else {
        setError(msg || 'Ocurrió un error al registrarse.');
      }
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="bg-white shadow-2xl rounded-2xl px-8 py-10 sm:px-12 max-w-lg mx-auto w-full animate-fade-in">
      <div className="flex justify-end mb-6 text-sm text-gray-500">
        <span className="mr-2">¿Ya tienes una cuenta?</span>
        <button
          onClick={volver}
          className="border border-gray-300 rounded-full px-4 py-1 hover:bg-gray-100 text-gray-700 transition"
        >
          Iniciar sesión
        </button>
      </div>

      <h1 className="text-2xl font-bold text-gray-900 mb-1">¡Bienvenido a CotizaYa!</h1>
      <p className="text-gray-600 mb-6 text-sm leading-relaxed">
        Regístrate y empieza a gestionar tus cotizaciones fácilmente. <br />
        <span className="text-xs text-gray-400">Se requiere tarjeta de crédito o débito para activar el plan profesional.</span>
      </p>

      <form onSubmit={handleSubmit} className="space-y-4 text-sm">
        {/* Nombre */}
        <div>
          <label className="block text-gray-700 mb-1 font-medium">
            Nombre de usuario <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={nombreUsuario}
            onChange={(e) => setNombreUsuario(e.target.value)}
            placeholder="ej. EmpresaX o JuanPerez"
            required
            className={`w-full px-4 py-2.5 border rounded-lg transition-all duration-150 focus:outline-none ${
              nombreUsuario.length > 0
                ? nombreValido
                  ? 'border-emerald-500 focus:ring-emerald-500 ring-1'
                  : 'border-red-500 focus:ring-red-500 ring-1'
                : 'focus:ring-emerald-400 ring-1'
            }`}
          />
          {nombreUsuario.length > 0 && (
            <p className={`text-xs mt-1 ${nombreValido ? 'text-emerald-600' : 'text-red-500'}`}>
              {nombreValido ? 'Nombre válido' : 'Solo letras, números, guiones y mínimo 3 caracteres'}
            </p>
          )}
        </div>

        {/* Correo */}
        <div>
          <label className="block text-gray-700 mb-1 font-medium">
            Correo electrónico <span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            value={email}
            onChange={handleEmailChange}
            placeholder="correo@ejemplo.com"
            required
            className="w-full px-4 py-2.5 border rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-400 ring-1"
          />
        </div>

        {/* Contraseña */}
        {emailValido && (
          <>
            <div>
              <label className="block text-gray-700 mb-1 font-medium">
                Crea una contraseña segura
              </label>
              <div className="relative">
                <input
                  type={mostrarPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Mínimo 8 caracteres"
                  className={`w-full px-4 py-2.5 border rounded-lg pr-10 focus:outline-none transition-all duration-150 ${
                    password.length > 0
                      ? passwordFuerte
                        ? 'border-emerald-500 focus:ring-emerald-500 ring-1'
                        : 'border-red-500 focus:ring-red-500 ring-1'
                      : 'focus:ring-emerald-400 ring-1'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setMostrarPassword(!mostrarPassword)}
                  className="absolute top-3 right-3 text-gray-500"
                >
                  {mostrarPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>

              {password.length > 0 && (
                <p className={`text-sm mt-1 ${passwordFuerte ? 'text-emerald-600' : 'text-red-500'}`}>
                  {passwordFuerte ? 'Contraseña fuerte' : 'Este campo es obligatorio'}
                </p>
              )}
            </div>

            {/* Indicadores */}
            <div className="text-xs mt-4 bg-gray-50 rounded-xl p-4 border border-gray-100 shadow-sm">
              <p className="mb-2 text-gray-700 font-semibold">Tu contraseña debe incluir:</p>
              <ul className="space-y-1 text-gray-700">
                <li>{requisitos.largo ? '✅' : '⭕'} Al menos 8 caracteres</li>
                <li>{requisitos.especial ? '✅' : '⭕'} Un caracter especial</li>
                <li>{requisitos.mayusMinus ? '✅' : '⭕'} Mayúscula y minúscula</li>
                <li>{requisitos.numero ? '✅' : '⭕'} Un número</li>
              </ul>
            </div>

            {/* Botón */}
            <button
              type="submit"
              disabled={!passwordFuerte || !nombreValido || cargando}
              className={`w-full mt-6 text-white font-semibold py-2.5 rounded-full transition-all duration-150 ${
                passwordFuerte && nombreValido
                  ? 'bg-emerald-500 hover:bg-emerald-600'
                  : 'bg-gray-300 cursor-not-allowed'
              }`}
            >
              {cargando ? 'Creando cuenta...' : 'Crear cuenta en CotizaYa'}
            </button>
          </>
        )}

        {error && <p className="text-sm text-red-500 mt-2">{error}</p>}
      </form>

      <p className="text-[11px] text-center text-gray-500 mt-6 leading-relaxed">
        Al registrarte aceptas los{' '}
        <a href="#" className="text-emerald-600 underline">Términos y condiciones</a> y la{' '}
        <a href="#" className="text-emerald-600 underline">Política de privacidad</a>.
      </p>
    </div>
  );
};

export default FormRegistro;