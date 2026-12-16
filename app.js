// Fisio Daniel V4 — Calmer Wellness Offline Webapp
// Non-destructive new version featuring:
// - Unified exercise catalog (zero duplicate/stale bullets)
// - All 5 restored exercises from V3 spec & original PDF
// - Option 3 Hybrid interactive illustration layers (editorial art + phase switcher + breathing pacer)
// - Upgraded timer (default pre-selection, Pause/Resume/Reset, Web Audio chime, progress bar)
// - Swipeable & keyboard-accessible stretch gallery

const UPPER_STRETCH_SLIDES = [
  {
    title: "Suboccipitales y nuca",
    image: "assets/exercises/stretch_nuca.webp",
    editorial: true,
    cue: "Entrelaza las manos detrás de la cabeza y baja el mentón suavemente.",
  },
  {
    title: "Trapecio",
    image: "assets/exercises/stretch_trapecio.webp",
    editorial: true,
    cue: "Inclina la oreja hacia el hombro manteniendo el hombro contrario relajado.",
  },
  {
    title: "Hombro",
    image: "assets/exercises/stretch_hombro.webp",
    editorial: true,
    cue: "Cruza el brazo frente al pecho con suavidad, sin elevar el hombro.",
  },
  {
    title: "Pectoral",
    image: "assets/exercises/stretch_pectoral.webp",
    editorial: true,
    cue: "Apoya el antebrazo en el marco de una puerta y rota el pecho suavemente.",
  },
  {
    title: "Interescapular",
    image: "assets/exercises/stretch_interescapular.webp",
    editorial: true,
    cue: "Abraza tus hombros y separa los omóplatos suavemente mientras exhalas.",
  },
  {
    title: "Tríceps",
    image: "assets/exercises/stretch_triceps.webp",
    editorial: true,
    cue: "Lleva la mano detrás de la espalda alta y acompaña el codo con la otra mano.",
  },
];

const LOWER_STRETCH_SLIDES = [
  {
    title: "Lumbar",
    image: "assets/exercises/stretch_lumbar.webp",
    editorial: true,
    cue: "Acostado boca arriba, abraza ambas rodillas suavemente hacia el pecho.",
  },
  {
    title: "Glúteos",
    image: "assets/exercises/stretch_gluteos.webp",
    editorial: true,
    cue: "Cruza un tobillo sobre la rodilla opuesta y acerca el muslo hacia ti.",
  },
  {
    title: "Isquiotibiales",
    image: "assets/exercises/stretch_isquiotibiales.webp",
    editorial: true,
    cue: "Mantén la espalda larga y siente un estiramiento suave detrás del muslo.",
  },
  {
    title: "Psoas",
    image: "assets/exercises/stretch_psoas.webp",
    editorial: true,
    cue: "En posición de caballero, avanza suavemente la cadera sin arquear la lumbar.",
  },
  {
    title: "Piramidal",
    image: "assets/exercises/stretch_piramidal.webp",
    editorial: true,
    cue: "Sentado, cruza una pierna y acerca la rodilla hacia el hombro contrario.",
  },
  {
    title: "Aductores",
    image: "assets/exercises/stretch_aductores.webp",
    editorial: true,
    cue: "Junta las plantas de los pies y deja caer las rodillas con respiración tranquila.",
  },
  {
    title: "Sóleo",
    image: "assets/exercises/stretch_soleo.webp",
    editorial: true,
    cue: "Talón apoyado atrás y rodilla ligeramente flexionada para estirar la zona baja.",
  },
  {
    title: "Gemelos",
    image: "assets/exercises/stretch_gemelos.webp",
    editorial: true,
    cue: "Pierna trasera extendida con el talón firme en el suelo.",
  },
  {
    title: "Cuádriceps",
    image: "assets/exercises/stretch_cuadriceps.webp",
    editorial: true,
    cue: "Lleva el talón hacia el glúteo manteniendo las rodillas juntas y postura neutra.",
  },
];

const EXERCISES = {
  respiracion_abdominal: {
    name: "Respiración abdominal",
    category: "Respiración",
    equipment: "Silla",
    image: "assets/exercises/respiracion_abdominal.webp",
    editorial: true,
    breathingPacer: true,
    reps: "3–5 min",
    series: "1 bloque",
    timerOptions: [180, 300],
    bullets: [
      "Posición: Acostado boca arriba, rodillas a 90° sobre una silla. Una mano en el pecho y otra en el abdomen.",
      "Paso 1: Inhala por la nariz buscando que solo se eleve la mano del abdomen. Exhala lento por la nariz.",
      "Paso 2: Empuja suavemente el abdomen hacia afuera (como formando una «guatita»), sintiendo tensión firme.",
      "Paso 3: Combina ambos — inhala empujando suave el abdomen y exhala lento y controlado.",
    ],
  },
  rotacion_toracica: {
    name: "Rotación torácica",
    category: "Movilidad",
    equipment: "Sin equipo",
    phases: [
      {
        label: "Paso 1 · Inicio",
        image: "assets/exercises/rotacion_torax_1.webp",
        editorial: true,
        caption: "De lado, rodillas flexionadas juntas y brazos extendidos al frente.",
      },
      {
        label: "Paso 2 · Apertura",
        image: "assets/exercises/rotacion_torax_2.webp",
        editorial: true,
        caption: "Abre el brazo superior hacia atrás siguiendo tu mano con la mirada.",
      },
    ],
    reps: "10 repeticiones",
    series: "3–5 series por lado",
    bullets: [
      "Posición: Acostado de lado, rodillas flexionadas juntas y brazos extendidos al frente.",
      "Ejecución: Gira el tronco abriendo el brazo superior en arco hacia atrás.",
      "Foco: Sigue tu mano con la mirada e intenta acercar el hombro al suelo.",
      "Clave: Mantén las rodillas pegadas entre sí y apoyadas en el suelo.",
    ],
  },
  extension_toracica: {
    name: "Extensión torácica con rodillo",
    category: "Movilidad",
    equipment: "Rodillo o botella firme",
    image: "assets/exercises/extension_torax.webp",
    editorial: true,
    reps: "3–5 pasadas",
    series: "1 bloque",
    bullets: [
      "Posición: Acostado sobre rodillo o botella firme, con apoyo desde la «boca del estómago» hasta los hombros.",
      "Ejecución: Sostén la cabeza con las manos y extiende suavemente la espalda sobre el rodillo.",
      "Clave: Mantén 1–2 segundos en cada nivel y cambia de altura sin arquear la zona lumbar.",
    ],
  },
  movilidad_hombro: {
    name: "Movilidad de hombro con bastón",
    category: "Movilidad · Opcional",
    equipment: "Bastón o palo de escoba",
    image: "assets/exercises/movilidad_hombro.webp",
    editorial: true,
    reps: "20 movimientos",
    series: "5 series por dirección",
    bullets: [
      "Ejecución: El brazo sano guía al brazo afectado en flexión, extensión, separación y rotaciones.",
      "Progresión: Comienza acostado, luego sentado y finalmente de pie según tolerancia.",
      "Clave: Movimiento suave y sin forzar dolor agudo.",
    ],
  },
  presion_cuello: {
    name: "Presión en cuello",
    category: "Automasaje",
    equipment: "Pelota",
    image: "assets/exercises/presion_cuello.webp",
    editorial: true,
    reps: "10 movimientos",
    series: "3–5 puntos",
    bullets: [
      "Posición: Ubica la pelota en un punto muscular tenso de la nuca o cuello.",
      "Ejecución: Aplica presión suave y tolerable mientras mueves lentamente la cabeza.",
      "Clave: Al disminuir la molestia, cambia a otro punto cercano. Sin dejar dolor residual fuerte.",
    ],
  },
  presion_torax: {
    name: "Presión en tórax",
    category: "Automasaje",
    equipment: "Pelota",
    image: "assets/exercises/presion_torax.webp",
    editorial: true,
    reps: "10 movimientos",
    series: "3–5 puntos",
    bullets: [
      "Posición: Apoya la pelota contra la pared o el suelo en un punto tenso de espalda alta o pecho.",
      "Ejecución: Mantén presión tolerable y mueve el brazo lentamente en distintas direcciones.",
      "Clave: Respira con calma y cambia de punto cuando baje la tensión.",
    ],
  },
  presion_antebrazo: {
    name: "Presión en antebrazo",
    category: "Automasaje",
    equipment: "Pelota",
    image: "assets/exercises/presion_antebrazo.webp",
    editorial: true,
    reps: "10 movimientos",
    series: "3–5 puntos",
    bullets: [
      "Posición: Apoya el antebrazo sobre la pelota en una mesa o superficie firme.",
      "Ejecución: Mantén presión suave sobre un punto tenso y mueve lentamente la muñeca y la mano.",
      "Clave: El dolor debe ser tolerable; cambia de punto cuando ceda la molestia.",
    ],
  },
  flexores_profundos: {
    name: "Flexores profundos del cuello",
    category: "Cervical",
    equipment: "Sin equipo",
    image: "assets/exercises/chin_tuck.webp",
    editorial: true,
    reps: "10 repeticiones",
    series: "2 series",
    timerOptions: [5],
    bullets: [
      "Posición: Acostado boca arriba mirando al techo (progresar luego a sentado y de pie).",
      "Ejecución: Lleva el mentón hacia adentro haciendo un «sí» pequeño y suave.",
      "Clave: No levantes ni flexiones la cabeza completa. Mantén 5 segundos y descansa 3 segundos.",
    ],
  },
  flexores_banda: {
    name: "Flexores del cuello con banda",
    category: "Cervical",
    equipment: "Banda elástica",
    image: "assets/exercises/chin_tuck_banda.webp",
    editorial: true,
    reps: "10 repeticiones",
    series: "2 series",
    bullets: [
      "Posición: Banda elástica rodeando la nuca y sujeta suave al frente.",
      "Ejecución: Realiza el mismo «sí corto» llevando el mentón hacia adentro.",
      "Clave: Movimiento lento, corto y controlado sin encoger los hombros.",
    ],
  },
  retraccion: {
    name: "Retracción de hombro",
    category: "Hombro",
    equipment: "Banda elástica",
    image: "assets/exercises/retraccion.webp",
    editorial: true,
    reps: "10 repeticiones",
    series: "2 series",
    bullets: [
      "Posición: De pie o sentado, espalda derecha sujetando la banda al frente.",
      "Ejecución: Lleva el brazo hacia atrás juntando los omóplatos suavemente.",
      "Clave: Mantén los hombros abajo y alejados de las orejas; no encojas el cuello.",
    ],
  },
  movimiento_adelante: {
    name: "Movimiento hacia adelante",
    category: "Hombro",
    equipment: "Banda elástica",
    image: "assets/exercises/movimiento_adelante.webp",
    editorial: true,
    reps: "10 repeticiones",
    series: "2 series",
    bullets: [
      "Posición: Misma postura erguida, con la banda anclada detrás de ti.",
      "Ejecución: Empuja el brazo hacia adelante de forma lenta y controlada.",
      "Clave: Hombros relajados y tronco estable sin girar.",
    ],
  },
  rotacion_externa: {
    name: "Rotación externa",
    category: "Hombro",
    equipment: "Banda elástica",
    image: "assets/exercises/rotacion_externa.webp",
    editorial: true,
    reps: "10 repeticiones",
    series: "2 series",
    timerOptions: [5],
    bullets: [
      "Posición: Codos pegados al cuerpo a 90° y palmas hacia arriba sosteniendo la banda.",
      "Ejecución: Abre los antebrazos hacia afuera sin despegar los codos del tronco.",
      "Clave: Mantén de 3 a 5 segundos al final y vuelve lento.",
    ],
  },
  flexion_codo: {
    name: "Flexión de codo",
    category: "Hombro y brazo",
    equipment: "Banda elástica",
    image: "assets/exercises/flexion_codo.webp",
    editorial: true,
    reps: "10 repeticiones",
    series: "2 series",
    bullets: [
      "Posición: De pie con la banda fijada abajo bajo los pies.",
      "Ejecución: Flexiona los codos llevando las manos hacia los hombros de forma controlada.",
      "Clave: No adelantes la cabeza ni subas los hombros.",
    ],
  },
  extension_codo: {
    name: "Extensión de codo",
    category: "Hombro y brazo",
    equipment: "Banda elástica",
    image: "assets/exercises/extension_codo.webp",
    editorial: true,
    reps: "10 repeticiones",
    series: "2 series",
    bullets: [
      "Posición: Banda fijada arriba, codos cerca del cuerpo y postura neutra.",
      "Ejecución: Estira los codos hacia abajo contra la resistencia de la banda.",
      "Clave: Controla el regreso sin mover los hombros ni arquear la espalda.",
    ],
  },
  cadera_90_90: {
    name: "Movilidad de cadera 90/90",
    category: "Movilidad",
    equipment: "Sin equipo",
    image: "assets/exercises/cadera_90_90.webp",
    editorial: true,
    reps: "10 repeticiones",
    series: "3–5 series",
    bullets: [
      "Posición: Sentado con rodillas flexionadas y manos apoyadas atrás para dar soporte.",
      "Ejecución: Deja caer ambas piernas de un lado hacia el otro formando ángulos de 90°.",
      "Clave: Mantén la espalda lo más erguida posible durante toda la transición.",
    ],
  },
  movilidad_tobillo: {
    name: "Movilidad de tobillo",
    category: "Movilidad",
    equipment: "Superficie elevada o banda",
    image: "assets/exercises/movilidad_tobillo.webp",
    editorial: true,
    reps: "10 repeticiones",
    series: "3–5 series por lado",
    bullets: [
      "Posición: Pie apoyado firme en el suelo o en una superficie elevada.",
      "Ejecución: Empuja la tibia hacia adelante en dirección al dedo gordo del pie.",
      "Clave: El talón nunca debe despegarse del apoyo. Sentirás tensión controlada en el tobillo.",
    ],
  },
  automasaje_gluteo: {
    name: "Automasaje de glúteo",
    category: "Automasaje",
    equipment: "Pelota",
    image: "assets/exercises/automasaje_gluteo.webp",
    editorial: true,
    reps: "10 movimientos",
    series: "3–5 puntos",
    bullets: [
      "Posición: Sentado sobre la pelota en un punto tenso del glúteo, manos apoyadas atrás.",
      "Ejecución: Aplica presión tolerable y realiza movimientos lentos de cadera.",
      "Clave: Cuando disminuya la molestia, desplaza la pelota a otro punto cercano.",
    ],
  },
  automasaje_muslo: {
    name: "Automasaje de muslo",
    category: "Automasaje",
    equipment: "Pelota",
    image: "assets/exercises/automasaje_muslo.webp",
    editorial: true,
    reps: "10 movimientos",
    series: "3–5 puntos",
    bullets: [
      "Posición: Apoyado sobre los antebrazos, ubica la pelota debajo de un punto tenso del muslo.",
      "Ejecución: Mantén presión suave y flexiona/extiende suavemente la rodilla.",
      "Clave: Respira tranquilo y relaja la zona al cambiar de punto.",
    ],
  },
  automasaje_pantorrilla: {
    name: "Automasaje de pantorrilla",
    category: "Automasaje",
    equipment: "Pelota",
    image: "assets/exercises/automasaje_pantorrilla.webp",
    editorial: true,
    reps: "10 movimientos",
    series: "3–5 puntos",
    bullets: [
      "Posición: Sentado con una pierna extendida y la pelota bajo la pantorrilla.",
      "Ejecución: Mantén presión tolerable mientras mueves suavemente el pie arriba y abajo.",
      "Clave: No fuerces dolor agudo; busca soltar tensión progresivamente.",
    ],
  },
  elevacion_piernas: {
    name: "Elevación alternada de piernas",
    category: "Lumbar",
    equipment: "Sin equipo",
    image: "assets/exercises/elevacion_piernas.webp",
    editorial: true,
    reps: "5–10 repeticiones",
    series: "2 series",
    bullets: [
      "Posición: Acostado boca arriba con rodillas flexionadas y abdomen activo.",
      "Ejecución: Sube una pierna y luego la otra, bajando de forma lenta y controlada.",
      "Clave: Mantén la zona lumbar en contacto con el suelo en todo momento.",
    ],
  },
  plancha_frontal: {
    name: "Plancha frontal",
    category: "Lumbar",
    equipment: "Colchoneta",
    image: "assets/exercises/plancha_frontal.webp",
    editorial: true,
    reps: "10 repeticiones",
    series: "2 series",
    timerOptions: [5, 10, 30],
    bullets: [
      "Posición: Apoyado en antebrazos y rodillas (progresión: sobre puntas de pies).",
      "Ejecución: Mantén la espalda alineada, cabeza neutra y hombros alejados de las orejas.",
      "Clave: Integra la respiración abdominal mientras sostienes 5, 10 o 30 segundos según tolerancia.",
    ],
  },
  plancha_lateral: {
    name: "Plancha lateral",
    category: "Lumbar",
    equipment: "Colchoneta",
    image: "assets/exercises/plancha_lateral.webp",
    editorial: true,
    reps: "10 repeticiones",
    series: "2 series",
    timerOptions: [5, 10, 30],
    bullets: [
      "Posición: De lado sobre un antebrazo con rodillas apoyadas (progresión: piernas extendidas).",
      "Ejecución: Eleva la cadera manteniendo el cuerpo alineado y activando abdomen y glúteos.",
      "Clave: Hombro firme y lejos de la oreja; respira de forma abdominal durante 5, 10 o 30 segundos según tolerancia.",
    ],
  },
  presion_rodilla: {
    name: "Presión de rodilla",
    category: "Extremidad inferior",
    equipment: "Cojín o pelota",
    image: "assets/exercises/presion_rodilla.webp",
    editorial: true,
    reps: "10 repeticiones",
    series: "2 series",
    timerOptions: [5],
    bullets: [
      "Posición: Sentado con una pierna extendida y un cojín o pelota debajo de la rodilla.",
      "Ejecución: Presiona la rodilla firmemente hacia abajo contra el apoyo durante 5 segundos.",
      "Clave: No eleves la cadera ni tenses los hombros.",
    ],
  },
  aduccion_cadera: {
    name: "Aducción de cadera",
    category: "Extremidad inferior",
    equipment: "Cojín o pelota",
    image: "assets/exercises/aduccion_cadera.webp",
    editorial: true,
    reps: "10 repeticiones",
    series: "2 series",
    timerOptions: [5],
    bullets: [
      "Posición: Acostado boca arriba, rodillas flexionadas con pelota o cojín entre ellas.",
      "Ejecución: Presiona las rodillas hacia adentro de forma controlada durante 5 segundos.",
      "Clave: Mantén la alineación tobillo–cadera–hombro y respira normal.",
    ],
  },
  abduccion_cadera: {
    name: "Abducción de cadera",
    category: "Extremidad inferior",
    equipment: "Banda (opcional)",
    image: "assets/exercises/abduccion_cadera.webp",
    editorial: true,
    reps: "10 repeticiones",
    series: "2 series",
    timerOptions: [5],
    bullets: [
      "Posición: Acostado de lado con rodillas flexionadas y pies juntos.",
      "Ejecución: Abre la rodilla superior lentamente sin rotar la pelvis hacia atrás.",
      "Clave: Mantén alineación tobillo–cadera–hombro. Variante: sostener 5 segundos arriba.",
    ],
  },
  tobillo_multidireccional: {
    name: "Tobillo multidireccional",
    category: "Extremidad inferior",
    equipment: "Banda elástica",
    image: "assets/exercises/tobillo_multidireccional.webp",
    editorial: true,
    reps: "10 repeticiones",
    series: "2 series",
    bullets: [
      "Dirección A: Empuja el pie hacia abajo (como acelerando un auto).",
      "Dirección B y C: Mueve el pie hacia afuera y arriba, y luego hacia adentro y arriba.",
      "Clave: Realiza el movimiento continuo y controlado en cada dirección.",
    ],
  },
  puente_gluteos: {
    name: "Puente de glúteos",
    category: "Extremidad inferior",
    equipment: "Sin equipo",
    image: "assets/exercises/puente_gluteos.webp",
    editorial: true,
    reps: "10 repeticiones",
    series: "2 series",
    bullets: [
      "Posición: Acostado boca arriba, rodillas flexionadas y pies apoyados cerca de los glúteos.",
      "Ejecución: Activa glúteos y abdomen, y eleva la cadera hasta formar una línea recta.",
      "Clave: No arquees la zona lumbar; mantén respiración abdominal y baja despacio.",
    ],
  },
  equilibrio_unipodal: {
    name: "Equilibrio unipodal",
    category: "Extremidad inferior",
    equipment: "Cojín (nivel 3)",
    image: "assets/exercises/equilibrio_unipodal.webp",
    editorial: true,
    reps: "10 repeticiones",
    series: "2 series",
    timerOptions: [10],
    bullets: [
      "Niveles: 1) Eleva un pie levemente · 2) Rodilla a altura de cadera · 3) Sobre superficie inestable.",
      "Ejecución: Sostén el equilibrio durante 10 segundos controlando la respiración.",
      "Clave: Evita abrir los brazos para compensar el equilibrio.",
    ],
  },
  patadas_multidireccionales: {
    name: "Patadas multidireccionales",
    category: "Extremidad inferior",
    equipment: "Banda elástica",
    image: "assets/exercises/patadas_multidireccionales.webp",
    editorial: true,
    reps: "10 repeticiones",
    series: "2 series",
    bullets: [
      "Posición: De pie con la banda elástica alrededor del tobillo y tronco estable.",
      "Ejecución: Lleva la pierna en 4 direcciones: adelante, afuera, atrás y adentro.",
      "Clave: Movimiento lento y controlado sin inclinar el torso.",
    ],
  },
  elongacion_superior: {
    name: "Elongación superior",
    category: "Elongación",
    equipment: "Sin equipo",
    mode: "gallery",
    slides: UPPER_STRETCH_SLIDES,
    reps: "30 segundos",
    series: "3–5 veces",
    timerOptions: [30],
    bullets: [
      "Ejecución: Elige una zona a la vez y mantén un estiramiento suave sin rebotes.",
      "Foco: Exhala lento para soltar la tensión acumulada.",
      "Cierre: Puedes aplicar calor local al finalizar si lo necesitas.",
    ],
  },
  elongacion_inferior: {
    name: "Elongación inferior",
    category: "Elongación",
    equipment: "Sin equipo",
    mode: "gallery",
    slides: LOWER_STRETCH_SLIDES,
    reps: "30 segundos",
    series: "3–5 veces",
    timerOptions: [30],
    bullets: [
      "Ejecución: Recorre cada zona con calma, evitando rebotes.",
      "Foco: Respira profundo y relaja el músculo que estás estirando.",
      "Cierre: Puedes aplicar calor local al finalizar si lo necesitas.",
    ],
  },
  elongacion_express: {
    name: "Elongaciones clave",
    category: "Elongación",
    equipment: "Sin equipo",
    mode: "gallery",
    slides: [
      UPPER_STRETCH_SLIDES[0],
      UPPER_STRETCH_SLIDES[1],
      LOWER_STRETCH_SLIDES[1],
      LOWER_STRETCH_SLIDES[3],
      LOWER_STRETCH_SLIDES[8],
    ],
    reps: "30 segundos",
    series: "2–3 veces",
    timerOptions: [30],
    bullets: [
      "Ejecución: Desliza la tarjeta para elegir cada zona principal.",
      "Clave: Mantén 30 segundos con respiración tranquila y sin rebotes.",
    ],
  },
};

function useExercise(id, overrides = {}) {
  return { id, ...EXERCISES[id], ...overrides };
}

const ROUTINES = [
  {
    id: "tanda-1",
    title: "Tanda 1",
    focus: "Cuello · Hombro · Tórax",
    length: "25–30 min",
    tone: "calm",
    description: "Respiración, movilidad torácica, automasaje y fortalecimiento superior.",
    equipment: "Silla · Pelota · Banda · Rodillo/bastón",
    exercises: [
      useExercise("respiracion_abdominal"),
      useExercise("rotacion_toracica"),
      useExercise("extension_toracica"),
      useExercise("movilidad_hombro"),
      useExercise("presion_cuello"),
      useExercise("presion_torax"),
      useExercise("presion_antebrazo"),
      useExercise("flexores_profundos"),
      useExercise("flexores_banda"),
      useExercise("retraccion"),
      useExercise("movimiento_adelante"),
      useExercise("rotacion_externa"),
      useExercise("flexion_codo"),
      useExercise("extension_codo"),
      useExercise("elongacion_superior"),
    ],
  },
  {
    id: "tanda-2",
    title: "Tanda 2",
    focus: "Cadera · Lumbar · Pierna",
    length: "25–30 min",
    tone: "calm",
    description: "Control lumbopélvico, automasaje inferior, estabilidad y fuerza de piernas.",
    equipment: "Silla · Pelota · Banda · Cojín",
    exercises: [
      useExercise("respiracion_abdominal"),
      useExercise("cadera_90_90"),
      useExercise("movilidad_tobillo"),
      useExercise("automasaje_gluteo"),
      useExercise("automasaje_muslo"),
      useExercise("automasaje_pantorrilla"),
      useExercise("elevacion_piernas"),
      useExercise("plancha_frontal"),
      useExercise("plancha_lateral"),
      useExercise("presion_rodilla"),
      useExercise("aduccion_cadera"),
      useExercise("abduccion_cadera"),
      useExercise("tobillo_multidireccional"),
      useExercise("puente_gluteos"),
      useExercise("equilibrio_unipodal"),
      useExercise("patadas_multidireccionales"),
      useExercise("elongacion_inferior"),
    ],
  },
  {
    id: "express",
    title: "Express",
    focus: "Cuerpo completo esencial",
    length: "12–15 min",
    tone: "warm",
    description: "Selección breve y equilibrada para días con poco tiempo.",
    equipment: "Silla · Sin banda ni pelota",
    exercises: [
      useExercise("respiracion_abdominal", { reps: "3 min", timerOptions: [180] }),
      useExercise("rotacion_toracica", { series: "2 series por lado" }),
      useExercise("cadera_90_90", { series: "2 series" }),
      useExercise("movilidad_tobillo", { series: "2 series por lado" }),
      useExercise("flexores_profundos"),
      useExercise("puente_gluteos"),
      useExercise("equilibrio_unipodal", { reps: "10 segundos" }),
      useExercise("elongacion_express"),
    ],
  },
];

// --- Application State ---

const app = document.getElementById("app");
const brandButton = document.getElementById("brandButton");
const homeButton = document.getElementById("homeButton");
const soundButton = document.getElementById("soundButton");

const state = {
  screen: "home",
  routineId: null,
  exerciseIndex: 0,
  galleryIndex: 0,
  phaseIndex: 0,
  phaseAutoInterval: null,
  breathingRunning: false,
  breathingInterval: null,
  breathingStep: 0,
  soundEnabled: true,
  timerTarget: 0,
  timerRemaining: 0,
  timerStatus: "idle", // "idle" | "running" | "paused" | "done"
  timerEndAt: 0,
  timerInterval: null,
};

let wakeLock = null;
let audioCtx = null;

// --- Wake Lock ---

async function requestWakeLock() {
  try {
    if ("wakeLock" in navigator) {
      wakeLock = await navigator.wakeLock.request("screen");
    }
  } catch {
    // Ignore unsupported or battery-saver restrictions
  }
}

function releaseWakeLock() {
  if (wakeLock) {
    wakeLock.release().catch(() => {});
    wakeLock = null;
  }
}

document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible" && state.screen === "exercise") {
    requestWakeLock();
  }
});

// --- Gentle Offline Web Audio Chime ---

function playGentleChime() {
  if (!state.soundEnabled) return;
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    if (!audioCtx) {
      audioCtx = new AudioContextClass();
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume();
    }

    const now = audioCtx.currentTime;
    const notes = [528, 659.25];
    notes.forEach((freq, idx) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + idx * 0.16);
      gain.gain.setValueAtTime(0.0001, now + idx * 0.16);
      gain.gain.exponentialRampToValueAtTime(0.14, now + idx * 0.16 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.16 + 0.65);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now + idx * 0.16);
      osc.stop(now + idx * 0.16 + 0.7);
    });
  } catch {
    // Ignore audio context restrictions
  }
}

function updateSoundButton() {
  if (!soundButton) return;
  const onIcon = soundButton.querySelector(".icon-sound-on");
  const offIcon = soundButton.querySelector(".icon-sound-off");
  soundButton.setAttribute("aria-pressed", String(state.soundEnabled));
  soundButton.setAttribute(
    "aria-label",
    state.soundEnabled ? "Desactivar aviso sonoro" : "Activar aviso sonoro"
  );
  if (onIcon) onIcon.classList.toggle("hidden", !state.soundEnabled);
  if (offIcon) offIcon.classList.toggle("hidden", state.soundEnabled);
}

// --- Helpers ---

function getRoutine() {
  return ROUTINES.find((r) => r.id === state.routineId) || null;
}

function getExercise() {
  const routine = getRoutine();
  return routine ? routine.exercises[state.exerciseIndex] : null;
}

function formatSeconds(totalSeconds) {
  const safe = Math.max(0, Math.ceil(totalSeconds));
  const minutes = Math.floor(safe / 60);
  const seconds = safe % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function formatBulletHtml(text) {
  const match = text.match(/^([^:]{2,26}:)\s*(.*)$/);
  if (match) {
    return `<span class="bullet-dot" aria-hidden="true"></span><span><span class="bullet-prefix">${match[1]}</span> ${match[2]}</span>`;
  }
  return `<span class="bullet-dot" aria-hidden="true"></span><span>${text}</span>`;
}

// --- Interactive Motion Helpers (Phase Auto-loop & Breathing Pacer) ---

function stopPhaseAuto() {
  if (state.phaseAutoInterval) {
    window.clearInterval(state.phaseAutoInterval);
    state.phaseAutoInterval = null;
  }
}

function togglePhaseAuto() {
  const exercise = getExercise();
  if (!exercise || !exercise.phases) return;

  if (state.phaseAutoInterval) {
    stopPhaseAuto();
    updatePhaseUI();
    return;
  }

  state.phaseAutoInterval = window.setInterval(() => {
    const current = getExercise();
    if (!current || !current.phases) {
      stopPhaseAuto();
      return;
    }
    state.phaseIndex = (state.phaseIndex + 1) % current.phases.length;
    updatePhaseUI();
  }, 2600);

  updatePhaseUI();
}

function updatePhaseUI() {
  const exercise = getExercise();
  if (!exercise || !exercise.phases) return;
  const phase = exercise.phases[state.phaseIndex];

  const img = document.querySelector("[data-phase-img]");
  const badge = document.querySelector("[data-phase-badge]");
  const caption = document.querySelector("[data-phase-caption]");
  const autoBtn = document.querySelector("[data-phase-auto]");

  if (img) {
    img.src = phase.image;
    img.alt = `${exercise.name} — ${phase.label}`;
  }
  if (badge) badge.textContent = phase.label;
  if (caption) caption.textContent = phase.caption;
  if (autoBtn) {
    autoBtn.classList.toggle("is-active", Boolean(state.phaseAutoInterval));
    autoBtn.textContent = state.phaseAutoInterval ? "Pausar guía" : "Animar pasos";
  }

  document.querySelectorAll("[data-phase-index]").forEach((btn) => {
    const idx = Number(btn.dataset.phaseIndex);
    btn.classList.toggle("is-active", idx === state.phaseIndex);
    btn.setAttribute("aria-selected", String(idx === state.phaseIndex));
  });
}

const BREATH_CYCLE = [
  { title: "Inhala suave por la nariz", sub: "Eleva solo la mano del abdomen (4 s)", sec: 4 },
  { title: "Sostén con calma", sub: "Siente el abdomen firme y relajado (1 s)", sec: 1 },
  { title: "Exhala lento y controlado", sub: "Deja caer el aire sin apuro (5 s)", sec: 5 },
];

function stopBreathingPacer() {
  state.breathingRunning = false;
  if (state.breathingInterval) {
    window.clearInterval(state.breathingInterval);
    state.breathingInterval = null;
  }
  state.breathingStep = 0;
}

function startBreathingPacer() {
  stopBreathingPacer();
  state.breathingRunning = true;
  let elapsedInCycle = 0;

  const syncCycle = () => {
    const mod = elapsedInCycle % 10;
    const step = mod < 4 ? 0 : mod < 5 ? 1 : 2;
    state.breathingStep = step;
    updateBreathingUI();
  };

  syncCycle();
  state.breathingInterval = window.setInterval(() => {
    elapsedInCycle += 1;
    syncCycle();
  }, 1000);
}

function toggleBreathingPacer() {
  if (state.breathingRunning) {
    stopBreathingPacer();
    updateBreathingUI();
  } else {
    startBreathingPacer();
  }
}

function updateBreathingUI() {
  const pacer = document.querySelector("[data-breathing-pacer]");
  if (!pacer) return;
  const titleEl = pacer.querySelector("[data-breath-title]");
  const subEl = pacer.querySelector("[data-breath-sub]");
  const btnEl = pacer.querySelector("[data-breath-toggle]");

  pacer.classList.toggle("is-running", state.breathingRunning);
  if (state.breathingRunning) {
    const step = BREATH_CYCLE[state.breathingStep] || BREATH_CYCLE[0];
    if (titleEl) titleEl.textContent = step.title;
    if (subEl) subEl.textContent = step.sub;
    if (btnEl) btnEl.textContent = "Detener ritmo";
  } else {
    if (titleEl) titleEl.textContent = "Guía visual de respiración";
    if (subEl) subEl.textContent = "Ritmo sugerido: 4 s inhala · 1 s pausa · 5 s exhala.";
    if (btnEl) btnEl.textContent = "Activar ritmo";
  }
}

// --- Upgraded Timer Engine ---

function clearTimerInterval() {
  if (state.timerInterval) {
    window.clearInterval(state.timerInterval);
    state.timerInterval = null;
  }
}

function initTimerForExercise(exercise) {
  clearTimerInterval();
  if (exercise && exercise.timerOptions && exercise.timerOptions.length > 0) {
    state.timerTarget = exercise.timerOptions[0];
    state.timerRemaining = exercise.timerOptions[0];
    state.timerStatus = "idle";
  } else {
    state.timerTarget = 0;
    state.timerRemaining = 0;
    state.timerStatus = "idle";
  }
}

function selectTimerOption(seconds) {
  clearTimerInterval();
  state.timerTarget = seconds;
  state.timerRemaining = seconds;
  state.timerStatus = "idle";
  updateTimerUI();
}

function toggleTimerStartPause() {
  if (!state.timerTarget) return;

  if (state.timerStatus === "running") {
    clearTimerInterval();
    state.timerRemaining = Math.max(0, (state.timerEndAt - Date.now()) / 1000);
    state.timerStatus = "paused";
    updateTimerUI();
    return;
  }

  if (state.timerStatus === "done" || state.timerRemaining <= 0.1) {
    state.timerRemaining = state.timerTarget;
  }

  // Unlock AudioContext on direct user gesture
  if (state.soundEnabled && !audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) {
      try {
        audioCtx = new AudioContextClass();
      } catch {
        // ignore
      }
    }
  }

  state.timerStatus = "running";
  state.timerEndAt = Date.now() + state.timerRemaining * 1000;

  // Automatically sync breathing pacer when starting breathing timer
  const exercise = getExercise();
  if (exercise && exercise.breathingPacer && !state.breathingRunning) {
    startBreathingPacer();
  }

  clearTimerInterval();
  state.timerInterval = window.setInterval(() => {
    const rem = Math.max(0, (state.timerEndAt - Date.now()) / 1000);
    state.timerRemaining = rem;
    updateTimerUI();

    if (rem <= 0) {
      clearTimerInterval();
      state.timerStatus = "done";
      updateTimerUI();
      playGentleChime();
      if ("vibrate" in navigator) {
        navigator.vibrate([220, 100, 220]);
      }
    }
  }, 150);

  updateTimerUI();
}

function resetTimer() {
  clearTimerInterval();
  state.timerRemaining = state.timerTarget;
  state.timerStatus = "idle";
  updateTimerUI();
}

function updateTimerUI() {
  const display = document.querySelector("[data-timer-display]");
  const statusEl = document.querySelector("[data-timer-status]");
  const barEl = document.querySelector("[data-timer-bar]");
  const startBtn = document.querySelector("[data-timer-toggle]");
  const resetBtn = document.querySelector("[data-timer-reset]");

  if (display) display.textContent = formatSeconds(state.timerRemaining);

  if (statusEl) {
    const labels = {
      idle: "Listo",
      running: "En curso",
      paused: "En pausa",
      done: "Completado",
    };
    statusEl.textContent = labels[state.timerStatus] || "Listo";
    statusEl.classList.toggle("is-running", state.timerStatus === "running");
    statusEl.classList.toggle("is-done", state.timerStatus === "done");
  }

  if (barEl && state.timerTarget > 0) {
    const pct = Math.max(0, Math.min(100, (state.timerRemaining / state.timerTarget) * 100));
    barEl.style.width = `${pct}%`;
  }

  if (startBtn) {
    const labels = {
      idle: "Iniciar",
      running: "Pausar",
      paused: "Reanudar",
      done: "Repetir",
    };
    startBtn.textContent = labels[state.timerStatus] || "Iniciar";
  }

  if (resetBtn) {
    const isPristine = state.timerStatus === "idle" && state.timerRemaining === state.timerTarget;
    resetBtn.classList.toggle("hidden", isPristine);
  }

  document.querySelectorAll("[data-timer-option]").forEach((chip) => {
    chip.classList.toggle("is-active", Number(chip.dataset.timerOption) === state.timerTarget);
  });
}

// --- Navigation ---

function cleanupExerciseEffects() {
  clearTimerInterval();
  stopPhaseAuto();
  stopBreathingPacer();
}

function scrollToTopSmooth() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function goHome() {
  cleanupExerciseEffects();
  releaseWakeLock();
  state.screen = "home";
  state.routineId = null;
  state.exerciseIndex = 0;
  state.galleryIndex = 0;
  state.phaseIndex = 0;
  render();
  scrollToTopSmooth();
}

function startRoutine(routineId) {
  cleanupExerciseEffects();
  requestWakeLock();
  state.screen = "exercise";
  state.routineId = routineId;
  state.exerciseIndex = 0;
  state.galleryIndex = 0;
  state.phaseIndex = 0;
  initTimerForExercise(getExercise());
  render();
  scrollToTopSmooth();
}

function goBack() {
  if (state.exerciseIndex === 0) {
    goHome();
    return;
  }
  cleanupExerciseEffects();
  state.exerciseIndex -= 1;
  state.galleryIndex = 0;
  state.phaseIndex = 0;
  initTimerForExercise(getExercise());
  render();
  scrollToTopSmooth();
}

function completeExercise() {
  const routine = getRoutine();
  if (!routine) return;

  cleanupExerciseEffects();

  if (state.exerciseIndex >= routine.exercises.length - 1) {
    releaseWakeLock();
    state.screen = "complete";
    render();
    scrollToTopSmooth();
    return;
  }

  state.exerciseIndex += 1;
  state.galleryIndex = 0;
  state.phaseIndex = 0;
  initTimerForExercise(getExercise());
  render();
  scrollToTopSmooth();
}

function setGalleryIndex(nextIndex) {
  const exercise = getExercise();
  if (!exercise || !exercise.slides) return;
  const total = exercise.slides.length;
  state.galleryIndex = ((nextIndex % total) + total) % total;
  if (exercise.timerOptions) {
    resetTimer();
  }
  render();
}

// --- Renderers ---

function renderHome() {
  app.innerHTML = `
    <section class="home-screen animate-in">
      <div class="hero">
        <span class="hero-badge">Kinesiología · Offline</span>
        <h1>Guía de autocuidado</h1>
        <p>Elige la tanda de hoy para seguir tus ejercicios paso a paso, a tu ritmo y sin distracciones.</p>
      </div>

      <div class="routine-grid">
        ${ROUTINES.map(
          (routine) => `
            <button class="routine-card" type="button" data-routine="${routine.id}" data-tone="${routine.tone}">
              <div class="routine-card-top">
                <span class="pill ${routine.tone === "warm" ? "pill-accent" : ""}">${routine.length}</span>
                <span class="pill pill-neutral">${routine.exercises.length} pasos</span>
              </div>
              <h2>${routine.title}</h2>
              <p class="routine-focus">${routine.focus}</p>
              <p class="routine-desc">${routine.description}</p>
              <div class="routine-footer">
                <span class="routine-equipment">${routine.equipment}</span>
                <span class="start-arrow" aria-hidden="true">&rarr;</span>
              </div>
            </button>
          `
        ).join("")}
      </div>
    </section>
  `;

  document.querySelectorAll("[data-routine]").forEach((btn) => {
    btn.addEventListener("click", () => startRoutine(btn.dataset.routine));
  });
}

function renderMediaBlock(exercise) {
  if (exercise.mode === "gallery") {
    const slideIndex = Math.min(state.galleryIndex, exercise.slides.length - 1);
    const slide = exercise.slides[slideIndex];
    const stageClass = slide.editorial ? "is-editorial" : "is-fallback";

    return `
      <div class="media-card">
        <div class="gallery-frame" data-swipe-zone="gallery">
          <div class="gallery-top">
            <div>
              <div class="gallery-label">Elongación</div>
              <h3 class="gallery-title">${slide.title}</h3>
            </div>
            <span class="pill pill-neutral">${slideIndex + 1} / ${exercise.slides.length}</span>
          </div>
          <div class="media-stage ${stageClass}">
            <img class="exercise-image" src="${slide.image}" alt="Elongación de ${slide.title}" loading="eager">
          </div>
          ${slide.cue ? `<p class="gallery-cue">${slide.cue}</p>` : ""}
          <div class="gallery-bottom">
            <button class="gallery-button" type="button" data-gallery-step="-1" aria-label="Elongación anterior">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="15 18 9 12 15 6"></polyline>
              </svg>
            </button>
            <div class="gallery-dots" role="tablist" aria-label="Zonas de elongación">
              ${exercise.slides
                .map(
                  (s, idx) =>
                    `<button class="gallery-dot ${idx === slideIndex ? "is-active" : ""}" type="button" data-gallery-index="${idx}" aria-label="${s.title}" aria-selected="${idx === slideIndex}"></button>`
                )
                .join("")}
            </div>
            <button class="gallery-button" type="button" data-gallery-step="1" aria-label="Siguiente elongación">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="9 18 15 12 9 6"></polyline>
              </svg>
            </button>
          </div>
          <div class="gallery-swipe-hint">Desliza o usa las flechas para cambiar de zona</div>
        </div>
      </div>
    `;
  }

  if (exercise.phases && exercise.phases.length > 0) {
    const idx = Math.min(state.phaseIndex, exercise.phases.length - 1);
    const phase = exercise.phases[idx];
    const stageClass = phase.editorial ? "is-editorial" : "is-fallback";

    return `
      <div class="media-card">
        <div class="media-stage ${stageClass}" data-swipe-zone="phase">
          <span class="media-badge" data-phase-badge>${phase.label}</span>
          <img class="exercise-image" data-phase-img src="${phase.image}" alt="${exercise.name} — ${phase.label}" loading="eager">
        </div>
        <div class="phase-controls">
          <div class="phase-tabs" role="tablist" aria-label="Fases del movimiento">
            ${exercise.phases
              .map(
                (p, i) => `
                  <button class="phase-tab ${i === idx ? "is-active" : ""}" type="button" role="tab" data-phase-index="${i}" aria-selected="${i === idx}">
                    ${p.label}
                  </button>
                `
              )
              .join("")}
          </div>
          <button class="phase-auto-btn ${state.phaseAutoInterval ? "is-active" : ""}" type="button" data-phase-auto>
            ${state.phaseAutoInterval ? "Pausar guía" : "Animar pasos"}
          </button>
        </div>
        <p class="phase-caption" data-phase-caption>${phase.caption}</p>
      </div>
    `;
  }

  const stageClass = exercise.editorial ? "is-editorial" : "is-fallback";
  return `
    <div class="media-card">
      <div class="media-stage ${stageClass}">
        <img class="exercise-image" src="${exercise.image}" alt="${exercise.name}" loading="eager">
      </div>
    </div>
  `;
}

function renderBreathingBlock(exercise) {
  if (!exercise.breathingPacer) return "";
  return `
    <div class="breathing-pacer ${state.breathingRunning ? "is-running" : ""}" data-breathing-pacer>
      <div class="breath-orb-wrap" aria-hidden="true">
        <div class="breath-halo"></div>
        <div class="breath-core">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 3v18"></path>
            <path d="m8 7 4-4 4 4"></path>
            <path d="m8 17 4 4 4-4"></path>
          </svg>
        </div>
      </div>
      <div class="breath-copy">
        <p class="breath-phase-title" data-breath-title>Guía visual de respiración</p>
        <p class="breath-phase-sub" data-breath-sub>Ritmo sugerido: 4 s inhala · 1 s pausa · 5 s exhala.</p>
      </div>
      <button class="breath-toggle-btn" type="button" data-breath-toggle>Activar ritmo</button>
    </div>
  `;
}

function renderTimerBlock(exercise) {
  if (!exercise.timerOptions || exercise.timerOptions.length === 0) return "";
  const pct =
    state.timerTarget > 0
      ? Math.max(0, Math.min(100, (state.timerRemaining / state.timerTarget) * 100))
      : 100;

  return `
    <section class="timer-card" aria-label="Temporizador del ejercicio">
      <div class="timer-head">
        <div>
          <div class="timer-label">Temporizador</div>
          <div class="timer-display" data-timer-display>${formatSeconds(state.timerRemaining)}</div>
        </div>
        <span class="timer-status" data-timer-status>Listo</span>
      </div>

      <div class="timer-bar" aria-hidden="true">
        <div class="timer-bar-fill" data-timer-bar style="width: ${pct}%"></div>
      </div>

      ${
        exercise.timerOptions.length > 1
          ? `
            <div class="timer-options">
              ${exercise.timerOptions
                .map(
                  (seconds) => `
                    <button class="chip ${seconds === state.timerTarget ? "is-active" : ""}" type="button" data-timer-option="${seconds}">
                      ${seconds >= 60 ? `${Math.floor(seconds / 60)} min` : `${seconds} seg`}
                    </button>
                  `
                )
                .join("")}
            </div>
          `
          : ""
      }

      <div class="timer-controls">
        <button class="secondary-button" type="button" data-timer-toggle>Iniciar</button>
        <button class="ghost-button hidden" type="button" data-timer-reset>Reiniciar</button>
      </div>
    </section>
  `;
}

function renderExercise() {
  const routine = getRoutine();
  const exercise = getExercise();
  if (!routine || !exercise) {
    renderHome();
    return;
  }

  const total = routine.exercises.length;
  const current = state.exerciseIndex + 1;
  const pct = Math.round((current / total) * 100);
  const isLast = current === total;

  app.innerHTML = `
    <section class="exercise-screen animate-in">
      <div class="progress-banner">
        <div class="progress-left">
          <span class="progress-step-pill">${current} / ${total}</span>
          <div class="progress-meta">
            <p class="progress-title">${routine.title}</p>
            <p class="progress-subtitle">${routine.focus}</p>
          </div>
        </div>
        <div class="progress-track-wrap" aria-label="Progreso ${pct}%">
          <div class="progress-track">
            <div class="progress-fill" style="width: ${pct}%"></div>
          </div>
          <span class="progress-pct">${pct}%</span>
        </div>
      </div>

      <div class="exercise-layout">
        <header class="exercise-header-card">
          <div class="exercise-tags">
            <span class="pill">${exercise.category}</span>
            ${exercise.equipment ? `<span class="pill pill-neutral">${exercise.equipment}</span>` : ""}
          </div>
          <h1 class="exercise-name">${exercise.name}</h1>
          <div class="meta-grid">
            <div class="meta-card">
              <span class="meta-label">Repeticiones</span>
              <span class="meta-value">${exercise.reps}</span>
            </div>
            <div class="meta-card">
              <span class="meta-label">Series</span>
              <span class="meta-value">${exercise.series}</span>
            </div>
          </div>
        </header>

        <div class="exercise-media-col">
          ${renderMediaBlock(exercise)}
          ${renderBreathingBlock(exercise)}
        </div>

        <div class="exercise-details-col">
          <section class="bullets-card">
            <div class="section-kicker">Indicaciones</div>
            <div class="bullets">
              ${exercise.bullets.map((b) => `<div class="bullet">${formatBulletHtml(b)}</div>`).join("")}
            </div>
          </section>
          ${renderTimerBlock(exercise)}
        </div>

        <div class="screen-actions">
          <button class="ghost-button" type="button" data-back>&larr; Atrás</button>
          <button class="primary-button" type="button" data-done>
            <span>${isLast ? "Finalizar tanda" : "Hecho"}</span>
            <span aria-hidden="true">${isLast ? "✓" : "&rarr;"}</span>
          </button>
        </div>
      </div>
    </section>
  `;

  document.querySelector("[data-back]").addEventListener("click", goBack);
  document.querySelector("[data-done]").addEventListener("click", completeExercise);

  if (exercise.timerOptions) {
    document.querySelectorAll("[data-timer-option]").forEach((btn) => {
      btn.addEventListener("click", () => selectTimerOption(Number(btn.dataset.timerOption)));
    });
    document.querySelector("[data-timer-toggle]").addEventListener("click", toggleTimerStartPause);
    document.querySelector("[data-timer-reset]").addEventListener("click", resetTimer);
    updateTimerUI();
  }

  if (exercise.breathingPacer) {
    document.querySelector("[data-breath-toggle]").addEventListener("click", toggleBreathingPacer);
    updateBreathingUI();
  }

  if (exercise.phases) {
    document.querySelectorAll("[data-phase-index]").forEach((btn) => {
      btn.addEventListener("click", () => {
        stopPhaseAuto();
        state.phaseIndex = Number(btn.dataset.phaseIndex);
        updatePhaseUI();
      });
    });
    document.querySelector("[data-phase-auto]").addEventListener("click", togglePhaseAuto);
    attachSwipe("[data-swipe-zone='phase']", (dir) => {
      stopPhaseAuto();
      const len = exercise.phases.length;
      state.phaseIndex = (state.phaseIndex + dir + len) % len;
      updatePhaseUI();
    });
  }

  if (exercise.mode === "gallery") {
    document.querySelectorAll("[data-gallery-index]").forEach((btn) => {
      btn.addEventListener("click", () => setGalleryIndex(Number(btn.dataset.galleryIndex)));
    });
    document.querySelectorAll("[data-gallery-step]").forEach((btn) => {
      btn.addEventListener("click", () => setGalleryIndex(state.galleryIndex + Number(btn.dataset.galleryStep)));
    });
    attachSwipe("[data-swipe-zone='gallery']", (dir) => {
      setGalleryIndex(state.galleryIndex + dir);
    });
  }
}

function attachSwipe(selector, onSwipe) {
  const el = document.querySelector(selector);
  if (!el) return;
  let startX = 0;
  let startY = 0;

  el.addEventListener(
    "touchstart",
    (e) => {
      if (e.touches.length !== 1) return;
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
    },
    { passive: true }
  );

  el.addEventListener(
    "touchend",
    (e) => {
      if (!e.changedTouches || e.changedTouches.length !== 1) return;
      const dx = e.changedTouches[0].clientX - startX;
      const dy = e.changedTouches[0].clientY - startY;
      if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.2) {
        onSwipe(dx < 0 ? 1 : -1);
      }
    },
    { passive: true }
  );
}

function renderComplete() {
  const routine = getRoutine();
  const title = routine ? routine.title : "Rutina";

  app.innerHTML = `
    <section class="completion-screen animate-in">
      <div class="finish-card">
        <div class="finish-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
        </div>
        <div class="finish-kicker">Sesión finalizada</div>
        <h2>${title} completada</h2>
        <p>Tómate un momento para respirar tranquilo y descansar. Puedes volver al inicio o repetir la tanda cuando quieras.</p>
        <div class="screen-actions">
          <button class="ghost-button" type="button" data-home>Inicio</button>
          <button class="primary-button" type="button" data-repeat>Repetir ${title.toLowerCase()}</button>
        </div>
      </div>
    </section>
  `;

  document.querySelector("[data-home]").addEventListener("click", goHome);
  document.querySelector("[data-repeat]").addEventListener("click", () => {
    if (state.routineId) {
      startRoutine(state.routineId);
    } else {
      goHome();
    }
  });
}

function render() {
  if (homeButton) {
    homeButton.classList.toggle("hidden", state.screen === "home");
  }

  if (state.screen === "home") {
    renderHome();
    return;
  }

  if (state.screen === "complete") {
    renderComplete();
    return;
  }

  renderExercise();
}

// --- Global Listeners ---

if (brandButton) brandButton.addEventListener("click", goHome);
if (homeButton) homeButton.addEventListener("click", goHome);
if (soundButton) {
  soundButton.addEventListener("click", () => {
    state.soundEnabled = !state.soundEnabled;
    updateSoundButton();
    if (state.soundEnabled) playGentleChime();
  });
  updateSoundButton();
}

document.addEventListener("keydown", (event) => {
  if (state.screen !== "exercise") return;
  const exercise = getExercise();
  if (!exercise) return;

  if (event.key === "ArrowRight") {
    if (exercise.mode === "gallery") {
      setGalleryIndex(state.galleryIndex + 1);
    } else if (exercise.phases) {
      stopPhaseAuto();
      state.phaseIndex = (state.phaseIndex + 1) % exercise.phases.length;
      updatePhaseUI();
    }
  } else if (event.key === "ArrowLeft") {
    if (exercise.mode === "gallery") {
      setGalleryIndex(state.galleryIndex - 1);
    } else if (exercise.phases) {
      stopPhaseAuto();
      state.phaseIndex = (state.phaseIndex - 1 + exercise.phases.length) % exercise.phases.length;
      updatePhaseUI();
    }
  }
});

render();
