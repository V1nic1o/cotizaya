import React, { useState } from 'react';
import FormRegistro from './FormRegistro';
import FormLogin from './FormLogin';

const Login = () => {
  const [mostrarRegistro, setMostrarRegistro] = useState(true);

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-gradient-to-br from-blue-100 via-blue-50 to-slate-100">
      <div className="w-full max-w-md px-2 sm:px-4">
        {mostrarRegistro ? (
          <FormRegistro volver={() => setMostrarRegistro(false)} />
        ) : (
          <FormLogin irARegistro={() => setMostrarRegistro(true)} />
        )}
      </div>
    </div>
  );
};

export default Login;