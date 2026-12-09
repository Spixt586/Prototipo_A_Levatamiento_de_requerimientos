import { useState } from 'react';

export default function Perfil({ sesion, cliente, onVolver, onSalir }) {
  const esEntrenador = sesion.rol === 'entrenador';

  // Trainer profile state
  const [trainerData, setTrainerData] = useState({
    nombre: 'Lic. Carlos Mendoza (Entrenador Principal)',
    cedula: '1724589632',
    tipoSangre: 'O+'
  });

  const [showEditModal, setShowEditModal] = useState(false);
  const [nombreEdit, setNombreEdit] = useState(trainerData.nombre);
  const [cedulaEdit, setCedulaEdit] = useState(trainerData.cedula);
  const [sangreEdit, setSangreEdit] = useState(trainerData.tipoSangre);

  const datosCliente = cliente ? {
    nombre: cliente.nombre + ' (Socio Energy Gym)',
    cedula: '1718923451',
    tipoSangre: 'A+',
    medidas: cliente.medidas || []
  } : null;

  const perfil = esEntrenador ? trainerData : datosCliente;
  const ultimaMedida = !esEntrenador && perfil.medidas.length > 0 ? perfil.medidas[perfil.medidas.length - 1] : null;
  const primeraMedida = !esEntrenador && perfil.medidas.length > 0 ? perfil.medidas[0] : null;

  function guardarPerfilEntrenador(e) {
    e.preventDefault();
    setTrainerData({
      nombre: nombreEdit.trim() || trainerData.nombre,
      cedula: cedulaEdit.trim() || trainerData.cedula,
      tipoSangre: sangreEdit.trim() || trainerData.tipoSangre
    });
    setShowEditModal(false);
  }

  return (
    <main style={{ paddingBottom: '30px' }}>
      <button className="link" onClick={onVolver} style={{ marginBottom: '12px' }}>← Volver al menú</button>
      <h2>Mi Perfil</h2>
      <p className="muted">Información de cuenta y datos personales.</p>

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
        <strong>Datos Personales</strong>
        <div style={{ marginTop: '10px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div className="fila item">
            <span className="muted">Número de cédula</span>
            <strong>{perfil.cedula}</strong>
          </div>
          <div className="fila item">
            <span className="muted">Tipo de sangre</span>
            <strong>{perfil.tipoSangre}</strong>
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
          <button className="sec" onClick={() => setShowEditModal(true)}>Editar perfil</button>
        )}
        <button className="prim" style={{ background: '#C0091E' }} onClick={onSalir}>Cerrar sesión</button>
      </div>

      {/* Modal: Editar Perfil de Entrenador */}
      {showEditModal && (
        <div className="modal-overlay">
          <div className="modal-card">
            <h3>Editar perfil</h3>
            <form onSubmit={guardarPerfilEntrenador}>
              <label>Nombre y Apellidos</label>
              <input value={nombreEdit} onChange={(e) => setNombreEdit(e.target.value)} />

              <label>Número de cédula</label>
              <input value={cedulaEdit} onChange={(e) => setCedulaEdit(e.target.value)} />

              <label>Tipo de sangre</label>
              <input value={sangreEdit} onChange={(e) => setSangreEdit(e.target.value)} />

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
