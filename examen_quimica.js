/* ══════════════════════════════════════════════════════
   EXAMEN — LA MATERIA Y SUS TRANSFORMACIONES · UANL
   JavaScript: base de datos, lógica y canvas de fondo
══════════════════════════════════════════════════════ */

/* ════════════════════════════════════════════════════
   BASE DE DATOS — 40 preguntas, 4 etapas + tema general
════════════════════════════════════════════════════ */
const DB = [

  /* ── Etapa 1: Fundamentos básicos de la química ── */
  {
    id: 1,
    etapa: "Etapa 1: Fundamentos básicos de la química",
    pregunta: "¿Cuál es el objeto de estudio principal de la química?",
    opciones: [
      "Los seres vivos y sus procesos biológicos",
      "La materia y los cambios que ocurren en ella",
      "Las fuerzas gravitacionales entre los cuerpos",
      "Los fenómenos electromagnéticos en el vacío"
    ],
    correcta: 1
  },
  {
    id: 2,
    etapa: "Etapa 1: Fundamentos básicos de la química",
    pregunta: "¿Qué ciencia sentó las bases de la química moderna en el siglo XVIII con la ley de la conservación de la materia?",
    opciones: [
      "John Dalton",
      "Antoine Lavoisier",
      "Ernest Rutherford",
      "Niels Bohr"
    ],
    correcta: 1
  },
  {
    id: 3,
    etapa: "Etapa 1: Fundamentos básicos de la química",
    pregunta: "¿Qué enunciado expresa la ley de la conservación de la materia?",
    opciones: [
      "La materia se puede crear a partir de la energía bajo presión extrema",
      "La materia no se crea ni se destruye, solo se transforma",
      "La masa de un cuerpo disminuye al aumentar su temperatura",
      "La energía se conserva siempre en forma de calor"
    ],
    correcta: 1
  },
  {
    id: 4,
    etapa: "Etapa 1: Fundamentos básicos de la química",
    pregunta: "¿Qué es la materia según su definición formal?",
    opciones: [
      "Todo lo que emite luz o calor en el universo",
      "Todo lo que ocupa un lugar en el espacio y tiene masa",
      "La energía contenida en los átomos de un cuerpo",
      "El conjunto de partículas subatómicas sin masa definida"
    ],
    correcta: 1
  },
  {
    id: 5,
    etapa: "Etapa 1: Fundamentos básicos de la química",
    pregunta: "¿Cuál es la diferencia entre una mezcla homogénea y una heterogénea?",
    opciones: [
      "La homogénea tiene más de tres componentes; la heterogénea, solo dos",
      "La homogénea tiene composición uniforme; la heterogénea presenta fases distintas visibles",
      "La homogénea solo existe en estado gaseoso; la heterogénea en estado sólido",
      "No existe diferencia real entre ambas; el término es solo convencional"
    ],
    correcta: 1
  },
  {
    id: 6,
    etapa: "Etapa 1: Fundamentos básicos de la química",
    pregunta: "¿Qué método de separación se emplea para separar un sólido insoluble de un líquido mediante un material poroso?",
    opciones: [
      "Decantación",
      "Cristalización",
      "Filtración",
      "Destilación fraccionada"
    ],
    correcta: 2
  },
  {
    id: 7,
    etapa: "Etapa 1: Fundamentos básicos de la química",
    pregunta: "¿Cuál de los siguientes es un ejemplo de mezcla homogénea (solución)?",
    opciones: [
      "Agua con arena",
      "Leche",
      "Agua con sal (salmuera)",
      "Agua con aceite"
    ],
    correcta: 2
  },
  {
    id: 8,
    etapa: "Etapa 1: Fundamentos básicos de la química",
    pregunta: "¿Qué tipo de cambio ocurre al doblar una hoja de aluminio?",
    opciones: [
      "Cambio químico, porque se altera la composición interna",
      "Cambio físico, porque solo se afecta la forma sin modificar la composición interna",
      "Cambio nuclear, porque se liberan partículas subatómicas",
      "Cambio endotérmico, porque absorbe calor del entorno"
    ],
    correcta: 1
  },
  {
    id: 9,
    etapa: "Etapa 1: Fundamentos básicos de la química",
    pregunta: "¿Cuál de las siguientes transformaciones de estado es un cambio endotérmico?",
    opciones: [
      "Solidificación",
      "Condensación",
      "Deposición",
      "Fusión"
    ],
    correcta: 3
  },
  {
    id: 10,
    etapa: "Etapa 1: Fundamentos básicos de la química",
    pregunta: "La destilación fraccionada se usa principalmente para separar:",
    opciones: [
      "Un sólido cristalizado de una disolución",
      "Glóbulos rojos de su plasma en la sangre",
      "Varios líquidos con puntos de ebullición diferentes pero próximos entre sí",
      "Un líquido de un sólido insoluble mediante un embudo"
    ],
    correcta: 2
  },
  {
    id: 11,
    etapa: "Etapa 1: Fundamentos básicos de la química",
    pregunta: "¿Qué propiedad de la materia establece que a mayor masa, mayor resistencia al cambio de movimiento?",
    opciones: [
      "Porosidad",
      "Impenetrabilidad",
      "Inercia",
      "Volumen"
    ],
    correcta: 2
  },

  /* ── Etapa 2: Estructura atómica y elementos químicos ── */
  {
    id: 12,
    etapa: "Etapa 2: Estructura atómica y elementos químicos",
    pregunta: "¿Quién propuso la primera teoría atómica científica moderna?",
    opciones: [
      "Ernest Rutherford",
      "Niels Bohr",
      "John Dalton",
      "J. J. Thomson"
    ],
    correcta: 2
  },
  {
    id: 13,
    etapa: "Etapa 2: Estructura atómica y elementos químicos",
    pregunta: "¿En qué consiste el modelo atómico de J. J. Thomson?",
    opciones: [
      "El átomo es una esfera compacta de carga positiva con electrones incrustados",
      "El átomo tiene un núcleo central con electrones girando en órbitas fijas",
      "El átomo es una nube de probabilidad definida por números cuánticos",
      "El átomo es una esfera indivisible sin carga eléctrica"
    ],
    correcta: 0
  },
  {
    id: 14,
    etapa: "Etapa 2: Estructura atómica y elementos químicos",
    pregunta: "¿Qué descubrió Ernest Rutherford con su experimento de la lámina de oro?",
    opciones: [
      "Que los electrones se mueven en órbitas circulares alrededor del núcleo",
      "Que el átomo tiene un núcleo pequeño, denso y cargado positivamente",
      "Que los átomos son esferas sólidas e indivisibles",
      "Que la carga eléctrica está distribuida uniformemente en el átomo"
    ],
    correcta: 1
  },
  {
    id: 15,
    etapa: "Etapa 2: Estructura atómica y elementos químicos",
    pregunta: "¿Qué propuso Niels Bohr sobre la estructura del átomo?",
    opciones: [
      "Que los electrones se distribuyen en una nube de probabilidad",
      "Que los electrones no tienen carga eléctrica definida",
      "Que el átomo tiene la estructura de un sistema planetario con electrones en órbitas definidas",
      "Que el núcleo está formado únicamente por protones"
    ],
    correcta: 2
  },
  {
    id: 16,
    etapa: "Etapa 2: Estructura atómica y elementos químicos",
    pregunta: "¿Qué son los números cuánticos n, ℓ, m y s?",
    opciones: [
      "Parámetros que describen la posición y el estado de un electrón en el átomo",
      "Las cuatro fuerzas fundamentales que actúan dentro del núcleo",
      "Los cuatro estados de agregación de la materia a nivel subatómico",
      "Las proporciones de protones, neutrones y electrones en el átomo"
    ],
    correcta: 0
  },
  {
    id: 17,
    etapa: "Etapa 2: Estructura atómica y elementos químicos",
    pregunta: "¿Qué establece el Principio de exclusión de Pauli?",
    opciones: [
      "Que ningún electrón puede ocupar el mismo orbital que un protón",
      "Que dos electrones en el mismo átomo no pueden tener los cuatro números cuánticos iguales",
      "Que los electrones giran siempre en el mismo sentido alrededor del núcleo",
      "Que el número de neutrones siempre es mayor al de protones"
    ],
    correcta: 1
  },
  {
    id: 18,
    etapa: "Etapa 2: Estructura atómica y elementos químicos",
    pregunta: "¿Qué indica el número atómico de un elemento?",
    opciones: [
      "El número de neutrones en el núcleo del átomo",
      "La masa total del átomo incluyendo electrones",
      "El número de protones en el núcleo del átomo",
      "La cantidad de orbitales disponibles en el átomo"
    ],
    correcta: 2
  },
  {
    id: 19,
    etapa: "Etapa 2: Estructura atómica y elementos químicos",
    pregunta: "¿Qué estudia la teoría ondulatoria del átomo?",
    opciones: [
      "El movimiento de las olas del mar como analogía del comportamiento nuclear",
      "El comportamiento de los electrones como ondas con probabilidades de localización",
      "La propagación de ondas sonoras en materiales sólidos",
      "El espectro de absorción de la luz en los metales"
    ],
    correcta: 1
  },
  {
    id: 20,
    etapa: "Etapa 2: Estructura atómica y elementos químicos",
    pregunta: "¿Quiénes descubrieron el polonio y el radio estudiando la radiactividad?",
    opciones: [
      "Niels Bohr y Werner Heisenberg",
      "John Dalton y Antoine Lavoisier",
      "Pierre y Marie Curie",
      "Albert Einstein y Ernest Rutherford"
    ],
    correcta: 2
  },

  /* ── Etapa 3: Tabla periódica y enlaces químicos ── */
  {
    id: 21,
    etapa: "Etapa 3: Tabla periódica y enlaces químicos",
    pregunta: "¿Quién organizó la tabla periódica de los elementos según sus pesos atómicos?",
    opciones: [
      "John Dalton",
      "Niels Bohr",
      "Dimitri Mendeléyev",
      "Ernest Rutherford"
    ],
    correcta: 2
  },
  {
    id: 22,
    etapa: "Etapa 3: Tabla periódica y enlaces químicos",
    pregunta: "¿Qué representan los grupos (o familias) en la tabla periódica?",
    opciones: [
      "Elementos con el mismo número de neutrones en el núcleo",
      "Columnas verticales de elementos con propiedades químicas similares",
      "Filas horizontales de elementos ordenadas por masa creciente",
      "Elementos que solo existen en estado gaseoso a temperatura ambiente"
    ],
    correcta: 1
  },
  {
    id: 23,
    etapa: "Etapa 3: Tabla periódica y enlaces químicos",
    pregunta: "¿Qué son los metaloides en la tabla periódica?",
    opciones: [
      "Elementos con propiedades intermedias entre metales y no metales",
      "Elementos que solo reaccionan con ácidos fuertes",
      "Metales pesados con alta densidad y brillo intenso",
      "Gases nobles que no forman compuestos bajo ninguna condición"
    ],
    correcta: 0
  },
  {
    id: 24,
    etapa: "Etapa 3: Tabla periódica y enlaces químicos",
    pregunta: "¿Qué representa la electronegatividad de un elemento?",
    opciones: [
      "La capacidad del átomo de ceder electrones a otro átomo",
      "La atracción que ejerce el átomo sobre los electrones compartidos en un enlace",
      "El número de electrones que puede perder un metal alcalino",
      "La carga total del núcleo de un átomo"
    ],
    correcta: 1
  },
  {
    id: 25,
    etapa: "Etapa 3: Tabla periódica y enlaces químicos",
    pregunta: "¿Qué es la estructura electrónica puntual de Lewis?",
    opciones: [
      "Un diagrama que muestra la distribución de neutrones en el núcleo",
      "Una representación de los electrones de valencia de un átomo mediante puntos",
      "Un gráfico que muestra la configuración electrónica completa de un átomo",
      "Un esquema de los orbitales s, p, d y f de cada nivel energético"
    ],
    correcta: 1
  },
  {
    id: 26,
    etapa: "Etapa 3: Tabla periódica y enlaces químicos",
    pregunta: "¿Qué establece la regla del octeto en la formación de enlaces?",
    opciones: [
      "Que los átomos tienden a compartir exactamente 8 pares de electrones",
      "Que los átomos ganan, pierden o comparten electrones para tener 8 en su capa de valencia",
      "Que todo enlace covalente involucra exactamente 8 electrones compartidos",
      "Que los metales siempre ceden 8 electrones al formar iones"
    ],
    correcta: 1
  },
  {
    id: 27,
    etapa: "Etapa 3: Tabla periódica y enlaces químicos",
    pregunta: "¿Cómo se ordenan los elementos en los periodos de la tabla periódica?",
    opciones: [
      "En columnas según su electronegatividad decreciente",
      "En filas horizontales según el número atómico creciente",
      "En grupos según su estado físico a 25 °C",
      "En diagonales según su configuración de electrones externos"
    ],
    correcta: 1
  },
  {
    id: 28,
    etapa: "Etapa 3: Tabla periódica y enlaces químicos",
    pregunta: "¿Qué son las fuerzas intermoleculares?",
    opciones: [
      "Las fuerzas que mantienen unidos los protones y neutrones en el núcleo",
      "Las interacciones atractivas entre moléculas distintas que influyen en sus propiedades físicas",
      "Los enlaces covalentes que comparten pares de electrones dentro de la molécula",
      "Las repulsiones entre núcleos de átomos con carga positiva"
    ],
    correcta: 1
  },
  {
    id: 29,
    etapa: "Etapa 3: Tabla periódica y enlaces químicos",
    pregunta: "Los bloques s, p, d y f de la tabla periódica indican:",
    opciones: [
      "Los estados físicos de los elementos a temperatura ambiente",
      "El último tipo de orbital que se llena según la configuración electrónica del elemento",
      "El número de periodos en que aparece cada familia de elementos",
      "La reactividad relativa de los elementos frente al oxígeno"
    ],
    correcta: 1
  },

  /* ── Etapa 4: Formulación de compuestos inorgánicos ── */
  {
    id: 30,
    etapa: "Etapa 4: Formulación de compuestos inorgánicos",
    pregunta: "¿Qué son los estados de oxidación de un elemento en un compuesto?",
    opciones: [
      "El número de electrones totales que posee el átomo neutro",
      "La carga eléctrica que tendría el átomo si los electrones de enlace se asignaran al elemento más electronegativo",
      "El número de neutrones extra que adquiere un átomo al ionizarse",
      "La valencia máxima que puede alcanzar un elemento no metal"
    ],
    correcta: 1
  },
  {
    id: 31,
    etapa: "Etapa 4: Formulación de compuestos inorgánicos",
    pregunta: "¿Cuál es la diferencia entre un ión monátomico y uno poliatómico?",
    opciones: [
      "El monátomico solo existe en estado sólido; el poliatómico solo en estado gaseoso",
      "El monátomico está formado por un solo átomo con carga; el poliatómico está formado por varios átomos unidos con carga neta",
      "El monátomico siempre tiene carga positiva; el poliatómico siempre negativa",
      "No existe diferencia relevante entre ambos tipos de iones"
    ],
    correcta: 1
  },
  {
    id: 32,
    etapa: "Etapa 4: Formulación de compuestos inorgánicos",
    pregunta: "¿Cómo se clasifican los compuestos químicos inorgánicos según su función química?",
    opciones: [
      "En orgánicos e inorgánicos, según su origen natural o sintético",
      "En ácidos, bases, sales y óxidos",
      "En metálicos y no metálicos según sus propiedades físicas",
      "En monovalentes, bivalentes y trivalentes según su número de enlaces"
    ],
    correcta: 1
  },
  {
    id: 33,
    etapa: "Etapa 4: Formulación de compuestos inorgánicos",
    pregunta: "¿Qué son los ácidos en química inorgánica?",
    opciones: [
      "Compuestos que en disolución acuosa liberan iones OH⁻",
      "Compuestos que en disolución acuosa liberan iones H⁺",
      "Sales formadas por la combinación de un metal con un no metal",
      "Óxidos de no metales que reaccionan con el agua"
    ],
    correcta: 1
  },
  {
    id: 34,
    etapa: "Etapa 4: Formulación de compuestos inorgánicos",
    pregunta: "¿Qué son las bases (hidróxidos) en química inorgánica?",
    opciones: [
      "Compuestos que en solución acuosa liberan iones H⁺",
      "Compuestos formados por un metal unido a uno o más grupos hidroxilo (OH⁻)",
      "Mezclas homogéneas de un metal y un no metal disueltos en agua",
      "Óxidos ácidos que neutralizan soluciones de sales"
    ],
    correcta: 1
  },
  {
    id: 35,
    etapa: "Etapa 4: Formulación de compuestos inorgánicos",
    pregunta: "¿Cómo se forman las sales en química inorgánica?",
    opciones: [
      "Por la unión directa de dos metales a alta temperatura",
      "Por la reacción de un ácido con una base (neutralización)",
      "Por la sublimación de óxidos metálicos en presencia de agua",
      "Por la descomposición térmica de carbonatos ácidos"
    ],
    correcta: 1
  },
  {
    id: 36,
    etapa: "Etapa 4: Formulación de compuestos inorgánicos",
    pregunta: "¿Cuál es la nomenclatura química?",
    opciones: [
      "El sistema para medir la masa atómica de los elementos con equipos especializados",
      "El conjunto de reglas y sistemas para nombrar correctamente los compuestos químicos",
      "El procedimiento experimental para identificar sustancias puras por destilación",
      "El método para calcular el número de moles de una reacción química"
    ],
    correcta: 1
  },
  {
    id: 37,
    etapa: "Etapa 4: Formulación de compuestos inorgánicos",
    pregunta: "¿Qué son los óxidos en química inorgánica?",
    opciones: [
      "Compuestos formados por la combinación de un elemento con nitrógeno",
      "Compuestos formados por la combinación de un elemento con oxígeno",
      "Sales neutras que no reaccionan con ácidos ni con bases",
      "Soluciones saturadas de metales alcalinos en agua destilada"
    ],
    correcta: 1
  },

  /* ── Tema general: Energía y contexto histórico ── */
  {
    id: 38,
    etapa: "Etapa 1: Fundamentos básicos de la química",
    pregunta: "¿Qué ley establece que la materia y la energía pueden transformarse mutuamente pero su suma total en el universo no varía?",
    opciones: [
      "Ley de la conservación de la materia (Lavoisier)",
      "Ley de la conservación de la materia y la energía",
      "Ley de la inercia (Newton)",
      "Ley de la atracción universal de masas"
    ],
    correcta: 1
  },
  {
    id: 39,
    etapa: "Etapa 1: Fundamentos básicos de la química",
    pregunta: "¿Cuál es la diferencia entre propiedades físicas y propiedades químicas de la materia?",
    opciones: [
      "Las físicas solo se miden en laboratorio; las químicas solo en la naturaleza",
      "Las físicas se observan sin cambiar la composición interna; las químicas implican un cambio en la estructura interna de la sustancia",
      "Las físicas son exclusivas de los gases; las químicas de los sólidos",
      "Las físicas son propiedades generales; las químicas son propiedades específicas de los metales"
    ],
    correcta: 1
  },
  {
    id: 40,
    etapa: "Etapa 2: Estructura atómica y elementos químicos",
    pregunta: "¿Qué es un compuesto químico?",
    opciones: [
      "La forma más simple de materia, imposible de descomponer por medios químicos",
      "Una mezcla heterogénea de dos o más elementos en proporción variable",
      "Una sustancia formada por la combinación de dos o más elementos en proporción definida, que puede descomponerse por procesos químicos",
      "Un elemento con número atómico superior a 92 en la tabla periódica"
    ],
    correcta: 2
  }
];

/* ══ ESTADO GLOBAL ══ */
let preguntasActivas = [];
let respuestas = {};

/* ══════════════════════════════════════════════════
   CANVAS — Partículas flotantes (átomos/moléculas)
══════════════════════════════════════════════════ */
(function initCanvas() {
  const canvas = document.getElementById('canvas-bg');
  const ctx    = canvas.getContext('2d');
  let W, H, particles;

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  function createParticles() {
    particles = Array.from({ length: 55 }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      r: Math.random() * 2.5 + 1,
      vx: (Math.random() - .5) * .35,
      vy: (Math.random() - .5) * .35,
      alpha: Math.random() * .35 + .08,
      color: ['#fbbf24','#60a5fa','#34d399','#f87171','#c4b5fd'][Math.floor(Math.random()*5)]
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);

    // Líneas de conexión entre partículas cercanas
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 130) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(251,191,36,${.06 * (1 - dist / 130)})`;
          ctx.lineWidth = .6;
          ctx.stroke();
        }
      }
    }

    // Partículas
    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = p.alpha;
      ctx.fill();
      ctx.globalAlpha = 1;

      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > W) p.vx *= -1;
      if (p.y < 0 || p.y > H) p.vy *= -1;
    });

    requestAnimationFrame(draw);
  }

  resize();
  createParticles();
  draw();
  window.addEventListener('resize', () => { resize(); createParticles(); });
})();

/* ══════════════════════════════════════════════════
   SELECCIÓN ALEATORIA — Garantiza cobertura de etapas
══════════════════════════════════════════════════ */
function seleccionarPreguntas() {
  const porEtapa = {};
  DB.forEach(p => {
    if (!porEtapa[p.etapa]) porEtapa[p.etapa] = [];
    porEtapa[p.etapa].push(p);
  });

  const etapas = Object.keys(porEtapa);
  const seleccionadas = [];

  // Mínimo 1 garantizada por etapa
  etapas.forEach(etapa => {
    const pool = [...porEtapa[etapa]];
    const idx  = Math.floor(Math.random() * pool.length);
    seleccionadas.push(pool.splice(idx, 1)[0]);
  });

  // Completar hasta 20 con las restantes
  let restantes = DB.filter(p => !seleccionadas.includes(p));
  restantes = restantes.sort(() => Math.random() - .5);

  while (seleccionadas.length < 20 && restantes.length > 0) {
    seleccionadas.push(restantes.pop());
  }

  return seleccionadas.sort(() => Math.random() - .5);
}

/* ══════════════════════════════════════════════════
   INICIAR EXAMEN
══════════════════════════════════════════════════ */
function iniciarExamen() {
  preguntasActivas = seleccionarPreguntas();
  respuestas = {};

  const body = document.getElementById('exam-body');
  body.innerHTML = '';

  preguntasActivas.forEach((p, i) => {
    const card = document.createElement('div');
    card.className = 'q-card';
    card.style.animationDelay = `${i * 0.035}s`;

    card.innerHTML = `
      <div class="q-meta">
        <span class="q-num">#${i + 1}</span>
        <span class="q-etapa">${p.etapa}</span>
      </div>
      <div class="q-text">${p.pregunta}</div>
      <div class="options" id="opts-${p.id}">
        ${p.opciones.map((o, oi) => `
          <div class="opt" id="opt-${p.id}-${oi}" onclick="elegir(${p.id}, ${oi})">
            <div class="opt-letter">${'ABCD'[oi]}</div>
            <div class="opt-text">${o}</div>
          </div>
        `).join('')}
      </div>
    `;
    body.appendChild(card);
  });

  actualizarProgreso();
  document.getElementById('btn-terminar').disabled = true;

  document.getElementById('screen-home').style.display    = 'none';
  document.getElementById('screen-results').style.display = 'none';
  document.getElementById('screen-exam').style.display    = 'block';
  window.scrollTo({ top: 0 });
}

/* ══════════════════════════════════════════════════
   ELEGIR OPCIÓN
══════════════════════════════════════════════════ */
function elegir(pregId, opIdx) {
  const prevIdx = respuestas[pregId];
  if (prevIdx !== undefined) {
    document.getElementById(`opt-${pregId}-${prevIdx}`)?.classList.remove('selected');
  }
  respuestas[pregId] = opIdx;
  document.getElementById(`opt-${pregId}-${opIdx}`)?.classList.add('selected');
  actualizarProgreso();
}

function actualizarProgreso() {
  const total      = preguntasActivas.length;
  const respondidas = Object.keys(respuestas).length;
  const pct        = (respondidas / total) * 100;

  document.getElementById('progress-bar').style.width   = pct + '%';
  document.getElementById('progress-text').textContent  = `${respondidas} / ${total} respondidas`;
  document.getElementById('ans-count').textContent       = respondidas;
  document.getElementById('btn-terminar').disabled       = respondidas < total;
}

/* ══════════════════════════════════════════════════
   TERMINAR EXAMEN
══════════════════════════════════════════════════ */
function terminarExamen() {
  const total = preguntasActivas.length;
  let correctas = 0;
  const incorrectas = [];

  preguntasActivas.forEach(p => {
    if (respuestas[p.id] === p.correcta) {
      correctas++;
    } else {
      incorrectas.push({ pregunta: p, tuRespuesta: respuestas[p.id] });
    }
  });

  const calificacion = Math.round((correctas / total) * 100);

  // ── Anillo ──
  const circ   = 440;
  const offset = circ - (calificacion / 100) * circ;
  const ring   = document.getElementById('ring-fill');
  ring.style.strokeDashoffset = circ;
  ring.style.stroke = calificacion >= 70 ? '#34d399' : calificacion >= 50 ? '#fbbf24' : '#f87171';
  setTimeout(() => { ring.style.strokeDashoffset = offset; }, 120);

  // ── Puntajes ──
  document.getElementById('score-center').textContent = calificacion;
  document.getElementById('ss-ok').textContent        = correctas;
  document.getElementById('ss-bad').textContent       = total - correctas;
  document.getElementById('ss-sc').textContent        = calificacion + '/100';

  // ── Mensaje ──
  let emoji, label, sub;
  if (calificacion >= 90) {
    emoji = '🏆'; label = 'Excelente'; sub = '¡Dominas la materia y sus transformaciones!';
  } else if (calificacion >= 70) {
    emoji = '✅'; label = 'Aprobado'; sub = 'Buen trabajo. Repasa los temas con errores.';
  } else if (calificacion >= 50) {
    emoji = '⚠️'; label = 'Regular'; sub = 'Necesitas repasar algunas etapas con más cuidado.';
  } else {
    emoji = '❌'; label = 'Reprueba'; sub = 'Revisa el libro desde la Etapa 1. ¡Tú puedes!';
  }
  document.getElementById('result-emoji').textContent = emoji;
  document.getElementById('result-label').textContent = label;
  document.getElementById('result-sub').textContent   = sub;

  // ── Incorrectas ──
  const sec = document.getElementById('incorrect-section');
  sec.innerHTML = '';

  if (incorrectas.length === 0) {
    sec.innerHTML = `<p style="text-align:center;color:#34d399;font-family:'Playfair Display',serif;font-size:1.1rem;padding:2rem">🎉 ¡Todas las respuestas son correctas! ¡Perfecto!</p>`;
  } else {
    const heading = document.createElement('div');
    heading.className = 'section-heading';
    heading.textContent = `Preguntas incorrectas (${incorrectas.length})`;
    sec.appendChild(heading);

    incorrectas.forEach(({ pregunta: p, tuRespuesta }) => {
      const card = document.createElement('div');
      card.className = 'ic-card';
      card.innerHTML = `
        <div class="ic-tags">
          <span class="ic-tag tag-wrong">Incorrecta</span>
          <span class="ic-tag tag-etapa">${p.etapa}</span>
        </div>
        <div class="ic-q">${p.pregunta}</div>
        <div class="ic-answers">
          <div class="ic-ans wrong">
            <span class="ic-icon">❌</span>
            <span><strong>Tu respuesta:</strong> ${p.opciones[tuRespuesta]}</span>
          </div>
          <div class="ic-ans correct">
            <span class="ic-icon">✅</span>
            <span><strong>Respuesta correcta:</strong> ${p.opciones[p.correcta]}</span>
          </div>
        </div>
      `;
      sec.appendChild(card);
    });
  }

  document.getElementById('screen-exam').style.display    = 'none';
  document.getElementById('screen-results').style.display = 'block';
  window.scrollTo({ top: 0 });
}

/* ══════════════════════════════════════════════════
   REINICIAR
══════════════════════════════════════════════════ */
function reiniciar() {
  document.getElementById('screen-results').style.display = 'none';
  document.getElementById('screen-home').style.display    = 'flex';
  window.scrollTo({ top: 0 });
}
