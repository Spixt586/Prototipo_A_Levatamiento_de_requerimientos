import { useState, useEffect } from 'react';
import { clientes as clientesIniciales, ejercicios as ejerciciosIniciales, recetas as recetasIniciales } from './data.js';
import Login from './Login.jsx';
import Cliente from './Cliente.jsx';
import Entrenador from './Entrenador.jsx';
import Perfil from './Perfil.jsx';

export default function App() {
  const [clientes, setClientes] = useState(() => {
    const saved = localStorage.getItem('energy_gym_clientes');
    if (!saved) return clientesIniciales;
    try {
      const parsed = JSON.parse(saved);
      return parsed.map((c, i) => {
        const def = clientesIniciales[i] || clientesIniciales[0];
        return {
          ...def,
          ...c,
          edad: c.edad ?? def.edad ?? 28,
          cedula: c.cedula || def.cedula || '1712345678',
          tipoSangre: c.tipoSangre || def.tipoSangre || 'O+',
          telefono: c.telefono || def.telefono || '0991234567',
          telefonoEmergencia: c.telefonoEmergencia || def.telefonoEmergencia || '0987654321',
          parentescoEmergencia: c.parentescoEmergencia || def.parentescoEmergencia || 'Familiar',
          enfermedades: c.enfermedades || def.enfermedades || 'Ninguna',
          alergiasMedicamentos: c.alergiasMedicamentos || def.alergiasMedicamentos || 'Ninguna',
          alergiasComidas: c.alergiasComidas || def.alergiasComidas || 'Ninguna',
          lesiones: c.lesiones || def.lesiones || 'Ninguna',
        };
      });
    } catch {
      return clientesIniciales;
    }
  });

  const [ejercicios, setEjercicios] = useState(() => {
    const saved = localStorage.getItem('energy_gym_ejercicios');
    return saved ? JSON.parse(saved) : ejerciciosIniciales;
  });

  const [recetas, setRecetas] = useState(() => {
    const saved = localStorage.getItem('energy_gym_recetas');
    return saved ? JSON.parse(saved) : recetasIniciales;
  });

  const [sesion, setSesion] = useState(null);
  const [vistaPerfil, setVistaPerfil] = useState(false);

  useEffect(() => {
    localStorage.setItem('energy_gym_clientes', JSON.stringify(clientes));
  }, [clientes]);

  useEffect(() => {
    localStorage.setItem('energy_gym_ejercicios', JSON.stringify(ejercicios));
  }, [ejercicios]);

  useEffect(() => {
    localStorage.setItem('energy_gym_recetas', JSON.stringify(recetas));
  }, [recetas]);

  function actualizarCliente(id, cambios) {
    setClientes(clientes.map(c => c.id === id ? { ...c, ...cambios } : c));
  }

  function agregarCliente(cliente) {
    setClientes([...clientes, cliente]);
  }

  function eliminarCliente(id) {
    setClientes(clientes.filter(c => c.id !== id));
  }

  function agregarEjercicio(ej) {
    setEjercicios(prev => [...prev, { ...ej, id: Date.now() }]);
  }

  function actualizarEjercicio(id, cambios) {
    setEjercicios(prev => prev.map(e => e.id === id ? { ...e, ...cambios } : e));
  }

  function agregarReceta(rec) {
    setRecetas(prev => [...prev, rec]);
  }

  function actualizarReceta(id, cambios) {
    setRecetas(prev => prev.map(r => r.id === id ? { ...r, ...cambios } : r));
  }

  if (!sesion) return <Login onEntrar={(s) => { setSesion(s); setVistaPerfil(false); }} clientes={clientes} />;

  const clienteActual = sesion.rol === 'cliente'
    ? (clientes.find(c => c.id === sesion.clientId) || clientes[0])
    : null;

  return (
    <div className="app">
      <header>
        <div className="logo" onClick={() => setVistaPerfil(false)} style={{ cursor: 'pointer' }}>ENERGY<span>GYM</span></div>
        <button className="link" onClick={() => setVistaPerfil(true)}>Perfil</button>
      </header>
      {vistaPerfil ? (
        <Perfil
          sesion={sesion}
          cliente={clienteActual}
          onVolver={() => setVistaPerfil(false)}
          onSalir={() => { setSesion(null); setVistaPerfil(false); }}
        />
      ) : (
        sesion.rol === 'cliente' ? (
          <Cliente cliente={clienteActual} actualizar={actualizarCliente} ejercicios={ejercicios} recetas={recetas} />
        ) : (
          <Entrenador
            clientes={clientes}
            actualizar={actualizarCliente}
            agregar={agregarCliente}
            eliminar={eliminarCliente}
            ejercicios={ejercicios}
            agregarEjercicio={agregarEjercicio}
            actualizarEjercicio={actualizarEjercicio}
            recetas={recetas}
            agregarReceta={agregarReceta}
            actualizarReceta={actualizarReceta}
          />
        )
      )}
    </div>
  );
}
