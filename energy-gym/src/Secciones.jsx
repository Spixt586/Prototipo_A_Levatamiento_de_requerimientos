import { useState } from 'react';
import { ejercicios, recetas } from './data.js';

const DIAS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];
const COMIDAS = ['Desayuno', 'Almuerzo', 'Merienda'];

function buscarEjercicio(id) {
  for (let i = 0; i < ejercicios.length; i++) {
    if (ejercicios[i].id === id) return ejercicios[i];
  }
  return null;
}

export function Nav({ tabs, actual, onCambiar, clase }) {
  const botones = [];
  for (let i = 0; i < tabs.length; i++) {
    botones.push(
      <button key={tabs[i]} className={tabs[i] === actual ? 'activo' : ''} onClick={() => onCambiar(tabs[i])}>
        {tabs[i]}
      </button>
    );
  }
  return <nav className={clase || 'nav'}>{botones}</nav>;
}

export function Grafico({ medidas, campo, titulo, unidad, color }) {
  if (medidas.length === 0) return null;
  const w = 300, h = 100, p = 14;
  let min = Infinity, max = -Infinity;
  for (let i = 0; i < medidas.length; i++) {
    const v = medidas[i][campo];
    if (v < min) min = v;
    if (v > max) max = v;
  }
  const rango = (max - min) || 1;
  const puntos = [];
  const circulos = [];
  for (let i = 0; i < medidas.length; i++) {
    const x = medidas.length > 1 ? p + (i * (w - 2 * p)) / (medidas.length - 1) : w / 2;
    const y = h - p - ((medidas[i][campo] - min) / rango) * (h - 2 * p);
    puntos.push(x + ',' + y);
    circulos.push(<circle key={i} cx={x} cy={y} r="4" fill={color} />);
  }
  const ultimo = medidas[medidas.length - 1][campo];
  const delta = (ultimo - medidas[0][campo]).toFixed(1);
  return (
    <div className="card">
      <div className="fila">
        <strong>{titulo}</strong>
        <span>{ultimo} {unidad} <small>({delta > 0 ? '+' : ''}{delta} desde el inicio)</small></span>
      </div>
      <svg viewBox={'0 0 ' + w + ' ' + h}>
        <polyline points={puntos.join(' ')} fill="none" stroke={color} strokeWidth="3" />
        {circulos}
      </svg>
    </div>
  );
}

export function Progreso({ cliente, actualizar }) {
  const [peso, setPeso] = useState('');
  const [grasa, setGrasa] = useState('');
  const [musculo, setMusculo] = useState('');
  const [error, setError] = useState('');
  const m = cliente.medidas;

  function guardar(e) {
    e.preventDefault();
    const p = parseFloat(peso), g = parseFloat(grasa), mu = parseFloat(musculo);
    if (isNaN(p) || isNaN(g) || isNaN(mu)) {
      setError('Completa peso, grasa y músculo con números.');
      return;
    }
    const nueva = { fecha: new Date().toISOString().slice(0, 10), peso: p, grasa: g, musculo: mu };
    actualizar(cliente.id, { medidas: [...m, nueva] });
    setPeso(''); setGrasa(''); setMusculo(''); setError('');
  }

  const historial = [];
  for (let i = m.length - 1; i >= 0; i--) {
    historial.push(
      <div className="fila item" key={i}>
        <span>{m[i].fecha}</span>
        <span>{m[i].peso} kg · {m[i].grasa} % grasa · {m[i].musculo} % músculo</span>
      </div>
    );
  }

  return (
    <div>
      {m.length === 0 && <p className="muted">Aún no hay medidas. Registra la primera para empezar a ver tu evolución.</p>}
      <Grafico medidas={m} campo="peso" titulo="Peso" unidad="kg" color="#FF5A1F" />
      <Grafico medidas={m} campo="grasa" titulo="Grasa" unidad="%" color="#C2362B" />
      <Grafico medidas={m} campo="musculo" titulo="Músculo" unidad="%" color="#1F7A6D" />
      <form className="card" onSubmit={guardar}>
        <strong>Registrar nuevas medidas</strong>
        <div className="trio">
          <input placeholder="Peso (kg)" value={peso} onChange={(e) => setPeso(e.target.value)} />
          <input placeholder="Grasa (%)" value={grasa} onChange={(e) => setGrasa(e.target.value)} />
          <input placeholder="Músculo (%)" value={musculo} onChange={(e) => setMusculo(e.target.value)} />
        </div>
        {error && <p className="error">{error}</p>}
        <button className="prim" type="submit">Guardar medidas</button>
      </form>
      <h3>Historial</h3>
      {historial}
    </div>
  );
}

export function Rutina({ cliente, actualizar, editable }) {
  const rutina = cliente.rutina;
  const [dia, setDia] = useState(rutina.length > 0 ? rutina[0].dia : '');
  const [ej, setEj] = useState(1);
  const [series, setSeries] = useState(3);
  const [reps, setReps] = useState(12);
  const [abierto, setAbierto] = useState(-1);

  let actual = null;
  let pos = -1;
  for (let i = 0; i < rutina.length; i++) {
    if (rutina[i].dia === dia) { actual = rutina[i]; pos = i; }
  }

  function copiar() {
    const c = [];
    for (let i = 0; i < rutina.length; i++) c.push({ dia: rutina[i].dia, items: [...rutina[i].items] });
    return c;
  }

  function agregarDia(nombre) {
    if (!nombre) return;
    for (let i = 0; i < rutina.length; i++) {
      if (rutina[i].dia === nombre) { setDia(nombre); return; }
    }
    const c = copiar();
    c.push({ dia: nombre, items: [] });
    actualizar(cliente.id, { rutina: c });
    setDia(nombre);
  }

  function agregarEjercicio() {
    if (pos < 0) return;
    const c = copiar();
    c[pos].items.push({ ej: Number(ej), series: Number(series), reps: Number(reps) });
    actualizar(cliente.id, { rutina: c });
  }

  function quitar(indice) {
    const c = copiar();
    const resto = [];
    for (let k = 0; k < c[pos].items.length; k++) {
      if (k !== indice) resto.push(c[pos].items[k]);
    }
    c[pos].items = resto;
    actualizar(cliente.id, { rutina: c });
  }

  const dias = [];
  for (let i = 0; i < rutina.length; i++) dias.push(rutina[i].dia);

  const lista = [];
  if (actual) {
    for (let i = 0; i < actual.items.length; i++) {
      const it = actual.items[i];
      const info = buscarEjercicio(it.ej);
      lista.push(
        <div className="card" key={i}>
          <div className="fila" onClick={() => setAbierto(abierto === i ? -1 : i)}>
            <strong>{info.nombre}</strong>
            <span>{it.series} x {it.reps}</span>
          </div>
          <small className="muted">{info.grupo}</small>
          {abierto === i && <p>{info.desc}</p>}
          {editable && <button className="sec" onClick={() => quitar(i)}>Quitar ejercicio</button>}
        </div>
      );
    }
  }

  const opcionesEj = [];
  for (let i = 0; i < ejercicios.length; i++) {
    opcionesEj.push(<option key={ejercicios[i].id} value={ejercicios[i].id}>{ejercicios[i].nombre}</option>);
  }
  const opcionesDia = [<option key="x" value="">Agregar día...</option>];
  for (let i = 0; i < DIAS.length; i++) opcionesDia.push(<option key={DIAS[i]} value={DIAS[i]}>{DIAS[i]}</option>);

  return (
    <div>
      {rutina.length === 0 && <p className="muted">{editable ? 'Este cliente aún no tiene rutina. Agrega un día para empezar.' : 'Tu entrenador aún no te asignó una rutina.'}</p>}
      <Nav tabs={dias} actual={dia} onCambiar={setDia} clase="subtabs" />
      {actual && actual.items.length === 0 && <p className="muted">Este día no tiene ejercicios todavía.</p>}
      {lista}
      {editable && (
        <div className="card">
          <select value="" onChange={(e) => agregarDia(e.target.value)}>{opcionesDia}</select>
          {pos >= 0 && (
            <div>
              <select value={ej} onChange={(e) => setEj(e.target.value)}>{opcionesEj}</select>
              <div className="trio">
                <input type="number" min="1" value={series} onChange={(e) => setSeries(e.target.value)} />
                <input type="number" min="1" value={reps} onChange={(e) => setReps(e.target.value)} />
              </div>
              <button className="prim" onClick={agregarEjercicio}>Agregar ejercicio</button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export function Recetas({ cliente, actualizar, editable }) {
  const [tipo, setTipo] = useState('Desayuno');
  const [abierta, setAbierta] = useState(0);
  const lista = [];

  for (let i = 0; i < recetas.length; i++) {
    const r = recetas[i];
    if (r.tipo !== tipo) continue;
    const ingredientes = [];
    for (let k = 0; k < r.ingredientes.length; k++) ingredientes.push(<li key={k}>{r.ingredientes[k]}</li>);
    const enPlan = cliente.plan[tipo] === r.id;
    lista.push(
      <div className="card" key={r.id}>
        <div className="fila" onClick={() => setAbierta(abierta === r.id ? 0 : r.id)}>
          <strong>{r.nombre}</strong>
          {enPlan && <span className="chip">En el plan</span>}
        </div>
        {abierta === r.id && (
          <div>
            <ul>{ingredientes}</ul>
            <p>{r.pasos}</p>
          </div>
        )}
        {editable && !enPlan && (
          <button className="sec" onClick={() => actualizar(cliente.id, { plan: { ...cliente.plan, [tipo]: r.id } })}>
            Asignar al plan
          </button>
        )}
      </div>
    );
  }

  return (
    <div>
      <Nav tabs={COMIDAS} actual={tipo} onCambiar={setTipo} clase="subtabs" />
      {lista}
    </div>
  );
}
