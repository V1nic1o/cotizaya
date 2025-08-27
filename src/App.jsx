// src/App.jsx
import { Routes, Route } from 'react-router-dom';
import LayoutGeneral from './components/Layout/LayoutGeneral';
import Login from './pages/web/Login/Login';
import Inicio from './pages/web/Inicio/Inicio';
import Plan from './pages/web/Plan/Plan';
import PagoExitoso from './pages/web/PagoExitoso/PagoExitoso';
import Dashboard from './pages/web/software/Dashboard/Dashboard';
import DashboardLayout from './components/DashboardLayout/DashboardLayout';
import RutaPrivada from './components/RutaPrivada/RutaPrivada';
import Empresa from './pages/web/software/Empresa/Empresa';
import MiPerfil from './pages/web/software/usuario/MiPerfil';
import DetallePlanProfesional from './pages/web/software/Planes/DetallePlanProfesional';

import CrearCotizacion from './pages/Cotizaciones/Crear/CrearCotizacion';
import HistorialCotizaciones from './pages/Cotizaciones/Historial/HistorialCotizaciones';
import EditarCotizacion from './pages/Cotizaciones/Editar/EditarCotizacion';

import { LoaderProvider } from './context/LoaderContext';

function App() {
  return (
    <LoaderProvider>
      <Routes>
        {/* 🌐 Rutas públicas con header/footer */}
        <Route element={<LayoutGeneral />}>
          <Route path="/" element={<Inicio />} />
        </Route>

        {/* 🔐 Ruta pública sin layout */}
        <Route path="/login" element={<Login />} />

        {/* ✅ Ruta libre para mostrar información del plan aunque no esté activo */}
        <Route path="/plan" element={<Plan />} />

        {/* 🔐 Ruta protegida (requiere login y plan activo) */}
        <Route
          path="/pago-exitoso"
          element={
            <RutaPrivada>
              <PagoExitoso />
            </RutaPrivada>
          }
        />

        {/* 🔐 Rutas protegidas dentro del Dashboard */}
        <Route
          path="/"
          element={
            <RutaPrivada>
              <DashboardLayout />
            </RutaPrivada>
          }
        >
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="empresa" element={<Empresa />} />
          <Route path="mi-perfil" element={<MiPerfil />} />
          <Route path="detalle-plan" element={<DetallePlanProfesional />} />

          {/* 🧾 Módulo de Cotizaciones */}
          <Route path="cotizaciones/nueva" element={<CrearCotizacion />} />
          <Route path="cotizaciones/historial" element={<HistorialCotizaciones />} />
          <Route path="cotizaciones/editar/:id" element={<EditarCotizacion />} />
        </Route>
      </Routes>
    </LoaderProvider>
  );
}

export default App;