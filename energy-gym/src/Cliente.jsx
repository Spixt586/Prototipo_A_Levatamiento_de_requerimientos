import { useState } from 'react';
import { Nav, Rutina, Progreso, Recetas } from './Secciones.jsx';

const TABS = ['Rutina', 'Progreso', 'Recetas'];

export default function Cliente({ cliente, actualizar, ejercicios, recetas }) {
  const [tab, setTab] = useState('Rutina');
  let contenido;
  if (tab === 'Rutina') contenido = <Rutina cliente={cliente} actualizar={actualizar} editable={false} ejercicios={ejercicios} />;
  else if (tab === 'Progreso') contenido = <Progreso cliente={cliente} actualizar={actualizar} />;
  else contenido = <Recetas cliente={cliente} actualizar={actualizar} editable={false} recetas={recetas} />;

  return (
    <>
      <main>
        <h2>Hola, {cliente.nombre}</h2>
        <p className="muted">{cliente.objetivo} · {cliente.dias || 3} días por semana</p>
        {contenido}
      </main>
      <Nav tabs={TABS} actual={tab} onCambiar={setTab} />
    </>
  );
}
