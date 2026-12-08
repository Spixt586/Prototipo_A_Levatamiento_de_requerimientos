import { useState } from 'react';

export default function Login({ onEntrar }) {
  const [rol, setRol] = useState('cliente');
  const [correo, setCorreo] = useState('hector@energygym.ec');
  const [clave, setClave] = useState('123456');
  const [error, setError] = useState('');

  function elegirRol(nuevo) {
    setRol(nuevo);
    if (nuevo === 'cliente') setCorreo('hector@energygym.ec');
    else setCorreo('entrenador@energygym.ec');
  }

  function enviar(e) {
    e.preventDefault();
    if (!correo.includes('@') || clave.length < 4) {
      setError('Escribe un correo válido y una clave de mínimo 4 caracteres.');
      return;
    }
    onEntrar({ rol });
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
        <label>Correo</label>
        <input value={correo} onChange={(e) => setCorreo(e.target.value)} />
        <label>Clave</label>
        <input type="password" value={clave} onChange={(e) => setClave(e.target.value)} />
        {error && <p className="error">{error}</p>}
        <button className="prim" type="submit">Entrar</button>
      </form>
      <p className="muted">Prototipo: la sesión es simulada y los datos son de ejemplo.</p>
    </div>
  );
}
