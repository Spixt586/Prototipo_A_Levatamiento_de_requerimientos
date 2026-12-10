import { useState } from 'react';
import { Nav, Rutina, Progreso, Recetas } from './Secciones.jsx';

const TABS = ['Clientes', 'Catálogo'];
const SUBS = ['Progreso', 'Rutina', 'Nutrición'];
const TIPOS_SANGRE = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

export default function Entrenador({ clientes, actualizar, agregar, eliminar, ejercicios, agregarEjercicio, actualizarEjercicio, recetas, agregarReceta, actualizarReceta }) {
  const [tab, setTab] = useState('Clientes');
  const [sel, setSel] = useState(0);
  const [sub, setSub] = useState('Progreso');

  // Modal visibility states
  const [showAddClientModal, setShowAddClientModal] = useState(false);
  const [showAddExerciseModal, setShowAddExerciseModal] = useState(false);
  const [editingClient, setEditingClient] = useState(null);
  const [deletingClient, setDeletingClient] = useState(null);
  const [editingEjercicio, setEditingEjercicio] = useState(null);

  // Form states for new client (pre-filled with hardcoded datos quemados)
  const [nombre, setNombre] = useState('Esteban Morales');
  const [genero, setGenero] = useState('Masculino');
  const [edad, setEdad] = useState(27);
  const [cedula, setCedula] = useState('1745678912');
  const [tipoSangre, setTipoSangre] = useState('O+');
  const [telefono, setTelefono] = useState('0995554433');
  const [telefonoEmergencia, setTelefonoEmergencia] = useState('0988899900');
  const [parentescoEmergencia, setParentescoEmergencia] = useState('Padre');
  const [enfermedades, setEnfermedades] = useState('Ninguna');
  const [alergiasMed, setAlergiasMed] = useState('Ninguna');
  const [alergiasCom, setAlergiasCom] = useState('Ninguna');
  const [lesiones, setLesiones] = useState('Ninguna');
  const [nivel, setNivel] = useState('Principiante');
  const [objetivo, setObjetivo] = useState('Bajar de peso');
  const [dias, setDias] = useState(3);
  const [errorCliente, setErrorCliente] = useState('');

  // Form states for editing client
  const [editNombre, setEditNombre] = useState('');
  const [editGenero, setEditGenero] = useState('Masculino');
  const [editEdad, setEditEdad] = useState(25);
  const [editCedula, setEditCedula] = useState('');
  const [editTipoSangre, setEditTipoSangre] = useState('O+');
  const [editTelefono, setEditTelefono] = useState('');
  const [editTelefonoEmergencia, setEditTelefonoEmergencia] = useState('');
  const [editParentescoEmergencia, setEditParentescoEmergencia] = useState('');
  const [editEnfermedades, setEditEnfermedades] = useState('');
  const [editAlergiasMed, setEditAlergiasMed] = useState('');
  const [editAlergiasCom, setEditAlergiasCom] = useState('');
  const [editLesiones, setEditLesiones] = useState('');
  const [editObjetivo, setEditObjetivo] = useState('');
  const [errorEditClient, setErrorEditClient] = useState('');

  // Form states for new exercise in catalog
  const [nombreEj, setNombreEj] = useState('');
  const [grupoEj, setGrupoEj] = useState('Piernas');
  const [descEj, setDescEj] = useState('');
  const [errorEj, setErrorEj] = useState('');

  // Form states for editing exercise in catalog
  const [editNombreEj, setEditNombreEj] = useState('');
  const [editGrupoEj, setEditGrupoEj] = useState('Piernas');
  const [editDescEj, setEditDescEj] = useState('');
  const [errorEditEj, setErrorEditEj] = useState('');

  function crearCliente(e) {
    e.preventDefault();
    if (!nombre.trim() || !objetivo.trim() || !cedula.trim()) {
      setErrorCliente('Completa el nombre, cédula y el objetivo del cliente.');
      return;
    }
    const nuevoCli = {
      id: Date.now(),
      nombre: nombre.trim(),
      genero,
      edad: Number(edad) || 27,
      cedula: cedula.trim(),
      tipoSangre,
      telefono: telefono.trim() || '0995554433',
      telefonoEmergencia: telefonoEmergencia.trim() || '0988899900',
      parentescoEmergencia: parentescoEmergencia.trim() || 'Padre',
      enfermedades: enfermedades.trim() || 'Ninguna',
      alergiasMedicamentos: alergiasMed.trim() || 'Ninguna',
      alergiasComidas: alergiasCom.trim() || 'Ninguna',
      lesiones: lesiones.trim() || 'Ninguna',
      nivel,
      objetivo: objetivo.trim(),
      dias: Number(dias),
      rutina: [],
      plan: {},
      medidas: []
    };
    agregar(nuevoCli);
    setNombre('Esteban Morales');
    setCedula('1745678912');
    setTelefono('0995554433');
    setTelefonoEmergencia('0988899900');
    setParentescoEmergencia('Padre');
    setEnfermedades('Ninguna');
    setAlergiasMed('Ninguna');
    setAlergiasCom('Ninguna');
    setLesiones('Ninguna');
    setObjetivo('Bajar de peso');
    setErrorCliente('');
    setShowAddClientModal(false);
  }

  function guardarEdicionCliente(e) {
    e.preventDefault();
    if (!editNombre.trim() || !editObjetivo.trim()) {
      setErrorEditClient('Nombre y objetivo son obligatorios.');
      return;
    }
    actualizar(editingClient.id, {
      nombre: editNombre.trim(),
      genero: editGenero,
      edad: Number(editEdad) || 25,
      cedula: editCedula.trim(),
      tipoSangre: editTipoSangre,
      telefono: editTelefono.trim(),
      telefonoEmergencia: editTelefonoEmergencia.trim(),
      parentescoEmergencia: editParentescoEmergencia.trim(),
      enfermedades: editEnfermedades.trim(),
      alergiasMedicamentos: editAlergiasMed.trim(),
      alergiasComidas: editAlergiasCom.trim(),
      lesiones: editLesiones.trim(),
      objetivo: editObjetivo.trim()
    });
    setEditingClient(null);
    setErrorEditClient('');
  }

  function confirmarEliminacion() {
    if (deletingClient) {
      eliminar(deletingClient.id);
      if (sel === deletingClient.id) setSel(0);
      setDeletingClient(null);
      setEditingClient(null);
    }
  }

  function abrirEdicion(c, e) {
    e.stopPropagation();
    setEditingClient(c);
    setEditNombre(c.nombre);
    setEditGenero(c.genero || 'Masculino');
    setEditEdad(c.edad || 25);
    setEditCedula(c.cedula || '');
    setEditTipoSangre(c.tipoSangre || 'O+');
    setEditTelefono(c.telefono || '');
    setEditTelefonoEmergencia(c.telefonoEmergencia || '');
    setEditParentescoEmergencia(c.parentescoEmergencia || '');
    setEditEnfermedades(c.enfermedades || 'Ninguna');
    setEditAlergiasMed(c.alergiasMedicamentos || 'Ninguna');
    setEditAlergiasCom(c.alergiasComidas || 'Ninguna');
    setEditLesiones(c.lesiones || 'Ninguna');
    setEditObjetivo(c.objetivo);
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
    setGrupoEj('Piernas');
    setDescEj('');
    setErrorEj('');
    setShowAddExerciseModal(false);
  }

  function abrirEdicionEjercicio(ej, e) {
    e.stopPropagation();
    setEditingEjercicio(ej);
    setEditNombreEj(ej.nombre);
    setEditGrupoEj(ej.grupo);
    setEditDescEj(ej.desc);
  }

  function guardarEdicionEjercicio(e) {
    e.preventDefault();
    if (!editNombreEj.trim() || !editDescEj.trim()) {
      setErrorEditEj('Nombre y descripción son obligatorios.');
      return;
    }
    actualizarEjercicio(editingEjercicio.id, {
      nombre: editNombreEj.trim(),
      grupo: editGrupoEj,
      desc: editDescEj.trim()
    });
    setEditingEjercicio(null);
    setErrorEditEj('');
  }

  let cliente = null;
  for (let i = 0; i < clientes.length; i++) {
    if (clientes[i].id === sel) cliente = clientes[i];
  }

  if (cliente) {
    let contenido;
    if (sub === 'Progreso') contenido = <Progreso cliente={cliente} actualizar={actualizar} />;
    else if (sub === 'Rutina') contenido = <Rutina cliente={cliente} actualizar={actualizar} editable={true} ejercicios={ejercicios} />;
    else contenido = <Recetas cliente={cliente} actualizar={actualizar} editable={true} recetas={recetas} agregarReceta={agregarReceta} actualizarReceta={actualizarReceta} />;

    return (
      <main>
        <button className="link" onClick={() => setSel(0)} style={{ marginBottom: '8px' }}>← Volver a clientes</button>
        <h2>{cliente.nombre}</h2>
        <p className="muted">{cliente.genero || 'N/A'} · {cliente.edad ? `${cliente.edad} años · ` : ''}Telf: {cliente.telefono || 'N/A'} · Sangre: {cliente.tipoSangre || 'N/A'}</p>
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
        <div className="fila">
          <div>
            <strong>{c.nombre}</strong> <span className="muted" style={{ fontSize: '12px' }}>({c.genero || 'N/A'}, {c.edad || '?'} años)</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span>{cambio}</span>
            <button
              title="Editar cliente"
              onClick={(e) => abrirEdicion(c, e)}
              style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '16px', padding: '4px' }}
            >
              ✏️
            </button>
          </div>
        </div>
        <small className="muted">Telf: {c.telefono || 'N/A'} · Cédula: {c.cedula || 'N/A'} · Emergencia: {c.telefonoEmergencia || 'N/A'} ({c.parentescoEmergencia || 'Familiar'})</small>
      </div>
    );
  }

  const catalogo = [];
  for (let i = 0; i < ejercicios.length; i++) {
    const ej = ejercicios[i];
    catalogo.push(
      <div className="card" key={ej.id}>
        <div className="fila">
          <strong>{ej.nombre}</strong>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span className="chip">{ej.grupo}</span>
            <button
              title="Editar ejercicio"
              onClick={(e) => abrirEdicionEjercicio(ej, e)}
              style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '15px', padding: '2px' }}
            >
              ✏️
            </button>
          </div>
        </div>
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

            {/* Floating Action Button for adding client */}
            <button className="fab-btn" onClick={() => setShowAddClientModal(true)} title="Registrar nuevo cliente">
              +
            </button>
          </div>
        )}

        {tab === 'Catálogo' && (
          <div>
            <h2>Catálogo de ejercicios</h2>
            <p className="muted">Ejercicios disponibles para asignar en rutinas.</p>
            {catalogo}

            {/* Floating Action Button for adding exercise */}
            <button className="fab-btn" onClick={() => setShowAddExerciseModal(true)} title="Agregar nuevo ejercicio">
              +
            </button>
          </div>
        )}
      </main>

      {/* Modal: Registrar Cliente */}
      {showAddClientModal && (
        <div className="modal-overlay">
          <div className="modal-card">
            <h3>Registrar nuevo cliente</h3>
            <form onSubmit={crearCliente}>
              <label>Nombre y Apellidos</label>
              <input placeholder="Ej: Carlos Pérez" value={nombre} onChange={(e) => setNombre(e.target.value)} />
              
              <label>Género</label>
              <select value={genero} onChange={(e) => setGenero(e.target.value)}>
                <option value="Masculino">Masculino</option>
                <option value="Femenino">Femenino</option>
                <option value="Otro">Otro</option>
              </select>

              <label>Edad</label>
              <input type="number" min="10" max="100" value={edad} onChange={(e) => setEdad(e.target.value)} />

              <label>Número de cédula</label>
              <input placeholder="Ej: 1712345678" value={cedula} onChange={(e) => setCedula(e.target.value)} />

              <label>Tipo de sangre</label>
              <select value={tipoSangre} onChange={(e) => setTipoSangre(e.target.value)}>
                {TIPOS_SANGRE.map(ts => <option key={ts} value={ts}>{ts}</option>)}
              </select>

              <label>Número de teléfono propio</label>
              <input placeholder="Ej: 0991234567" value={telefono} onChange={(e) => setTelefono(e.target.value)} />

              <label>Número de teléfono de emergencia</label>
              <input placeholder="Ej: 0987654321" value={telefonoEmergencia} onChange={(e) => setTelefonoEmergencia(e.target.value)} />

              <label>Parentesco del contacto de emergencia</label>
              <input placeholder="Ej: Padre, Madre, Cónyuge, Hermano/a" value={parentescoEmergencia} onChange={(e) => setParentescoEmergencia(e.target.value)} />

              <label>Enfermedades (Diabetes, Hipotiroidismo, etc.)</label>
              <input placeholder="Ej: Hipotiroidismo controlado" value={enfermedades} onChange={(e) => setEnfermedades(e.target.value)} />

              <label>Alergias a medicamentos</label>
              <input placeholder="Ej: Penicilina, Ibuprofeno" value={alergiasMed} onChange={(e) => setAlergiasMed(e.target.value)} />

              <label>Alergias a comidas</label>
              <input placeholder="Ej: Mariscos, Frutos secos, Lácteos" value={alergiasCom} onChange={(e) => setAlergiasCom(e.target.value)} />

              <label>Lesiones previas (Zona y tipo: luxaciones, fracturas, etc.)</label>
              <input placeholder="Ej: Rodilla derecha - Rotura parcial de ligamento" value={lesiones} onChange={(e) => setLesiones(e.target.value)} />

              <label>Nivel</label>
              <select value={nivel} onChange={(e) => setNivel(e.target.value)}>
                <option>Principiante</option>
                <option>Intermedio</option>
                <option>Avanzado</option>
              </select>

              <label>Objetivo</label>
              <input placeholder="Ej: Bajar de peso, Ganar músculo" value={objetivo} onChange={(e) => setObjetivo(e.target.value)} />

              <label>Días por semana</label>
              <input type="number" min="1" max="7" value={dias} onChange={(e) => setDias(e.target.value)} />

              {errorCliente && <p className="error">{errorCliente}</p>}

              <div className="modal-buttons">
                <button type="button" className="sec" onClick={() => setShowAddClientModal(false)}>Cancelar</button>
                <button type="submit" className="prim">Guardar</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Agregar Ejercicio al Catálogo */}
      {showAddExerciseModal && (
        <div className="modal-overlay">
          <div className="modal-card">
            <h3>Agregar ejercicio al catálogo</h3>
            <form onSubmit={crearEjercicioCatalogo}>
              <label>Nombre del ejercicio</label>
              <input placeholder="Ej: Zancadas búlgaras" value={nombreEj} onChange={(e) => setNombreEj(e.target.value)} />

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

              <label>Descripción / Técnica</label>
              <textarea
                placeholder="Explica cómo realizar el ejercicio..."
                value={descEj}
                onChange={(e) => setDescEj(e.target.value)}
                style={{ width: '100%', padding: '10px', marginTop: '6px', borderRadius: '6px', border: '1px solid var(--gris-azulado)', font: 'inherit' }}
                rows="3"
              />

              {errorEj && <p className="error">{errorEj}</p>}

              <div className="modal-buttons">
                <button type="button" className="sec" onClick={() => setShowAddExerciseModal(false)}>Cancelar</button>
                <button type="submit" className="prim">Guardar</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Editar Ejercicio del Catálogo */}
      {editingEjercicio && (
        <div className="modal-overlay">
          <div className="modal-card">
            <h3>Editar ejercicio</h3>
            <form onSubmit={guardarEdicionEjercicio}>
              <label>Nombre del ejercicio</label>
              <input value={editNombreEj} onChange={(e) => setEditNombreEj(e.target.value)} />

              <label>Grupo muscular</label>
              <select value={editGrupoEj} onChange={(e) => setEditGrupoEj(e.target.value)}>
                <option>Piernas</option>
                <option>Pecho</option>
                <option>Espalda</option>
                <option>Core</option>
                <option>Cardio</option>
                <option>Hombros</option>
                <option>Brazos</option>
                <option>Otros</option>
              </select>

              <label>Descripción / Técnica</label>
              <textarea
                value={editDescEj}
                onChange={(e) => setEditDescEj(e.target.value)}
                style={{ width: '100%', padding: '10px', marginTop: '6px', borderRadius: '6px', border: '1px solid var(--gris-azulado)', font: 'inherit' }}
                rows="3"
              />

              {errorEditEj && <p className="error">{errorEditEj}</p>}

              <div className="modal-buttons">
                <button type="button" className="sec" onClick={() => setEditingEjercicio(null)}>Cancelar</button>
                <button type="submit" className="prim">Guardar cambios</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Editar Cliente */}
      {editingClient && !deletingClient && (
        <div className="modal-overlay">
          <div className="modal-card">
            <h3>Editar cliente</h3>
            <form onSubmit={guardarEdicionCliente}>
              <label>Nombre del cliente</label>
              <input value={editNombre} onChange={(e) => setEditNombre(e.target.value)} />

              <label>Género</label>
              <select value={editGenero} onChange={(e) => setEditGenero(e.target.value)}>
                <option value="Masculino">Masculino</option>
                <option value="Femenino">Femenino</option>
                <option value="Otro">Otro</option>
              </select>

              <label>Edad</label>
              <input type="number" min="10" max="100" value={editEdad} onChange={(e) => setEditEdad(e.target.value)} />

              <label>Número de cédula</label>
              <input value={editCedula} onChange={(e) => setEditCedula(e.target.value)} />

              <label>Tipo de sangre</label>
              <select value={editTipoSangre} onChange={(e) => setEditTipoSangre(e.target.value)}>
                {TIPOS_SANGRE.map(ts => <option key={ts} value={ts}>{ts}</option>)}
              </select>

              <label>Número de teléfono propio</label>
              <input value={editTelefono} onChange={(e) => setEditTelefono(e.target.value)} />

              <label>Número de teléfono de emergencia</label>
              <input value={editTelefonoEmergencia} onChange={(e) => setEditTelefonoEmergencia(e.target.value)} />

              <label>Parentesco del contacto de emergencia</label>
              <input value={editParentescoEmergencia} onChange={(e) => setEditParentescoEmergencia(e.target.value)} />

              <label>Enfermedades</label>
              <input value={editEnfermedades} onChange={(e) => setEditEnfermedades(e.target.value)} />

              <label>Alergias a medicamentos</label>
              <input value={editAlergiasMed} onChange={(e) => setEditAlergiasMed(e.target.value)} />

              <label>Alergias a comidas</label>
              <input value={editAlergiasCom} onChange={(e) => setEditAlergiasCom(e.target.value)} />

              <label>Lesiones previas</label>
              <input value={editLesiones} onChange={(e) => setEditLesiones(e.target.value)} />

              <label>Objetivo</label>
              <input value={editObjetivo} onChange={(e) => setEditObjetivo(e.target.value)} />

              {errorEditClient && <p className="error">{errorEditClient}</p>}

              <div style={{ marginTop: '14px' }}>
                <button
                  type="button"
                  className="sec"
                  style={{ width: '100%', borderColor: '#C0091E', color: '#C0091E', marginBottom: '8px' }}
                  onClick={() => setDeletingClient(editingClient)}
                >
                  [ × ] Eliminar cliente
                </button>
              </div>

              <div className="modal-buttons">
                <button type="button" className="sec" onClick={() => setEditingClient(null)}>Cancelar</button>
                <button type="submit" className="prim">Guardar cambios</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Advertencia Eliminar Cliente */}
      {deletingClient && (
        <div className="modal-overlay">
          <div className="modal-card" style={{ textAlign: 'center' }}>
            <h3 style={{ color: '#C0091E' }}>¿Eliminar cliente?</h3>
            <p style={{ margin: '12px 0 20px', color: 'var(--marron-oscuro)' }}>
              Estás a punto de eliminar a <strong>{deletingClient.nombre}</strong>. Esta acción eliminará su rutina, plan de comidas y medidas de progreso de forma permanente.
            </p>
            <div className="modal-buttons">
              <button type="button" className="sec" onClick={() => setDeletingClient(null)}>Cancelar</button>
              <button
                type="button"
                className="prim"
                style={{ background: '#C0091E' }}
                onClick={confirmarEliminacion}
              >
                Aceptar
              </button>
            </div>
          </div>
        </div>
      )}

      <Nav tabs={TABS} actual={tab} onCambiar={setNavTab => setTab(setNavTab)} />
    </>
  );
}
