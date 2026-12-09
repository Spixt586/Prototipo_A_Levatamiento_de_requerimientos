import { useState, useEffect } from 'react';
import { clientes as clientesIniciales, ejercicios as ejerciciosIniciales, recetas as recetasIniciales } from './data.js';
import Login from './Login.jsx';
import Cliente from './Cliente.jsx';
import Entrenador from './Entrenador.jsx';

export default function App() {
  const [clientes, setClientes] = useState(() => {
    const saved = localStorage.getItem('energy_gym_clientes');
    return saved ? JSON.parse(saved) : clientesIniciales;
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

  function agregarReceta(rec) {
    setRecetas(prev => [...prev, rec]);
  }

  function actualizarReceta(id, cambios) {
    setRecetas(prev => prev.map(r => r.id === id ? { ...r, ...cambios } : r));
  }

  if (!sesion) return <Login onEntrar={setSesion} clientes={clientes} />;

  let pantalla;
  if (sesion.rol === 'cliente') {
    const clienteActual = clientes.find(c => c.id === sesion.clientId) || clientes[0];
    pantalla = <Cliente cliente={clienteActual} actualizar={actualizarCliente} ejercicios={ejercicios} recetas={recetas} />;
  } else {
    pantalla = (
      <Entrenador
        clientes={clientes}
        actualizar={actualizarCliente}
        agregar={agregarCliente}
        eliminar={eliminarCliente}
        ejercicios={ejercicios}
        agregarEjercicio={agregarEjercicio}
        recetas={recetas}
        agregarReceta={agregarReceta}
        actualizarReceta={actualizarReceta}
      />
    );
  }

  return (
    <div className="app">
      <header>
        <div className="logo">ENERGY<span>GYM</span></div>
        <button className="link" onClick={() => setSesion(null)}>Salir</button>
      </header>
      {pantalla}
    </div>
  );
}
