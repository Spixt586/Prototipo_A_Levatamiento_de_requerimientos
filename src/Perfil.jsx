import { useState, useEffect } from 'react';

const TIPOS_SANGRE = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

export default function Perfil({ sesion, cliente, onVolver, onSalir }) {
  const esEntrenador = sesion.rol === 'entrenador';

  // Trainer profile state persisted in localStorage with robust hardcoded fallback
  const [trainerData, setTrainerData] = useState(() => {
    const defaultTrainer = {
      nombre: 'Lic. Carlos Mendoza (Entrenador Principal)',
      edad: 38,
      cedula: '1724589632',
      tipoSangre: 'O+',
      telefono: '0999887766',
      telefonoEmergencia: '0988776655',
      parentescoEmergencia: 'Familiar (Hermana)',
      enfermedades: 'Ninguna',
      alergiasMedicamentos: 'Ninguna',
      alergiasComidas: 'Ninguna',
      lesiones: 'Rodilla derecha - Meniscectomía antigua (recuperada)'
    };
    const saved = localStorage.getItem('energy_gym_trainer_profile');
    if (!saved) return defaultTrainer;
    try {
      const parsed = JSON.parse(saved);
      return { ...defaultTrainer, ...parsed };
    } catch {
      return defaultTrainer;
    }
  });

  useEffect(() => {
    if (esEntrenador) {
      localStorage.setItem('energy_gym_trainer_profile', JSON.stringify(trainerData));
    }
  }, [trainerData, esEntrenador]);

  const [showEditModal, setShowEditModal] = useState(false);
  const [nombreEdit, setNombreEdit] = useState(trainerData.nombre);
  const [edadEdit, setEdadEdit] = useState(trainerData.edad);
  const [cedulaEdit, setCedulaEdit] = useState(trainerData.cedula);
  const [sangreEdit, setSangreEdit] = useState(trainerData.tipoSangre);
  const [telefonoEdit, setTelefonoEdit] = useState(trainerData.telefono);
  const [telEmergenciaEdit, setTelEmergenciaEdit] = useState(trainerData.telefonoEmergencia);
  const [parentescoEdit, setParentescoEdit] = useState(trainerData.parentescoEmergencia);
  const [enfermedadesEdit, setEnfermedadesEdit] = useState(trainerData.enfermedades);
  const [alergiasMedEdit, setAlergiasMedEdit] = useState(trainerData.alergiasMedicamentos);
  const [alergiasComEdit, setAlergiasComEdit] = useState(trainerData.alergiasComidas);
  const [lesionesEdit, setLesionesEdit] = useState(trainerData.lesiones);

  const datosCliente = cliente ? {
    nombre: cliente.nombre + ' (Socio Energy Gym)',
    edad: cliente.edad || 25,
    cedula: cliente.cedula || '1718923451',
    tipoSangre: cliente.tipoSangre || 'A+',
    telefono: cliente.telefono || 'N/A',
    telefonoEmergencia: cliente.telefonoEmergencia || 'N/A',
    parentescoEmergencia: cliente.parentescoEmergencia || 'Familiar',
    enfermedades: cliente.enfermedades || 'Ninguna',
    alergiasMedicamentos: cliente.alergiasMedicamentos || 'Ninguna',
    alergiasComidas: cliente.alergiasComidas || 'Ninguna',
    lesiones: cliente.lesiones || 'Ninguna',
    medidas: cliente.medidas || []
  } : null;

  const perfil = esEntrenador ? trainerData : datosCliente;
  const ultimaMedida = !esEntrenador && perfil.medidas.length > 0 ? perfil.medidas[perfil.medidas.length - 1] : null;
  const primeraMedida = !esEntrenador && perfil.medidas.length > 0 ? perfil.medidas[0] : null;

  function guardarPerfilEntrenador(e) {
    e.preventDefault();
    setTrainerData({
      nombre: nombreEdit.trim() || trainerData.nombre,
      edad: Number(edadEdit) || trainerData.edad,
      cedula: cedulaEdit.trim() || trainerData.cedula,
      tipoSangre: sangreEdit,
      telefono: telefonoEdit.trim() || 'N/A',
      telefonoEmergencia: telEmergenciaEdit.trim() || 'N/A',
      parentescoEmergencia: parentescoEdit.trim() || 'Familiar',
      enfermedades: enfermedadesEdit.trim() || 'Ninguna',
      alergiasMedicamentos: alergiasMedEdit.trim() || 'Ninguna',
      alergiasComidas: alergiasComEdit.trim() || 'Ninguna',
      lesiones: lesionesEdit.trim() || 'Ninguna'
    });
    setShowEditModal(false);
  }

  return (
    <main style={{ paddingBottom: '30px' }}>
      <button className="link" onClick={onVolver} style={{ marginBottom: '12px' }}>← Volver al menú</button>
      <h2>Mi Perfil</h2>
      <p className="muted">Información de cuenta, contacto y datos médicos.</p>

      <div className="card" style={{ textAlign: 'center', padding: '20px' }}>
        <div style={{
          width: '90px',
          height: '90px',
          borderRadius: '50%',
          backgroundColor: 'var(--gris-azulado)',
          margin: '0 auto 12px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '36px',
          color: 'var(--marron-oscuro)',
          border: '3px solid var(--rojo)'
        }}>
          👤
        </div>
        <h3 style={{ margin: '4px 0' }}>{perfil.nombre}</h3>
        <p className="muted" style={{ textTransform: 'capitalize' }}>Rol: {sesion.rol}</p>
      </div>

      <div className="card">
        <strong>Datos Personales, Contacto y Médicos</strong>
        <div style={{ marginTop: '10px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div className="fila item">
            <span className="muted">Edad</span>
            <strong>{perfil.edad} años</strong>
          </div>
          <div className="fila item">
            <span className="muted">Número de cédula</span>
            <strong>{perfil.cedula}</strong>
          </div>
          <div className="fila item">
            <span className="muted">Tipo de sangre</span>
            <strong>{perfil.tipoSangre}</strong>
          </div>
          <div className="fila item">
            <span className="muted">Teléfono propio</span>
            <strong>{perfil.telefono}</strong>
          </div>
          <div className="fila item">
            <span className="muted">Teléfono de emergencia</span>
            <strong>{perfil.telefonoEmergencia} ({perfil.parentescoEmergencia})</strong>
          </div>
          <div className="fila item">
            <span className="muted">Enfermedades</span>
            <strong>{perfil.enfermedades}</strong>
          </div>
          <div className="fila item">
            <span className="muted">Alergias (medicamentos)</span>
            <strong>{perfil.alergiasMedicamentos}</strong>
          </div>
          <div className="fila item">
            <span className="muted">Alergias (comidas)</span>
            <strong>{perfil.alergiasComidas}</strong>
          </div>
          <div className="fila item">
            <span className="muted">Lesiones previas</span>
            <strong>{perfil.lesiones}</strong>
          </div>
        </div>
      </div>

      {!esEntrenador && perfil && (
        <div className="card">
          <strong>Resumen de Progreso</strong>
          <div style={{ marginTop: '10px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div className="fila item">
              <span className="muted">Último peso registrado</span>
              <strong>{ultimaMedida ? `${ultimaMedida.peso} kg (${ultimaMedida.fecha})` : 'Sin registros'}</strong>
            </div>
            <div className="fila item">
              <span className="muted">Último % Grasa</span>
              <strong>{ultimaMedida ? `${ultimaMedida.grasa}%` : 'N/A'}</strong>
            </div>
            <div className="fila item">
              <span className="muted">Último % Músculo</span>
              <strong>{ultimaMedida ? `${ultimaMedida.musculo}%` : 'N/A'}</strong>
            </div>
            <div className="fila item">
              <span className="muted">Peso inicial</span>
              <strong>{primeraMedida ? `${primeraMedida.peso} kg (${primeraMedida.fecha})` : 'N/A'}</strong>
            </div>
          </div>
        </div>
      )}

      <div style={{ marginTop: '24px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {esEntrenador && (
          <button className="sec" onClick={() => {
            setNombreEdit(trainerData.nombre);
            setEdadEdit(trainerData.edad);
            setCedulaEdit(trainerData.cedula);
            setSangreEdit(trainerData.tipoSangre);
            setTelefonoEdit(trainerData.telefono);
            setTelEmergenciaEdit(trainerData.telefonoEmergencia);
            setParentescoEdit(trainerData.parentescoEmergencia);
            setEnfermedadesEdit(trainerData.enfermedades);
            setAlergiasMedEdit(trainerData.alergiasMedicamentos);
            setAlergiasComEdit(trainerData.alergiasComidas);
            setLesionesEdit(trainerData.lesiones);
            setShowEditModal(true);
          }}>Editar perfil</button>
        )}
        <button className="prim" style={{ background: '#C0091E' }} onClick={onSalir}>Cerrar sesión</button>
      </div>

      {/* Modal: Editar Perfil de Entrenador */}
      {showEditModal && (
        <div className="modal-overlay">
          <div className="modal-card">
            <h3>Editar perfil de entrenador</h3>
            <form onSubmit={guardarPerfilEntrenador}>
              <label>Nombre y Apellidos</label>
              <input value={nombreEdit} onChange={(e) => setNombreEdit(e.target.value)} />

              <label>Edad</label>
              <input type="number" min="18" max="90" value={edadEdit} onChange={(e) => setEdadEdit(e.target.value)} />

              <label>Número de cédula</label>
              <input value={cedulaEdit} onChange={(e) => setCedulaEdit(e.target.value)} />

              <label>Tipo de sangre</label>
              <select value={sangreEdit} onChange={(e) => setSangreEdit(e.target.value)}>
                {TIPOS_SANGRE.map(ts => <option key={ts} value={ts}>{ts}</option>)}
              </select>

              <label>Teléfono propio</label>
              <input value={telefonoEdit} onChange={(e) => setTelefonoEdit(e.target.value)} />

              <label>Teléfono de emergencia</label>
              <input value={telEmergenciaEdit} onChange={(e) => setTelEmergenciaEdit(e.target.value)} />

              <label>Parentesco del contacto de emergencia</label>
              <input value={parentescoEdit} onChange={(e) => setParentescoEdit(e.target.value)} />

              <label>Enfermedades</label>
              <input value={enfermedadesEdit} onChange={(e) => setEnfermedadesEdit(e.target.value)} />

              <label>Alergias a medicamentos</label>
              <input value={alergiasMedEdit} onChange={(e) => setAlergiasMedEdit(e.target.value)} />

              <label>Alergias a comidas</label>
              <input value={alergiasComEdit} onChange={(e) => setAlergiasComEdit(e.target.value)} />

              <label>Lesiones previas</label>
              <input value={lesionesEdit} onChange={(e) => setLesionesEdit(e.target.value)} />

              <div className="modal-buttons">
                <button type="button" className="sec" onClick={() => setShowEditModal(false)}>Cancelar</button>
                <button type="submit" className="prim">Guardar cambios</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}
