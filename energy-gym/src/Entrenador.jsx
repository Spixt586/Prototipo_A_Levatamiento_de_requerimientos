import { useState } from 'react';
import { ejercicios } from './data.js';
import { Nav, Rutina, Progreso, Recetas } from './Secciones.jsx';

const TABS = ['Clientes', 'Catálogo'];
const SUBS = ['Progreso', 'Rutina', 'Nutrición'];

export default function Entrenador({ clientes, actualizar, agregar }) {
  const [tab, setTab] = useState('Clientes');
  const [sel, setSel] = useState(0);
  const [sub, setSub] = useState('Progreso');
  const [nombre, setNombre] = useState('');
  const [nivel, setNivel] = useState('Principiante');
  const [objetivo, setObjetivo] = useState('');
  const [dias, setDias] = useState(3);
  const [error, setError] = useState('');

  function crear(e) {
    e.preventDefault();
    if (nombre.trim() === '' || objetivo.trim() === '') {
      setError('Escribe el nombre y el objetivo del cliente.');
      return;
    }
    agregar({ id: Date.now(), nombre: nombre.trim(), nivel, objetivo: objetivo.trim(), dias: Number(dias), rutina: [], plan: {}, medidas: [] });
    setNombre(''); setObjetivo(''); setError('');
  }

  let cliente = null;
  for (let i = 0; i < clientes.length; i++) {
    if (clientes[i].id === sel) cliente = clientes[i];
  }

  if (cliente) {
    let contenido;
    if (sub === 'Progreso') contenido = <Progreso cliente={cliente} actualizar={actualizar} />;
    else if (sub === 'Rutina') contenido = <Rutina cliente={cliente} actualizar={actualizar} editable={true} />;
    else contenido = <Recetas cliente={cliente} actualizar={actualizar} editable={true} />;
    return (
      <main>
        <button className="link" onClick={() => setSel(0)}>Volver a clientes</button>
        <h2>{cliente.nombre}</h2>
        <p className="muted">{cliente.nivel} · {cliente.objetivo} · {cliente.dias} días por semana</p>
        <Nav tabs={SUBS} actual={sub} onCambiar={setSub} clase="subtabs" />
        {contenido}
      </main>
    );
  }

  const tarjetas = [];
  for (let i = 0; i < clientes.length; i++) {
    const c = clientes[i];
    let cambio = 'Sin medidas';
    if (c.medidas.length > 1) {
      const d = (c.medidas[c.medidas.length - 1].peso - c.medidas[0].peso).toFixed(1);
      cambio = (d > 0 ? '+' : '') + d + ' kg';
    } else if (c.medidas.length === 1) cambio = c.medidas[0].peso + ' kg';
    tarjetas.push(
      <div className="card clic" key={c.id} onClick={() => { setSel(c.id); setSub('Progreso'); }}>
        <div className="fila"><strong>{c.nombre}</strong><span>{cambio}</span></div>
        <small className="muted">{c.nivel} · {c.objetivo} · {c.dias} días por semana</small>
      </div>
    );
  }

  const catalogo = [];
  for (let i = 0; i < ejercicios.length; i++) {
    catalogo.push(
      <div className="card" key={ejercicios[i].id}>
        <div className="fila"><strong>{ejercicios[i].nombre}</strong><span>{ejercicios[i].grupo}</span></div>
        <p>{ejercicios[i].desc}</p>
      </div>
    );
  }

  return (
    <>
      <main>
        {tab === 'Clientes' && (
          <div>
            <h2>Mis clientes</h2>
            {tarjetas}
            <form className="card" onSubmit={crear}>
              <strong>Registrar cliente</strong>
              <input placeholder="Nombre" value={nombre} onChange={(e) => setNombre(e.target.value)} />
              <select value={nivel} onChange={(e) => setNivel(e.target.value)}>
                <option>Principiante</option>
                <option>Intermedio</option>
                <option>Avanzado</option>
              </select>
              <input placeholder="Objetivo (por ejemplo, bajar de peso)" value={objetivo} onChange={(e) => setObjetivo(e.target.value)} />
              <input type="number" min="1" max="7" value={dias} onChange={(e) => setDias(e.target.value)} />
              {error && <p className="error">{error}</p>}
              <button className="prim" type="submit">Registrar cliente</button>
            </form>
          </div>
        )}
        {tab === 'Catálogo' && (
          <div>
            <h2>Catálogo de ejercicios</h2>
            {catalogo}
          </div>
        )}
      </main>
      <Nav tabs={TABS} actual={tab} onCambiar={setTab} />
    </>
  );
}
