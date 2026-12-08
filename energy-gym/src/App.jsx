import { useState } from 'react';
import { clientes as clientesIniciales } from './data.js';
import Login from './Login.jsx';
import Cliente from './Cliente.jsx';
import Entrenador from './Entrenador.jsx';

export default function App() {
  const [clientes, setClientes] = useState(clientesIniciales);
  const [sesion, setSesion] = useState(null);

  function actualizar(id, cambios) {
    const nuevos = [];
    for (let i = 0; i < clientes.length; i++) {
      if (clientes[i].id === id) nuevos.push({ ...clientes[i], ...cambios });
      else nuevos.push(clientes[i]);
    }
    setClientes(nuevos);
  }

  function agregar(cliente) {
    setClientes([...clientes, cliente]);
  }

  if (!sesion) return <Login onEntrar={setSesion} />;

  let pantalla;
  if (sesion.rol === 'cliente') {
    pantalla = <Cliente cliente={clientes[0]} actualizar={actualizar} />;
  } else {
    pantalla = <Entrenador clientes={clientes} actualizar={actualizar} agregar={agregar} />;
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
