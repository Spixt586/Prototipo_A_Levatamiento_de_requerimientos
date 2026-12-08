import { useState } from 'react';
import { Nav, Rutina, Progreso, Recetas } from './Secciones.jsx';

const TABS = ['Clientes', 'Catálogo'];
const SUBS = ['Progreso', 'Rutina', 'Nutrición'];

export default function Entrenador({ clientes, actualizar, agregar, ejercicios, agregarEjercicio, recetas, agregarReceta }) {
  const [tab, setTab] = useState('Clientes');
  const [sel, setSel] = useState(0);
  const [sub, setSub] = useState('Progreso');

  // Form states for new client
  const [nombre, setNombre] = useState('');
  const [nivel, setNivel] = useState('Principiante');
  const [objetivo, setObjetivo] = useState('');
  const [dias, setDias] = useState(3);
  const [errorCliente, setErrorCliente] = useState('');

  // Form states for new exercise in catalog
  const [nombreEj, setNombreEj] = useState('');
  const [grupoEj, setGrupoEj] = useState('Piernas');
  const [descEj, setDescEj] = useState('');
  const [errorEj, setErrorEj] = useState('');

  function crearCliente(e) {
    e.preventDefault();
    if (!nombre.trim() || !objetivo.trim()) {
      setErrorCliente('Escribe el nombre y el objetivo del cliente.');
      return;
    }
    const nuevoCli = {
      id: Date.now(),
      nombre: nombre.trim(),
      nivel,
      objetivo: objetivo.trim(),
      dias: Number(dias),
      rutina: [],
      plan: {},
      medidas: []
    };
    agregar(nuevoCli);
    setNombre('');
    setObjetivo('');
    setErrorCliente('');
  }

  function crearEjercicioCatalogo(e) {
    e.preventDefault();
    if (!nombreEj.trim() || !descEj.trim()) {
      setErrorEj('Completa el nombre y la descripción del ejercicio.');
      return;
    }
    agregarEjercicio({
      nombre: nombreEj.trim(),
      grupo: grupoEj,
      desc: descEj.trim()
    });
    setNombreEj('');
    setDescEj('');
    setErrorEj('');
  }

  let cliente = null;
  for (let i = 0; i < clientes.length; i++) {
    if (clientes[i].id === sel) cliente = clientes[i];
  }

  if (cliente) {
    let contenido;
    if (sub === 'Progreso') contenido = <Progreso cliente={cliente} actualizar={actualizar} />;
    else if (sub === 'Rutina') contenido = <Rutina cliente={cliente} actualizar={actualizar} editable={true} ejercicios={ejercicios} />;
    else contenido = <Recetas cliente={cliente} actualizar={actualizar} editable={true} recetas={recetas} agregarReceta={agregarReceta} />;

    return (
      <main>
        <button className="link" onClick={() => setSel(0)} style={{ marginBottom: '8px' }}>← Volver a clientes</button>
        <h2>{cliente.nombre}</h2>
        <p className="muted">{cliente.nivel} · {cliente.objetivo} · {cliente.dias || 3} días por semana</p>
        <Nav tabs={SUBS} actual={sub} onCambiar={setSub} clase="subtabs" />
        {contenido}
      </main>
    );
  }

  const tarjetas = [];
  for (let i = 0; i < clientes.length; i++) {
    const c = clientes[i];
    let cambio = 'Sin medidas';
    const meds = c.medidas || [];
    if (meds.length > 1) {
      const d = (meds[meds.length - 1].peso - meds[0].peso).toFixed(1);
      cambio = (d > 0 ? '+' : '') + d + ' kg';
    } else if (meds.length === 1) {
      cambio = meds[0].peso + ' kg';
    }
    tarjetas.push(
      <div className="card clic" key={c.id} onClick={() => { setSel(c.id); setSub('Progreso'); }}>
        <div className="fila"><strong>{c.nombre}</strong><span>{cambio}</span></div>
        <small className="muted">{c.nivel} · {c.objetivo} · {c.dias || 3} días/sem</small>
      </div>
    );
  }

  const catalogo = [];
  for (let i = 0; i < ejercicios.length; i++) {
    const ej = ejercicios[i];
    catalogo.push(
      <div className="card" key={ej.id}>
        <div className="fila"><strong>{ej.nombre}</strong><span className="chip">{ej.grupo}</span></div>
        <p>{ej.desc}</p>
      </div>
    );
  }

  return (
    <>
      <main>
        {tab === 'Clientes' && (
          <div>
            <h2>Mis clientes</h2>
            {tarjetas.length === 0 && <p className="muted">No hay clientes registrados.</p>}
            {tarjetas}
            <form className="card" onSubmit={crearCliente} style={{ marginTop: '20px' }}>
              <strong>Registrar nuevo cliente</strong>
              <input placeholder="Nombre" value={nombre} onChange={(e) => setNombre(e.target.value)} />
              <label>Nivel</label>
              <select value={nivel} onChange={(e) => setNivel(e.target.value)}>
                <option>Principiante</option>
                <option>Intermedio</option>
                <option>Avanzado</option>
              </select>
              <input placeholder="Objetivo (ej: Bajar de peso, Ganar músculo)" value={objetivo} onChange={(e) => setObjetivo(e.target.value)} />
              <label>Días por semana</label>
              <input type="number" min="1" max="7" value={dias} onChange={(e) => setDias(e.target.value)} />
              {errorCliente && <p className="error">{errorCliente}</p>}
              <button className="prim" type="submit">Registrar cliente</button>
            </form>
          </div>
        )}
        {tab === 'Catálogo' && (
          <div>
            <h2>Catálogo de ejercicios</h2>
            <p className="muted">Ejercicios disponibles para asignar en rutinas.</p>
            {catalogo}

            <form className="card" onSubmit={crearEjercicioCatalogo} style={{ marginTop: '24px' }}>
              <strong>Agregar nuevo ejercicio al catálogo</strong>
              <input placeholder="Nombre del ejercicio (ej: Zancadas búlgaras)" value={nombreEj} onChange={(e) => setNombreEj(e.target.value)} />
              <label>Grupo muscular</label>
              <select value={grupoEj} onChange={(e) => setGrupoEj(e.target.value)}>
                <option>Piernas</option>
                <option>Pecho</option>
                <option>Espalda</option>
                <option>Core</option>
                <option>Cardio</option>
                <option>Hombros</option>
                <option>Brazos</option>
                <option>Otros</option>
              </select>
              <textarea placeholder="Descripción o técnica de ejecución" value={descEj} onChange={(e) => setDescEj(e.target.value)} style={{ width: '100%', padding: '10px', marginTop: '6px', borderRadius: '6px', border: '1px solid var(--gris-azulado)', font: 'inherit' }} rows="2" />
              {errorEj && <p className="error">{errorEj}</p>}
              <button className="prim" type="submit">Guardar ejercicio en catálogo</button>
            </form>
          </div>
        )}
      </main>
      <Nav tabs={TABS} actual={tab} onCambiar={setTab} />
    </>
  );
}
