const upperStretchSlides = [
  { title: "Nuca", image: "assets/exercises/stretch_nuca.webp" },
  { title: "Trapecio", image: "assets/exercises/stretch_trapecio.webp" },
  { title: "Hombro", image: "assets/exercises/stretch_hombro.webp" },
  { title: "Pectoral", image: "assets/exercises/stretch_pectoral.webp" },
  { title: "Interescapular", image: "assets/exercises/stretch_interescapular.webp" },
  { title: "Triceps", image: "assets/exercises/stretch_triceps.webp" },
];

const lowerStretchSlides = [
  { title: "Lumbar", image: "assets/exercises/stretch_lumbar.webp" },
  { title: "Gluteos", image: "assets/exercises/stretch_gluteos.webp" },
  { title: "Isquiotibiales", image: "assets/exercises/stretch_isquiotibiales.webp" },
  { title: "Psoas", image: "assets/exercises/stretch_psoas.webp" },
  { title: "Piramidal", image: "assets/exercises/stretch_piramidal.webp" },
  { title: "Aductores", image: "assets/exercises/stretch_aductores.webp" },
  { title: "Soleo", image: "assets/exercises/stretch_soleo.webp" },
  { title: "Gemelos", image: "assets/exercises/stretch_gemelos.webp" },
  { title: "Cuadriceps", image: "assets/exercises/stretch_cuadriceps.webp" },
];

const routines = [
  {
    id: "tanda-1",
    title: "Tanda 1",
    kicker: "Cuello / Hombro / Torax",
    length: "20-25 min",
    description: "Movilidad, automasaje y activacion superior.",
    exercises: [
      {
        name: "Respiracion abdominal",
        image: "assets/exercises/respiracion_abdominal.webp",
        reps: "3-5 min",
        series: "1 bloque",
        bullets: [
          "Posición: Acostado boca arriba, rodillas flexionadas a 90° sobre una silla. Una mano en el pecho y otra en el abdomen.",
          "Paso 1: Inhala por la nariz intentando que solo se eleve la mano del abdomen, no la del pecho. Exhala lento por la nariz.",
          "Paso 2: Empuja suavemente el abdomen hacia afuera (como formando una \"guatita\"). Debes sentir tensión firme en el abdomen.",
          "Paso 3 (Combinado): Inhala por la nariz y, mientras inhalas, empuja el abdomen hacia afuera. Exhala de forma lenta y controlada."
        ],
        timerOptions: [180, 300],
      },
      {
        name: "Rotacion toracica",
        image: "assets/exercises/rotacion_torax.webp",
        reps: "10 repeticiones",
        series: "3-5 series",
        bullets: [
          "Posición: Acostado de lado, rodillas flexionadas juntas y brazos extendidos.",
          "Ejecución: Abre el brazo superior hacia atrás, rotando el tronco.",
          "Foco: Sigue tu mano con la mirada para acompañar el movimiento.",
          "Clave: Mantén las rodillas pegadas entre sí y al suelo."
        ],
      },
      {
        name: "Extension toracica",
        image: "assets/exercises/extension_torax.webp",
        reps: "3-5 pasadas",
        series: "1 bloque",
        bullets: [
          "Posición: Acostado boca arriba con rodillo (o toalla) bajo la zona media de la espalda.",
          "Ejecución: Lleva los brazos hacia atrás intentando tocar el suelo con las manos.",
          "Clave: El movimiento sale del tórax. NO arquees la zona lumbar.",
          "Vuelve a la posición inicial lentamente."
        ],
      },
      {
        name: "Hombro con baston (opcional)",
        image: "assets/exercises/movilidad_hombro.webp",
        reps: "20 movimientos",
        series: "5 series por direccion",
        bullets: ["Ayuda con el brazo sano.", "Pasa de acostado a de pie.", "Opcional según tolerancia."],
      },
      {
        name: "Presion cuello",
        image: "assets/exercises/presion_cuello.webp",
        reps: "10 movimientos",
        series: "3-5 puntos",
        bullets: ["Presion suave y tolerable.", "Mueve la cabeza lento."],
      },
      {
        name: "Presion torax",
        image: "assets/exercises/presion_torax.webp",
        reps: "10 movimientos",
        series: "3-5 puntos",
        bullets: ["Respira normal.", "Mueve el brazo sin dolor."],
      },
      {
        name: "Flexores profundos",
        image: "assets/exercises/chin_tuck.webp",
        reps: "10 repeticiones",
        series: "2 series",
        bullets: [
          "Posición: Acostado boca arriba, mirando directamente al techo.",
          "Ejecución: Realiza un movimiento corto bajando el mentón hacia la garganta (como asintiendo 'sí').",
          "Clave: NO levantes la cabeza del suelo. Mantiene la presión 5 segundos."
        ],
      },
      {
        name: "Flexores con banda",
        image: "assets/exercises/chin_tuck_banda.webp",
        reps: "10 repeticiones",
        series: "2 series",
        bullets: ["Banda rodeando la nuca.", "Movimiento lento y corto."],
      },
      {
        name: "Retraccion",
        image: "assets/exercises/retraccion.webp",
        reps: "10 repeticiones",
        series: "2 series",
        bullets: [
          "Posición: Sentado o de pie con la espalda derecha.",
          "Ejecución: Junta los omóplatos hacia atrás y hacia abajo.",
          "Clave: Mantén los hombros lejos de las orejas, ¡no encojas el cuello!",
          "Foco: Siente la contracción en la zona entre los omóplatos."
        ],
      },
      {
        name: "Movimiento adelante",
        image: "assets/exercises/movimiento_adelante.webp",
        reps: "10 repeticiones",
        series: "2 series",
        bullets: ["Misma posicion.", "Movimiento contrario y controlado."],
      },
      {
        name: "Rotacion externa",
        image: "assets/exercises/rotacion_externa.webp",
        reps: "10 repeticiones",
        series: "2 series",
        bullets: ["Codos pegados al cuerpo.", "Abre sin mover los codos."],
      },
      {
        name: "Flexion codo",
        image: "assets/exercises/flexion_codo.webp",
        reps: "10 repeticiones",
        series: "2 series",
        bullets: ["Banda fijada abajo.", "No adelantar la cabeza."],
      },
      {
        name: "Elongacion superior",
        mode: "gallery",
        slides: upperStretchSlides,
        reps: "30 segundos",
        series: "3-5 veces",
        bullets: ["Una zona a la vez.", "Respira y baja la tension.", "Calor local al finalizar en caso necesario."],
        timerOptions: [30],
      },
    ],
  },
  {
    id: "tanda-2",
    title: "Tanda 2",
    kicker: "Cadera / Lumbar / Pierna",
    length: "20-25 min",
    description: "Control lumbar, movilidad y fuerza de extremidad inferior.",
    exercises: [
      {
        name: "Respiracion abdominal",
        image: "assets/exercises/respiracion_abdominal.webp",
        reps: "3-5 min",
        series: "1 bloque",
        bullets: [
          "Posición: Acostado boca arriba, rodillas flexionadas a 90° sobre una silla. Una mano en el pecho y otra en el abdomen.",
          "Paso 1: Inhala por la nariz intentando que solo se eleve la mano del abdomen, no la del pecho. Exhala lento por la nariz.",
          "Paso 2: Empuja suavemente el abdomen hacia afuera (como formando una \"guatita\"). Debes sentir tensión firme en el abdomen.",
          "Paso 3 (Combinado): Inhala por la nariz y, mientras inhalas, empuja el abdomen hacia afuera. Exhala de forma lenta y controlada."
        ],
        timerOptions: [180, 300],
      },
      {
        name: "Cadera 90/90",
        image: "assets/exercises/cadera_90_90.webp",
        reps: "10 repeticiones",
        series: "3-5 series",
        bullets: [
          "Posición: Sentado, piernas separadas y manos apoyadas atrás para dar soporte.",
          "Ejecución: Deja caer ambas rodillas hacia un lado, formando ángulos de 90° con tus piernas.",
          "Clave: Mantén el torso lo más erguido posible, evitando recostarte hacia atrás."
        ],
      },
      {
        name: "Movilidad tobillo",
        image: "assets/exercises/movilidad_tobillo.webp",
        reps: "10 repeticiones",
        series: "3-5 series",
        bullets: [
          "Posición: Un pie apoyado firme en el suelo.",
          "Ejecución: Lleva la rodilla hacia adelante, pasando la punta del pie.",
          "Clave: El talón NUNCA debe despegarse del suelo.",
          "Foco: Siente el estiramiento en el tendón de Aquiles y la pantorrilla."
        ],
      },
      {
        name: "Automasaje gluteo",
        image: "assets/exercises/presion_cuello.webp",
        reps: "10 movimientos",
        series: "3-5 puntos",
        bullets: ["Presion tolerable.", "Movimiento lento de cadera."],
      },
      {
        name: "Automasaje muslo",
        image: "assets/exercises/presion_torax.webp",
        reps: "10 movimientos",
        series: "3-5 puntos",
        bullets: ["Busca el punto tenso.", "Relaja al terminar."],
      },
      {
        name: "Automasaje pantorrilla",
        image: "assets/exercises/presion_antebrazo.webp",
        reps: "10 movimientos",
        series: "3-5 puntos",
        bullets: ["No fuerces el dolor.", "Mueve el pie suave."],
      },
      {
        name: "Elevacion de piernas",
        image: "assets/exercises/elevacion_piernas.webp",
        reps: "5-10 repeticiones",
        series: "2 series",
        bullets: ["Lumbar pegada al suelo.", "Alterna sin perder control."],
      },
      {
        name: "Presion rodilla",
        image: "assets/exercises/presion_rodilla.webp",
        reps: "10 repeticiones",
        series: "2 series",
        bullets: ["Presiona hacia abajo.", "No eleves la cadera."],
        timerOptions: [5],
      },
      {
        name: "Aduccion cadera",
        image: "assets/exercises/aduccion_cadera.webp",
        reps: "10 repeticiones",
        series: "2 series",
        bullets: ["Aprieta la pelota.", "Mantiene 5 segundos."],
        timerOptions: [5],
      },
      {
        name: "Abduccion cadera",
        image: "assets/exercises/abduccion_cadera.webp",
        reps: "10 repeticiones",
        series: "2 series",
        bullets: ["Sube lento la rodilla.", "No pierdas la alineacion."],
        timerOptions: [5],
      },
      {
        name: "Tobillo multidireccional",
        image: "assets/exercises/tobillo_multidireccional.webp",
        reps: "10 repeticiones",
        series: "2 series",
        bullets: ["Abajo, afuera y adentro.", "Movimiento continuo y limpio."],
      },
      {
        name: "Puente gluteos",
        image: "assets/exercises/puente_gluteos.webp",
        reps: "10 repeticiones",
        series: "2 series",
        bullets: [
          "Posición: Acostado boca arriba, rodillas flexionadas y plantas apoyadas cerca de los glúteos.",
          "Ejecución: Aprieta los glúteos y eleva la cadera hasta formar una línea recta.",
          "Clave: La fuerza sale de los glúteos, NO empujes con la espalda baja ni la arquees.",
          "Baja lentamente controlando el peso."
        ],
      },
      {
        name: "Equilibrio unipodal",
        image: "assets/exercises/equilibrio_unipodal.webp",
        reps: "10 repeticiones",
        series: "2 series",
        bullets: ["Sin usar los brazos.", "Sube el nivel si se siente facil."],
        timerOptions: [10],
      },
      {
        name: "Elongacion inferior",
        mode: "gallery",
        slides: lowerStretchSlides,
        reps: "30 segundos",
        series: "3-5 veces",
        bullets: ["Una zona por vez.", "Respira y evita rebotes.", "Calor local al finalizar en caso necesario."],
        timerOptions: [30],
      },
    ],
  },
  {
    id: "express",
    title: "Express",
    kicker: "12-15 min",
    length: "12-15 min",
    description: "Seleccion rapida para dias cortos.",
    exercises: [
      {
        name: "Respiracion abdominal",
        image: "assets/exercises/respiracion_abdominal.webp",
        reps: "3 min",
        series: "1 bloque",
        bullets: [
          "Posición: Acostado boca arriba, rodillas flexionadas a 90° sobre una silla. Una mano en el pecho y otra en el abdomen.",
          "Paso 1: Inhala por la nariz intentando que solo se eleve la mano del abdomen, no la del pecho. Exhala lento por la nariz.",
          "Paso 2: Empuja suavemente el abdomen hacia afuera (como formando una \"guatita\"). Debes sentir tensión firme en el abdomen.",
          "Paso 3 (Combinado): Inhala por la nariz y, mientras inhalas, empuja el abdomen hacia afuera. Exhala de forma lenta y controlada."
        ],
        timerOptions: [180],
      },
      {
        name: "Rotacion toracica",
        image: "assets/exercises/rotacion_torax.webp",
        reps: "10 repeticiones",
        series: "2 series",
        bullets: ["Sigue la mano.", "Rodilla fija."],
      },
      {
        name: "Cadera 90/90",
        image: "assets/exercises/cadera_90_90.webp",
        reps: "10 repeticiones",
        series: "2 series",
        bullets: ["Lado a lado.", "Espalda erguida."],
      },
      {
        name: "Movilidad tobillo",
        image: "assets/exercises/movilidad_tobillo.webp",
        reps: "10 repeticiones",
        series: "2 series",
        bullets: ["Talon abajo.", "Lleva la tibia al frente."],
      },
      {
        name: "Flexores profundos",
        image: "assets/exercises/chin_tuck.webp",
        reps: "10 repeticiones",
        series: "2 series",
        bullets: ["Si corto.", "Sin levantar la cabeza."],
      },
      {
        name: "Puente gluteos",
        image: "assets/exercises/puente_gluteos.webp",
        reps: "10 repeticiones",
        series: "2 series",
        bullets: ["Activa gluteos.", "Sin arquear la lumbar."],
      },
      {
        name: "Equilibrio unipodal",
        image: "assets/exercises/equilibrio_unipodal.webp",
        reps: "10 segundos",
        series: "2 series",
        bullets: ["Sin usar los brazos.", "Controla la respiracion."],
        timerOptions: [10],
      },
      {
        name: "Elongaciones",
        mode: "gallery",
        slides: [
          upperStretchSlides[0],
          upperStretchSlides[1],
          lowerStretchSlides[1],
          lowerStretchSlides[3],
          lowerStretchSlides[8],
        ],
        reps: "30 segundos",
        series: "2-3 veces",
        bullets: ["Desliza y elige una zona.", "Sin rebotes."],
        timerOptions: [30],
      },
    ],
  },
];

const app = document.getElementById("app");
const brandButton = document.getElementById("brandButton");
const homeButton = document.getElementById("homeButton");

function goHome() {
  stopTimer();
  state.screen = "home";
  state.routineId = null;
  state.exerciseIndex = 0;
  state.galleryIndex = 0;
  state.timerSelected = null;
  render();
}

if (brandButton) brandButton.addEventListener("click", goHome);
if (homeButton) homeButton.addEventListener("click", goHome);

const state = {
  screen: "home",
  routineId: null,
  exerciseIndex: 0,
  galleryIndex: 0,
  timerSeconds: 0,
  timerSelected: null,
  timerStartedAt: 0,
  timerInterval: null,
};

let wakeLock = null;

async function requestWakeLock() {
  try {
    if ('wakeLock' in navigator) {
      wakeLock = await navigator.wakeLock.request('screen');
      console.log('Wake Lock is active');
    }
  } catch (err) {
    console.error(`Wake Lock error: ${err.name}, ${err.message}`);
  }
}

function releaseWakeLock() {
  if (wakeLock !== null) {
    wakeLock.release().then(() => {
      wakeLock = null;
      console.log('Wake Lock was released');
    });
  }
}

function getRoutine() {
  return routines.find((routine) => routine.id === state.routineId) || null;
}

function getExercise() {
  const routine = getRoutine();
  return routine ? routine.exercises[state.exerciseIndex] : null;
}

function formatSeconds(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function startRoutine(routineId) {
  stopTimer();
  requestWakeLock();
  state.screen = "exercise";
  state.routineId = routineId;
  state.exerciseIndex = 0;
  state.galleryIndex = 0;
  state.timerSelected = null;
  render();
}

function goBack() {
  if (state.exerciseIndex === 0) {
    stopTimer();
    releaseWakeLock();
    state.screen = "home";
    state.routineId = null;
    render();
    return;
  }

  stopTimer();
  state.exerciseIndex -= 1;
  state.galleryIndex = 0;
  state.timerSelected = null;
  render();
}

function completeExercise() {
  const routine = getRoutine();
  if (!routine) {
    return;
  }

  stopTimer();

  if (state.exerciseIndex >= routine.exercises.length - 1) {
    releaseWakeLock();
    state.screen = "complete";
    render();
    return;
  }

  state.exerciseIndex += 1;
  state.galleryIndex = 0;
  state.timerSelected = null;
  render();
}

function setTimerOption(seconds) {
  if (state.timerSelected === seconds && state.timerSeconds > 0) {
    return;
  }

  stopTimer(false);
  state.timerSelected = seconds;
  state.timerSeconds = seconds;
  render();
}

function startTimer() {
  const exercise = getExercise();
  const fallback = exercise && exercise.timerOptions ? exercise.timerOptions[0] : null;
  const target = state.timerSelected || fallback;

  if (!target) {
    return;
  }

  stopTimer(false);
  state.timerSelected = target;
  state.timerSeconds = target;
  state.timerStartedAt = Date.now();

  state.timerInterval = window.setInterval(() => {
    const elapsed = Math.floor((Date.now() - state.timerStartedAt) / 1000);
    const remaining = Math.max(target - elapsed, 0);
    state.timerSeconds = remaining;
    updateTimerDisplay();

    if (remaining === 0) {
      stopTimer(false);
      updateTimerDisplay();
      if ('vibrate' in navigator) {
        navigator.vibrate([300, 100, 300, 100, 300]);
      }
    }
  }, 250);

  render();
}

function stopTimer(resetSelection = true) {
  if (state.timerInterval) {
    window.clearInterval(state.timerInterval);
    state.timerInterval = null;
  }

  if (resetSelection) {
    state.timerSelected = null;
  }

  state.timerSeconds = 0;
}

function updateTimerDisplay() {
  const timerDisplay = document.querySelector("[data-timer-display]");
  if (!timerDisplay) {
    return;
  }

  timerDisplay.textContent = formatSeconds(state.timerSeconds);
}

function setGalleryIndex(nextIndex) {
  state.galleryIndex = nextIndex;
  render();
}

function renderHome() {
  app.innerHTML = `
    <section class="home-screen">
      <div class="hero">
        <div class="eyebrow">Klgo. Sebastián Dittus Schleef</div>
        <h1>Guía de autocuidado</h1>
        <p>Realiza tus ejercicios de kinesiología de forma guiada, paso a paso y sin distracciones.</p>
      </div>
      <div class="routine-grid">
        ${routines
          .map(
            (routine) => `
              <button class="routine-card" type="button" data-routine="${routine.id}">
                <span class="chip">${routine.length}</span>
                <h2>${routine.title}</h2>
                <p>${routine.kicker}</p>
                <div class="start-row">
                  <span class="routine-length">${routine.description}</span>
                  <span class="start-arrow">&rarr;</span>
                </div>
              </button>
            `
          )
          .join("")}
      </div>
    </section>
  `;

  document.querySelectorAll("[data-routine]").forEach((button) => {
    button.addEventListener("click", () => startRoutine(button.dataset.routine));
  });
}

function renderExercise() {
  const routine = getRoutine();
  const exercise = getExercise();

  if (!routine || !exercise) {
    renderHome();
    return;
  }

  const totalExercises = routine.exercises.length;
  const progressValue = Math.round(((state.exerciseIndex + 1) / totalExercises) * 100);
  const progressText = `${state.exerciseIndex + 1} / ${totalExercises}`;

  let mediaMarkup = "";

  if (exercise.mode === "gallery") {
    const slideIndex = Math.min(state.galleryIndex, exercise.slides.length - 1);
    const slide = exercise.slides[slideIndex];

    mediaMarkup = `
      <div class="media-card">
        <div class="gallery-frame">
          <div class="gallery-top">
            <div>
              <div class="gallery-label">Elongacion</div>
              <h3 class="gallery-title">${slide.title}</h3>
            </div>
            <div class="gallery-label">${slideIndex + 1} / ${exercise.slides.length}</div>
          </div>
          <img class="gallery-image" src="${slide.image}" alt="${slide.title}" loading="eager">
          <div class="gallery-bottom">
            <button class="gallery-button" type="button" data-gallery-step="-1" aria-label="Anterior">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="15 18 9 12 15 6"></polyline>
              </svg>
            </button>
            <div class="gallery-dots">
              ${exercise.slides
                .map(
                  (_, index) =>
                    `<button class="gallery-dot ${index === slideIndex ? "is-active" : ""}" type="button" data-gallery-index="${index}" aria-label="Ir a ${index + 1}"></button>`
                )
                .join("")}
            </div>
            <button class="gallery-button" type="button" data-gallery-step="1" aria-label="Siguiente">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="9 18 15 12 9 6"></polyline>
              </svg>
            </button>
          </div>
        </div>
      </div>
    `;
  } else {
    mediaMarkup = `
      <div class="media-card">
        <img class="exercise-image" src="${exercise.image}" alt="${exercise.name}" loading="eager">
      </div>
    `;
  }

  const timerMarkup = exercise.timerOptions
    ? `
      <section class="timer-card">
        <div class="timer-head">
          <div>
            <div class="timer-label">Temporizador</div>
            <div class="timer-display" data-timer-display>${formatSeconds(state.timerSeconds)}</div>
          </div>
          <div class="gallery-label">${state.timerInterval ? "En curso" : "Listo para iniciar"}</div>
        </div>
        <div class="timer-actions">
          ${exercise.timerOptions
            .map(
              (seconds) => `
                <button class="chip ${seconds === state.timerSelected ? "is-active" : ""}" type="button" data-timer-option="${seconds}">
                  ${seconds >= 60 ? `${Math.floor(seconds / 60)} min` : `${seconds} seg`}
                </button>
              `
            )
            .join("")}
        </div>
        <button class="secondary-button" type="button" data-timer-start>INICIAR</button>
      </section>
    `
    : "";

  app.innerHTML = `
    <section class="exercise-screen">
      <div class="exercise-panel">
        <div class="exercise-visual">
          <div class="progress-card">
            <div class="progress-ring" style="--progress:${progressValue}%">
              <span>${progressText}</span>
            </div>
            <div>
              <p class="progress-title">${routine.title}</p>
              <p class="progress-subtitle">${routine.kicker}</p>
            </div>
          </div>
          ${mediaMarkup}
        </div>
        <div class="exercise-content">
          <section class="detail-card">
            <div class="eyebrow">Paso actual</div>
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
            <div class="bullets">
              ${exercise.bullets.map((bullet) => `<div class="bullet">${bullet}</div>`).join("")}
            </div>
          </section>
          ${timerMarkup}
          <div class="screen-actions">
            <button class="ghost-button" type="button" data-back>Atras</button>
            <button class="primary-button" type="button" data-done>HECHO</button>
          </div>
        </div>
      </div>
    </section>
  `;

  document.querySelector("[data-back]").addEventListener("click", goBack);
  document.querySelector("[data-done]").addEventListener("click", completeExercise);

  if (exercise.timerOptions) {
    document.querySelectorAll("[data-timer-option]").forEach((button) => {
      button.addEventListener("click", () => setTimerOption(Number(button.dataset.timerOption)));
    });

    document.querySelector("[data-timer-start]").addEventListener("click", startTimer);
  }

  if (exercise.mode === "gallery") {
    document.querySelectorAll("[data-gallery-index]").forEach((button) => {
      button.addEventListener("click", () => setGalleryIndex(Number(button.dataset.galleryIndex)));
    });

    document.querySelectorAll("[data-gallery-step]").forEach((button) => {
      button.addEventListener("click", () => {
        const nextIndex =
          (state.galleryIndex + Number(button.dataset.galleryStep) + exercise.slides.length) %
          exercise.slides.length;
        setGalleryIndex(nextIndex);
      });
    });
  }
}

function renderComplete() {
  const routine = getRoutine();
  const title = routine ? routine.title : "Rutina";

  app.innerHTML = `
    <section class="completion-screen">
      <div class="finish-card">
        <div class="finish-kicker">Rutina terminada</div>
        <h2>${title} lista</h2>
        <p>Sin guardar progreso. Sin pasos extra. Cuando quieras, volvemos a empezar.</p>
        <div class="screen-actions">
          <button class="ghost-button" type="button" data-home>Inicio</button>
          <button class="primary-button" type="button" data-repeat>Repetir rutina</button>
        </div>
      </div>
    </section>
  `;

  document.querySelector("[data-home]").addEventListener("click", () => {
    state.screen = "home";
    state.routineId = null;
    render();
  });

  document.querySelector("[data-repeat]").addEventListener("click", () => {
    state.screen = "exercise";
    state.exerciseIndex = 0;
    state.galleryIndex = 0;
    render();
  });
}

function render() {
  const homeButton = document.getElementById("homeButton");
  if (homeButton) {
    if (state.screen === "home") {
      homeButton.classList.add("hidden");
    } else {
      homeButton.classList.remove("hidden");
    }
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

render();



