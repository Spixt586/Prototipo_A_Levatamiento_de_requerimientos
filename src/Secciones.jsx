import { useState } from 'react';

const DIAS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];
const DIAS_ORDER = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];
const COMIDAS = ['Desayuno', 'Almuerzo', 'Merienda', 'Cena', 'Colación'];

export function ordenarRutina(rutina) {
  if (!rutina) return [];
  return [...rutina].sort((a, b) => {
    const idxA = DIAS_ORDER.indexOf(a.dia);
    const idxB = DIAS_ORDER.indexOf(b.dia);
    return (idxA === -1 ? 99 : idxA) - (idxB === -1 ? 99 : idxB);
  });
}

function buscarEjercicio(id, ejercicios) {
  for (let i = 0; i < ejercicios.length; i++) {
    if (ejercicios[i].id === Number(id)) return ejercicios[i];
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
        <span>{ultimo} {unidad} <small>({delta > 0 ? '+' : ''}{delta} desde inicio)</small></span>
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
  const [showModal, setShowModal] = useState(false);
  const m = cliente.medidas || [];

  function guardar(e) {
    e.preventDefault();
    const p = parseFloat(peso), g = parseFloat(grasa), mu = parseFloat(musculo);
    if (isNaN(p) || isNaN(g) || isNaN(mu)) {
      setError('Completa peso, grasa y músculo con números válidos.');
      return;
    }
    const nueva = { fecha: new Date().toISOString().slice(0, 10), peso: p, grasa: g, musculo: mu };
    actualizar(cliente.id, { medidas: [...m, nueva] });
    setPeso(''); setGrasa(''); setMusculo(''); setError('');
    setShowModal(false);
  }

  const historial = [];
  for (let i = m.length - 1; i >= 0; i--) {
    historial.push(
      <div className="fila item" key={i}>
        <span>{m[i].fecha}</span>
        <span>{m[i].peso} kg · {m[i].grasa}% grasa · {m[i].musculo}% músculo</span>
      </div>
    );
  }

  return (
    <div>
      {m.length === 0 && <p className="muted">Aún no hay medidas registradas. Usa el botón `+` para añadir la primera.</p>}
      <Grafico medidas={m} campo="peso" titulo="Peso" unidad="kg" color="#C0091E" />
      <Grafico medidas={m} campo="grasa" titulo="Grasa" unidad="%" color="#453831" />
      <Grafico medidas={m} campo="musculo" titulo="Músculo" unidad="%" color="#000000" />
      
      <h3>Historial</h3>
      {historial}

      {/* Floating Action Button for adding measures */}
      <button className="fab-btn" onClick={() => setShowModal(true)} title="Registrar nuevas medidas">
        +
      </button>

      {/* Modal: Registrar Medidas */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-card">
            <h3>Registrar nuevas medidas</h3>
            <form onSubmit={guardar}>
              <label>Peso (kg)</label>
              <input placeholder="Ej: 75.5" value={peso} onChange={(e) => setPeso(e.target.value)} />

              <label>Grasa (%)</label>
              <input placeholder="Ej: 21.0" value={grasa} onChange={(e) => setGrasa(e.target.value)} />

              <label>Músculo (%)</label>
              <input placeholder="Ej: 36.5" value={musculo} onChange={(e) => setMusculo(e.target.value)} />

              {error && <p className="error">{error}</p>}

              <div className="modal-buttons">
                <button type="button" className="sec" onClick={() => setShowModal(false)}>Cancelar</button>
                <button type="submit" className="prim">Guardar medidas</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export function Rutina({ cliente, actualizar, editable, ejercicios }) {
  const rutina = ordenarRutina(cliente.rutina || []);
  const [dia, setDia] = useState(() => rutina.length > 0 ? rutina[0].dia : 'Lunes');
  const [ej, setEj] = useState(ejercicios[0]?.id || 1);
  const [series, setSeries] = useState(3);
  const [reps, setReps] = useState(12);
  const [abierto, setAbierto] = useState(-1);
  const [itemToDeleteIndex, setItemToDeleteIndex] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [nuevoDiaNombre, setNuevoDiaNombre] = useState('Lunes');

  const activeDia = rutina.find(r => r.dia === dia) ? dia : (rutina[0]?.dia || '');
  let actual = rutina.find(r => r.dia === activeDia) || null;
  let pos = rutina.findIndex(r => r.dia === activeDia);

  function copiar() {
    return rutina.map(r => ({ dia: r.dia, items: [...r.items] }));
  }

  function agregarDiaYEjercicio(e) {
    e.preventDefault();
    let c = copiar();
    let regDia = c.find(r => r.dia === nuevoDiaNombre);
    if (!regDia) {
      regDia = { dia: nuevoDiaNombre, items: [] };
      c.push(regDia);
      c = ordenarRutina(c);
    }
    const idx = c.findIndex(r => r.dia === nuevoDiaNombre);
    if (idx >= 0) {
      c[idx].items.push({ ej: Number(ej), series: Number(series), reps: Number(reps) });
    }
    actualizar(cliente.id, { rutina: c });
    setDia(nuevoDiaNombre);
    setShowAddModal(false);
  }

  function eliminarDia(nombreDia) {
    let c = copiar().filter(r => r.dia !== nombreDia);
    actualizar(cliente.id, { rutina: ordenarRutina(c) });
    if (c.length > 0) setDia(c[0].dia);
    else setDia('');
  }

  function quitar(indice) {
    let c = copiar();
    if (pos >= 0) {
      c[pos].items = c[pos].items.filter((_, k) => k !== indice);
      actualizar(cliente.id, { rutina: ordenarRutina(c) });
    }
  }

  const diasNombres = rutina.map(r => r.dia);
  const opcionesEj = ejercicios.map(e => (
    <option key={e.id} value={e.id}>{e.nombre} ({e.grupo})</option>
  ));

  const lista = [];
  if (actual) {
    for (let i = 0; i < actual.items.length; i++) {
      const it = actual.items[i];
      const info = buscarEjercicio(it.ej, ejercicios);
      if (!info) continue;
      lista.push(
        <div className="card" key={i}>
          <div className="fila" onClick={() => setAbierto(abierto === i ? -1 : i)} style={{ cursor: 'pointer' }}>
            <strong>{info.nombre}</strong>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span>{it.series} x {it.reps}</span>
              {editable && (
                <button
                  title="Eliminar ejercicio de la rutina"
                  onClick={(e) => { e.stopPropagation(); setItemToDeleteIndex(i); }}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '16px', padding: '2px', color: '#C0091E' }}
                >
                  🗑️
                </button>
              )}
            </div>
          </div>
          <small className="muted">{info.grupo}</small>
          {abierto === i && <p>{info.desc}</p>}
        </div>
      );
    }
  }

  return (
    <div>
      {rutina.length === 0 && <p className="muted">{editable ? 'Este cliente aún no tiene rutina. Usa el botón `+` para agregar un día y ejercicios.' : 'Tu entrenador aún no te asignó una rutina.'}</p>}
      {diasNombres.length > 0 && <Nav tabs={diasNombres} actual={activeDia} onCambiar={setDia} clase="subtabs" />}
      
      {editable && actual && (
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '8px' }}>
          <button className="link" style={{ fontSize: '13px', color: '#C0091E' }} onClick={() => eliminarDia(activeDia)}>
            Eliminar día {activeDia}
          </button>
        </div>
      )}

      {actual && actual.items.length === 0 && <p className="muted">Este día no tiene ejercicios todavía.</p>}
      {lista}

      {/* Floating Action Button for adding routine day/exercise */}
      {editable && (
        <button className="fab-btn" onClick={() => setShowAddModal(true)} title="Añadir ejercicio a rutina">
          +
        </button>
      )}

      {/* Modal: Añadir Ejercicio a Rutina */}
      {showAddModal && (
        <div className="modal-overlay">
          <div className="modal-card">
            <h3>Agregar ejercicio a rutina</h3>
            <form onSubmit={agregarDiaYEjercicio}>
              <label>Día de la semana</label>
              <select value={nuevoDiaNombre} onChange={(e) => setNuevoDiaNombre(e.target.value)}>
                {DIAS.map(d => <option key={d} value={d}>{d}</option>)}
              </select>

              <label>Ejercicio</label>
              <select value={ej} onChange={(e) => setEj(e.target.value)}>{opcionesEj}</select>

              <div className="trio">
                <div>
                  <label>Series</label>
                  <input type="number" min="1" value={series} onChange={(e) => setSeries(e.target.value)} />
                </div>
                <div>
                  <label>Reps</label>
                  <input type="number" min="1" value={reps} onChange={(e) => setReps(e.target.value)} />
                </div>
              </div>

              <div className="modal-buttons">
                <button type="button" className="sec" onClick={() => setShowAddModal(false)}>Cancelar</button>
                <button type="submit" className="prim">Agregar</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Advertencia Eliminar Ejercicio de Rutina */}
      {itemToDeleteIndex !== null && (
        <div className="modal-overlay">
          <div className="modal-card" style={{ textAlign: 'center' }}>
            <h3 style={{ color: '#C0091E' }}>¿Eliminar ejercicio?</h3>
            <p style={{ margin: '12px 0 20px', color: 'var(--marron-oscuro)' }}>
              ¿Estás seguro de que deseas eliminar este ejercicio de la rutina del cliente?
            </p>
            <div className="modal-buttons">
              <button type="button" className="sec" onClick={() => setItemToDeleteIndex(null)}>Cancelar</button>
              <button
                type="button"
                className="prim"
                style={{ background: '#C0091E' }}
                onClick={() => {
                  quitar(itemToDeleteIndex);
                  setItemToDeleteIndex(null);
                }}
              >
                Aceptar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function Recetas({ cliente, actualizar, editable, recetas, agregarReceta, actualizarReceta }) {
  const [tipo, setTipo] = useState('Desayuno');
  const [abierta, setAbierta] = useState(0);

  // Modal states for adding a new dish/recipe
  const [showAddModal, setShowAddModal] = useState(false);
  const [nombrePlato, setNombrePlato] = useState('');
  const [tipoPlato, setTipoPlato] = useState('Desayuno');
  const [ingredientesPlato, setIngredientesPlato] = useState('');
  const [pasosPlato, setPasosPlato] = useState('');
  const [errorPlato, setErrorPlato] = useState('');

  // Modal states for editing a recipe/dish
  const [editingReceta, setEditingReceta] = useState(null);
  const [editNombre, setEditNombre] = useState('');
  const [editTipo, setEditTipo] = useState('Desayuno');
  const [editIngredientes, setEditIngredientes] = useState('');
  const [editPasos, setEditPasos] = useState('');
  const [errorEdit, setErrorEdit] = useState('');

  // Normalize client plan: support array of recipe IDs per meal type
  const plan = cliente.plan || {};
  function getIdsPlatos(mealType) {
    const val = plan[mealType];
    if (Array.isArray(val)) return val;
    if (typeof val === 'number') return [val];
    return [];
  }

  function asignarPlato(rId) {
    const actuales = getIdsPlatos(tipo);
    if (!actuales.includes(rId)) {
      const nuevoPlan = { ...plan, [tipo]: [...actuales, rId] };
      actualizar(cliente.id, { plan: nuevoPlan });
    }
  }

  function quitarPlato(rId) {
    const actuales = getIdsPlatos(tipo);
    const nuevoPlan = { ...plan, [tipo]: actuales.filter(id => id !== rId) };
    actualizar(cliente.id, { plan: nuevoPlan });
  }

  function crearPlato(e) {
    e.preventDefault();
    if (!nombrePlato.trim() || !ingredientesPlato.trim()) {
      setErrorPlato('Escribe el nombre y al menos un ingrediente.');
      return;
    }
    const ingredientesArr = ingredientesPlato.split(',').map(s => s.trim()).filter(Boolean);
    const nuevaReceta = {
      id: Date.now(),
      nombre: nombrePlato.trim(),
      tipo: tipoPlato,
      ingredientes: ingredientesArr,
      pasos: pasosPlato.trim() || 'Preparar al gusto.'
    };
    if (agregarReceta) agregarReceta(nuevaReceta);
    
    // Also assign to client plan if it matches current selected tab type
    if (tipoPlato === tipo) {
      const actuales = getIdsPlatos(tipo);
      const nuevoPlan = { ...plan, [tipo]: [...actuales, nuevaReceta.id] };
      actualizar(cliente.id, { plan: nuevoPlan });
    }

    setNombrePlato('');
    setIngredientesPlato('');
    setPasosPlato('');
    setErrorPlato('');
    setShowAddModal(false);
  }

  function guardarEdicionPlato(e) {
    e.preventDefault();
    if (!editNombre.trim() || !editIngredientes.trim()) {
      setErrorEdit('Nombre e ingredientes son obligatorios.');
      return;
    }
    const ingredientesArr = editIngredientes.split(',').map(s => s.trim()).filter(Boolean);
    if (actualizarReceta) {
      actualizarReceta(editingReceta.id, {
        nombre: editNombre.trim(),
        tipo: editTipo,
        ingredientes: ingredientesArr,
        pasos: editPasos.trim()
      });
    }
    setEditingReceta(null);
    setErrorEdit('');
  }

  function abrirEdicionReceta(r, e) {
    e.stopPropagation();
    setEditingReceta(r);
    setEditNombre(r.nombre);
    setEditTipo(r.tipo || tipo);
    setEditIngredientes((r.ingredientes || []).join(', '));
    setEditPasos(r.pasos || '');
  }

  const recetasDeTipo = recetas.filter(r => r.tipo === tipo);
  const idsAsignados = getIdsPlatos(tipo);

  const lista = [];
  for (let i = 0; i < recetasDeTipo.length; i++) {
    const r = recetasDeTipo[i];
    const ingredientes = [];
    for (let k = 0; k < (r.ingredientes || []).length; k++) {
      ingredientes.push(<li key={k}>{r.ingredientes[k]}</li>);
    }
    const enPlan = idsAsignados.includes(r.id);
    lista.push(
      <div className="card" key={r.id}>
        <div className="fila" onClick={() => setAbierta(abierta === r.id ? 0 : r.id)} style={{ cursor: 'pointer' }}>
          <strong>{r.nombre}</strong>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            {enPlan && <span className="chip">En el plan</span>}
            {editable && (
              <button
                title="Editar plato"
                onClick={(e) => abrirEdicionReceta(r, e)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '15px', padding: '2px' }}
              >
                ✏️
              </button>
            )}
          </div>
        </div>
        {abierta === r.id && (
          <div style={{ marginTop: '8px' }}>
            <ul style={{ paddingLeft: '20px', margin: '4px 0' }}>{ingredientes}</ul>
            <p>{r.pasos}</p>
          </div>
        )}
        {editable && (
          <div style={{ marginTop: '8px', display: 'flex', gap: '8px' }}>
            {enPlan ? (
              <button className="sec" style={{ borderColor: '#C0091E', color: '#C0091E' }} onClick={() => quitarPlato(r.id)}>
                Quitar del plan
              </button>
            ) : (
              <button className="sec" onClick={() => asignarPlato(r.id)}>
                Asignar al plan
              </button>
            )}
          </div>
        )}
      </div>
    );
  }

  return (
    <div>
      <Nav tabs={COMIDAS} actual={tipo} onCambiar={setTipo} clase="subtabs" />
      {lista.length === 0 && <p className="muted">No hay platos registrados para {tipo}. Usa el botón flotante `+` para agregar uno nuevo.</p>}
      {lista}

      {/* Floating Action Button for adding dish */}
      {editable && (
        <button className="fab-btn" onClick={() => { setTipoPlato(tipo); setShowAddModal(true); }} title="Añadir nuevo plato">
          +
        </button>
      )}

      {/* Modal: Añadir Plato */}
      {showAddModal && (
        <div className="modal-overlay">
          <div className="modal-card">
            <h3>Añadir nuevo plato</h3>
            <form onSubmit={crearPlato}>
              <label>Tipo de comida</label>
              <select value={tipoPlato} onChange={(e) => setTipoPlato(e.target.value)}>
                {COMIDAS.map(c => <option key={c} value={c}>{c}</option>)}
              </select>

              <label>Nombre del plato</label>
              <input placeholder="Ej: Batido de proteína y plátano" value={nombrePlato} onChange={(e) => setNombrePlato(e.target.value)} />

              <label>Ingredientes (separados por coma)</label>
              <input placeholder="Ej: Proteína en polvo 30g, Plátano 1, Leche 250ml" value={ingredientesPlato} onChange={(e) => setIngredientesPlato(e.target.value)} />

              <label>Pasos de preparación</label>
              <textarea
                placeholder="Licuar todos los ingredientes..."
                value={pasosPlato}
                onChange={(e) => setPasosPlato(e.target.value)}
                style={{ width: '100%', padding: '10px', marginTop: '6px', borderRadius: '6px', border: '1px solid var(--gris-azulado)', font: 'inherit' }}
                rows="3"
              />

              {errorPlato && <p className="error">{errorPlato}</p>}

              <div className="modal-buttons">
                <button type="button" className="sec" onClick={() => setShowAddModal(false)}>Cancelar</button>
                <button type="submit" className="prim">Guardar plato</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Editar Plato */}
      {editingReceta && (
        <div className="modal-overlay">
          <div className="modal-card">
            <h3>Editar plato</h3>
            <form onSubmit={guardarEdicionPlato}>
              <label>Tipo de comida</label>
              <select value={editTipo} onChange={(e) => setEditTipo(e.target.value)}>
                {COMIDAS.map(c => <option key={c} value={c}>{c}</option>)}
              </select>

              <label>Nombre del plato</label>
              <input value={editNombre} onChange={(e) => setEditNombre(e.target.value)} />

              <label>Ingredientes (separados por coma)</label>
              <input value={editIngredientes} onChange={(e) => setEditIngredientes(e.target.value)} />

              <label>Pasos de preparación</label>
              <textarea
                value={editPasos}
                onChange={(e) => setEditPasos(e.target.value)}
                style={{ width: '100%', padding: '10px', marginTop: '6px', borderRadius: '6px', border: '1px solid var(--gris-azulado)', font: 'inherit' }}
                rows="3"
              />

              {errorEdit && <p className="error">{errorEdit}</p>}

              <div className="modal-buttons">
                <button type="button" className="sec" onClick={() => setEditingReceta(null)}>Cancelar</button>
                <button type="submit" className="prim">Guardar cambios</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
