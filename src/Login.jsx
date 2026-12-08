import { useState } from 'react';

export default function Login({ onEntrar, clientes }) {
  const [rol, setRol] = useState('cliente');
  const [clientId, setClientId] = useState(clientes[0]?.id || 1);
  const [correo, setCorreo] = useState('hector@energygym.ec');
  const [clave, setClave] = useState('123456');
  const [error, setError] = useState('');

  function elegirRol(nuevo) {
    setRol(nuevo);
    if (nuevo === 'cliente') {
      const c = clientes.find(x => x.id === Number(clientId)) || clientes[0];
      setCorreo(c ? `${c.nombre.toLowerCase()}@energygym.ec` : 'hector@energygym.ec');
    } else {
      setCorreo('entrenador@energygym.ec');
    }
  }

  function cambiarCliente(id) {
    const numId = Number(id);
    setClientId(numId);
    const c = clientes.find(x => x.id === numId);
    if (c) {
      setCorreo(`${c.nombre.toLowerCase()}@energygym.ec`);
    }
  }

  function enviar(e) {
    e.preventDefault();
    if (!correo.includes('@') || clave.length < 4) {
      setError('Escribe un correo válido y una clave de mínimo 4 caracteres.');
      return;
    }
    onEntrar({ rol, clientId: Number(clientId), correo });
  }

  return (
    <div className="app login">
      <div className="logo grande">ENERGY<span>GYM</span></div>
      <p className="muted">Tu entrenamiento, tu progreso, tu plan de comidas.</p>
      <div className="subtabs">
        <button className={rol === 'cliente' ? 'activo' : ''} onClick={() => elegirRol('cliente')}>Soy cliente</button>
        <button className={rol === 'entrenador' ? 'activo' : ''} onClick={() => elegirRol('entrenador')}>Soy entrenador</button>
      </div>
      <form onSubmit={enviar}>
        {rol === 'cliente' && (
          <>
            <label>Seleccionar Cliente</label>
            <select value={clientId} onChange={(e) => cambiarCliente(e.target.value)}>
              {clientes.map(c => (
                <option key={c.id} value={c.id}>{c.nombre} - {c.objetivo}</option>
              ))}
            </select>
          </>
        )}
        <label>Correo</label>
        <input value={correo} onChange={(e) => setCorreo(e.target.value)} />
        <label>Clave</label>
        <input type="password" value={clave} onChange={(e) => setClave(e.target.value)} />
        {error && <p className="error">{error}</p>}
        <button className="prim" type="submit">Entrar</button>
      </form>
      <p className="muted" style={{ marginTop: '16px', fontSize: '13px' }}>Prototipo: sesión simulada con datos persistentes.</p>
    </div>
  );
}
