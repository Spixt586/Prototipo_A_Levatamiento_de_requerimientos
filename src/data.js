// Datos de ejemplo del prototipo. No hay base de datos ni API.
export const ejercicios = [
  { id: 1, nombre: 'Sentadilla', grupo: 'Piernas', desc: 'Baja la cadera con la espalda recta y sube empujando con los talones.' },
  { id: 2, nombre: 'Press de banca', grupo: 'Pecho', desc: 'Empuja la barra desde el pecho hasta extender los brazos.' },
  { id: 3, nombre: 'Remo con mancuerna', grupo: 'Espalda', desc: 'Tira la mancuerna hacia la cadera con el torso estable.' },
  { id: 4, nombre: 'Plancha', grupo: 'Core', desc: 'Mantén el cuerpo recto apoyado en antebrazos y puntas de los pies.' },
  { id: 5, nombre: 'Zancadas', grupo: 'Piernas', desc: 'Da un paso largo y baja la rodilla trasera hacia el suelo.' },
  { id: 6, nombre: 'Caminata en cinta', grupo: 'Cardio', desc: 'Camina a ritmo moderado con una inclinación suave.' },
  { id: 7, nombre: 'Press militar', grupo: 'Hombros', desc: 'Empuja las mancuernas sobre la cabeza sin arquear la espalda.' },
  { id: 8, nombre: 'Curl de bíceps', grupo: 'Brazos', desc: 'Sube las mancuernas flexionando los codos sin balancear el cuerpo.' },
];

export const recetas = [
  { id: 1, nombre: 'Avena con frutas', tipo: 'Desayuno', ingredientes: ['Avena 50 g', 'Leche descremada 200 ml', 'Fresas y banano'], pasos: 'Cocina la avena en la leche durante 5 minutos y agrega la fruta picada.' },
  { id: 2, nombre: 'Tortilla de claras', tipo: 'Desayuno', ingredientes: ['4 claras de huevo', 'Espinaca', '1 tostada integral'], pasos: 'Bate las claras, cocínalas con la espinaca y acompaña con la tostada.' },
  { id: 3, nombre: 'Pollo con arroz y ensalada', tipo: 'Almuerzo', ingredientes: ['Pechuga 150 g', 'Arroz integral 80 g', 'Lechuga, tomate y pepino'], pasos: 'Asa la pechuga, cocina el arroz y sirve con la ensalada aliñada con limón.' },
  { id: 4, nombre: 'Pescado al horno con verduras', tipo: 'Almuerzo', ingredientes: ['Filete de pescado 150 g', 'Brócoli y zanahoria', 'Papa mediana'], pasos: 'Hornea el pescado con las verduras 20 minutos a 180 °C.' },
  { id: 5, nombre: 'Yogur con granola', tipo: 'Merienda', ingredientes: ['Yogur natural 150 g', 'Granola 30 g', 'Miel 1 cucharadita'], pasos: 'Mezcla el yogur con la granola y termina con la miel.' },
  { id: 6, nombre: 'Batido de proteína y banano', tipo: 'Merienda', ingredientes: ['1 medida de proteína', '1 banano', 'Leche descremada 250 ml'], pasos: 'Licúa todo hasta que quede cremoso y toma al terminar el entrenamiento.' },
];

export const clientes = [
  {
    id: 1, nombre: 'Héctor', genero: 'Masculino', edad: 32, cedula: '1712345678', tipoSangre: 'O+',
    telefono: '0991234567', telefonoEmergencia: '0987654321', parentescoEmergencia: 'Cónyuge',
    enfermedades: 'Ninguna', alergiasMedicamentos: 'Ninguna', alergiasComidas: 'Ninguna', lesiones: 'Hombro izquierdo - Tendinitis leve',
    nivel: 'Principiante', objetivo: 'Bajar de peso', dias: 4,
    rutina: [
      { dia: 'Lunes', items: [{ ej: 1, series: 3, reps: 12 }, { ej: 2, series: 3, reps: 10 }, { ej: 4, series: 3, reps: 30 }] },
      { dia: 'Martes', items: [{ ej: 6, series: 1, reps: 30 }, { ej: 5, series: 3, reps: 12 }] },
      { dia: 'Jueves', items: [{ ej: 3, series: 3, reps: 12 }, { ej: 7, series: 3, reps: 10 }, { ej: 8, series: 3, reps: 12 }] },
      { dia: 'Viernes', items: [{ ej: 1, series: 3, reps: 15 }, { ej: 5, series: 3, reps: 12 }, { ej: 4, series: 3, reps: 40 }] },
    ],
    plan: { Desayuno: [1], Almuerzo: [3], Merienda: [5] },
    medidas: [
      { fecha: '2026-09-01', peso: 92, grasa: 28, musculo: 34 },
      { fecha: '2026-10-01', peso: 89.5, grasa: 26.5, musculo: 34.8 },
      { fecha: '2026-11-01', peso: 87, grasa: 25, musculo: 35.5 },
      { fecha: '2026-11-28', peso: 85.5, grasa: 24, musculo: 36 },
    ],
  },
  {
    id: 2, nombre: 'Camila', genero: 'Femenino', edad: 26, cedula: '1723456789', tipoSangre: 'A+',
    telefono: '0981112233', telefonoEmergencia: '0994445566', parentescoEmergencia: 'Madre',
    enfermedades: 'Hipotiroidismo leve', alergiasMedicamentos: 'Penicilina', alergiasComidas: 'Lácteos', lesiones: 'Ninguna',
    nivel: 'Intermedio', objetivo: 'Tonificar', dias: 3,
    rutina: [{ dia: 'Lunes', items: [{ ej: 5, series: 4, reps: 12 }, { ej: 7, series: 3, reps: 12 }] }],
    plan: { Desayuno: [2] },
    medidas: [
      { fecha: '2026-10-05', peso: 62, grasa: 27, musculo: 33 },
      { fecha: '2026-11-20', peso: 61, grasa: 25.5, musculo: 34 },
    ],
  },
  {
    id: 3, nombre: 'Diego', genero: 'Masculino', edad: 29, cedula: '1734567890', tipoSangre: 'B+',
    telefono: '0977788990', telefonoEmergencia: '0961122334', parentescoEmergencia: 'Hermano',
    enfermedades: 'Ninguna', alergiasMedicamentos: 'Ninguna', alergiasComidas: 'Frutos secos', lesiones: 'Rodilla derecha - Esguince de ligamento',
    nivel: 'Avanzado', objetivo: 'Ganar músculo', dias: 5,
    rutina: [{ dia: 'Miércoles', items: [{ ej: 2, series: 5, reps: 5 }, { ej: 3, series: 4, reps: 8 }] }],
    plan: {},
    medidas: [
      { fecha: '2026-09-10', peso: 74, grasa: 15, musculo: 41 },
      { fecha: '2026-11-25', peso: 77, grasa: 14.5, musculo: 43 },
    ],
  },
];
