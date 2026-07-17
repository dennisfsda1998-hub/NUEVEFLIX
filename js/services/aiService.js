// ============================================
// NUEVEFLIX AI Service
// Motor de Inteligencia Artificial simulado
// para personalización del aprendizaje y
// asistencia neurodidáctica
// ============================================

// Perfil cognitivo del estudiante (guardado en localStorage)
const COGNITIVE_PROFILE_KEY = 'nf_cognitive_profile';
const MASTERY_SCORES_KEY = 'nf_mastery_scores';
const STUDY_STREAK_KEY = 'nf_study_streak';
const AI_CHAT_HISTORY_KEY = 'nf_ai_chat';

// Estilos de aprendizaje (VARK)
export const LEARNING_STYLES = {
  visual: { id: 'visual', label: 'Visual', icon: 'visibility', desc: 'Aprendo mejor con imágenes, diagramas y mapas mentales' },
  auditivo: { id: 'auditivo', label: 'Auditivo', icon: 'headphones', desc: 'Aprendo mejor escuchando explicaciones y podcasts' },
  lector: { id: 'lector', label: 'Lector/Escritor', icon: 'menu_book', desc: 'Aprendo mejor leyendo textos y tomando notas' },
  kinestesico: { id: 'kinestesico', label: 'Kinestésico', icon: 'sports_handball', desc: 'Aprendo mejor practicando y aplicando conceptos' },
};

// Respuestas del tutor IA por contexto de lección
const AI_TUTOR_RESPONSES = {
  greeting: [
    '¡Hola! Soy tu Tutor IA de NUEVEFLIX 🎓. Estoy aquí para ayudarte a comprender mejor este contenido. ¿Qué parte te genera más dudas?',
    '¡Bienvenido/a! Puedo ayudarte a profundizar en los conceptos de esta lección. ¿Tienes alguna pregunta específica?',
    '¡Hola! He analizado el contenido de esta lección y estoy listo para aclarar cualquier concepto. ¿Por dónde empezamos?',
  ],
  concept_explanation: [
    'Excelente pregunta. Este concepto se puede entender mejor si lo pensamos como {analogy}. En esencia, lo que estás viendo en la lección es que {explanation}.',
    'Te explico de forma sencilla: {explanation}. Un ejemplo práctico sería {example}.',
    'Este es uno de los conceptos más importantes del módulo. {explanation}. ¿Quieres que profundice en algún aspecto específico?',
  ],
  encouragement: [
    '¡Vas muy bien! Tu progreso en este módulo está por encima del 80% de los estudiantes. Sigue así. 💪',
    '¡Excelente trabajo! Has completado {progress}% de las lecciones de este módulo. Estás a solo {remaining} lecciones de terminar.',
    '¡Muy bien! Estás construyendo una base sólida de conocimientos. Tu índice de maestría ha subido un 5% esta semana. 📈',
  ],
  flashcard_question: [
    '¿Puedes explicar con tus propias palabras qué es {concept}?',
    '¿Cuál es la diferencia entre {concept_a} y {concept_b}?',
    'Da un ejemplo de cómo se aplica {concept} en la práctica.',
    '¿Por qué es importante {concept} en el contexto de {subject}?',
  ],
};

// Base de conocimiento simulada por tema de lección
const KNOWLEDGE_BASE = {
  default: {
    summary: 'Esta lección cubre conceptos fundamentales del módulo. Los puntos clave son: (1) comprensión de los principios teóricos, (2) aplicación práctica en ejercicios guiados, y (3) reflexión sobre cómo estos conceptos se integran con el conocimiento previo del estudiante.',
    concepts: ['Principios fundamentales', 'Aplicación práctica', 'Integración del conocimiento'],
    mindmap: {
      root: 'Lección',
      branches: [
        { label: 'Teoría', children: ['Conceptos base', 'Definiciones', 'Principios'] },
        { label: 'Práctica', children: ['Ejercicios', 'Ejemplos', 'Casos de uso'] },
        { label: 'Evaluación', children: ['Quiz', 'Proyecto', 'Reflexión'] },
      ]
    },
    flashcards: [
      { q: '¿Cuál es el concepto principal de esta lección?', a: 'Los fundamentos teóricos y su aplicación práctica en el contexto del módulo.' },
      { q: '¿Cómo se aplica este conocimiento en un contexto real?', a: 'Mediante ejercicios guiados, proyectos prácticos y reflexión crítica sobre los casos de estudio presentados.' },
      { q: '¿Qué habilidades desarrollas al completar este módulo?', a: 'Pensamiento crítico, habilidades de análisis, y capacidad de síntesis de información compleja.' },
    ]
  },
  cinematografia: {
    summary: 'Esta lección explora los fundamentos de la cinematografía: iluminación, composición, temperatura de color y técnicas narrativas visuales. La iluminación de tres puntos (principal, relleno y contra) es la base del lenguaje cinematográfico moderno.',
    concepts: ['Iluminación de tres puntos', 'Temperatura de color (Kelvin)', 'Regla de tercios', 'Profundidad de campo'],
    mindmap: {
      root: 'Cinematografía',
      branches: [
        { label: 'Iluminación', children: ['Luz principal', 'Luz de relleno', 'Contraluz', 'Temperatura (K)'] },
        { label: 'Composición', children: ['Regla de tercios', 'Líneas guía', 'Encuadres'] },
        { label: 'Narrativa Visual', children: ['Planos', 'Movimientos', 'Transiciones'] },
      ]
    },
    flashcards: [
      { q: '¿Qué es la iluminación de tres puntos?', a: 'Técnica que usa tres fuentes de luz: la luz principal (clave) ilumina al sujeto, la de relleno suaviza sombras, y el contraluz separa al sujeto del fondo.' },
      { q: '¿Qué son los Kelvin en cinematografía?', a: 'Es la medida de temperatura de color de una fuente de luz. Valores bajos (~3200K) dan luz cálida/naranja; valores altos (~5600K) dan luz fría/azulada.' },
      { q: '¿Cómo afecta la apertura del diafragma a la imagen?', a: 'Una apertura amplia (f/1.8) produce poca profundidad de campo y desenfoque de fondo (bokeh). Una apertura cerrada (f/16) mantiene todo en foco.' },
    ]
  },
  ia_educacion: {
    summary: 'Esta lección explora cómo la Inteligencia Artificial transforma la educación: desde sistemas de tutoría inteligente (ITS) hasta aprendizaje adaptativo, procesamiento de lenguaje natural para evaluación automática, y personalización a escala.',
    concepts: ['Tutoría Inteligente (ITS)', 'Aprendizaje Adaptativo', 'NLP en Evaluación', 'Analítica del Aprendizaje'],
    mindmap: {
      root: 'IA en Educación',
      branches: [
        { label: 'Sistemas Adaptativos', children: ['ITS', 'Rutas personalizadas', 'Dificultad dinámica'] },
        { label: 'Analítica', children: ['Learning Analytics', 'Predicción de éxito', 'Intervención temprana'] },
        { label: 'NLP', children: ['Evaluación automática', 'Chatbots pedagógicos', 'Resumen de contenido'] },
      ]
    },
    flashcards: [
      { q: '¿Qué es un Sistema de Tutoría Inteligente (ITS)?', a: 'Un sistema computacional que proporciona instrucción o retroalimentación inmediata y personalizada a los estudiantes sin intervención docente, adaptando el contenido al nivel de cada alumno.' },
      { q: '¿Qué es Learning Analytics?', a: 'La medición, recopilación, análisis e informe de datos sobre los estudiantes y sus contextos de aprendizaje para optimizar el proceso educativo y el entorno en que ocurre.' },
      { q: '¿Cómo ayuda la IA a la evaluación formativa?', a: 'Mediante NLP puede analizar respuestas de texto abierto, detectar comprensión conceptual, identificar errores recurrentes y generar retroalimentación inmediata y personalizada.' },
    ]
  }
};

// ── Gestión del Perfil Cognitivo ──

export function getCognitiveProfile() {
  const saved = localStorage.getItem(COGNITIVE_PROFILE_KEY);
  return saved ? JSON.parse(saved) : null;
}

export function saveCognitiveProfile(profile) {
  localStorage.setItem(COGNITIVE_PROFILE_KEY, JSON.stringify(profile));
}

export function detectLearningStyleFromProfile(profile) {
  if (!profile) return 'visual';
  const scores = profile.scores || {};
  return Object.entries(scores).sort((a, b) => b[1] - a[1])[0]?.[0] || 'visual';
}

// ── Mastery Score ──

export function getMasteryScore(courseId) {
  const scores = JSON.parse(localStorage.getItem(MASTERY_SCORES_KEY) || '{}');
  return scores[courseId] || 0;
}

export function updateMasteryScore(courseId, progressPercentage, quizzesScore = 0) {
  const scores = JSON.parse(localStorage.getItem(MASTERY_SCORES_KEY) || '{}');
  // Algoritmo simple: 70% progreso + 30% quizzes
  const mastery = Math.round((progressPercentage * 0.7) + (quizzesScore * 0.3));
  scores[courseId] = Math.min(100, mastery);
  localStorage.setItem(MASTERY_SCORES_KEY, JSON.stringify(scores));
  return scores[courseId];
}

export function getOverallMastery(studentId, enrollments, progressFn) {
  if (!enrollments || enrollments.length === 0) return 0;
  const total = enrollments.reduce((sum, enr) => {
    const p = progressFn(enr.courseId, studentId);
    return sum + (p.percentage || 0);
  }, 0);
  return Math.round(total / enrollments.length);
}

// ── Study Streak ──

export function updateStudyStreak() {
  const streak = JSON.parse(localStorage.getItem(STUDY_STREAK_KEY) || '{"days": 0, "lastDate": null}');
  const today = new Date().toDateString();
  if (streak.lastDate === today) return streak.days;
  const yesterday = new Date(Date.now() - 86400000).toDateString();
  if (streak.lastDate === yesterday) {
    streak.days += 1;
  } else if (streak.lastDate !== today) {
    streak.days = 1;
  }
  streak.lastDate = today;
  localStorage.setItem(STUDY_STREAK_KEY, JSON.stringify(streak));
  return streak.days;
}

export function getStudyStreak() {
  const streak = JSON.parse(localStorage.getItem(STUDY_STREAK_KEY) || '{"days": 0, "lastDate": null}');
  return streak.days;
}

// ── Tutor IA ──

export function getAIChatHistory(lessonId) {
  const history = JSON.parse(localStorage.getItem(AI_CHAT_HISTORY_KEY) || '{}');
  return history[lessonId] || [];
}

export function saveAIMessage(lessonId, role, content) {
  const history = JSON.parse(localStorage.getItem(AI_CHAT_HISTORY_KEY) || '{}');
  if (!history[lessonId]) history[lessonId] = [];
  history[lessonId].push({ role, content, timestamp: Date.now() });
  // Guardar solo últimos 20 mensajes por lección
  if (history[lessonId].length > 20) history[lessonId] = history[lessonId].slice(-20);
  localStorage.setItem(AI_CHAT_HISTORY_KEY, JSON.stringify(history));
}

export async function askAITutor(question, lessonContext = {}) {
  // Simular delay de red para realismo
  await new Promise(r => setTimeout(r, 800 + Math.random() * 600));

  const q = question.toLowerCase();
  const { lessonTitle = '', courseCategory = 'default' } = lessonContext;

  // Respuestas contextuales simuladas
  if (q.includes('qué') || q.includes('que') || q.includes('explica') || q.includes('define')) {
    const responses = [
      `Excelente pregunta sobre "${lessonTitle}". Este concepto es fundamental en el módulo. En términos simples: el tema que estás estudiando busca que puedas comprender los principios subyacentes y aplicarlos en situaciones reales. ¿Hay algún aspecto específico que quieras que profundice?`,
      `Te explico: en el contexto de esta lección sobre "${lessonTitle}", el concepto central es que los fundamentos que se presentan sirven de base para todo el desarrollo posterior del curso. La clave está en entender el "por qué" antes del "cómo". ¿Quieres que te dé un ejemplo práctico?`,
      `Buena pregunta. "${lessonTitle}" es un tema que muchos estudiantes encuentran retador al principio. Lo que te recomiendo es enfocarte primero en los conceptos base que se presentan en los primeros minutos del video, y luego ir construyendo desde ahí. ¿Sobre qué parte tienes más dudas?`,
    ];
    return responses[Math.floor(Math.random() * responses.length)];
  }

  if (q.includes('ejemplo') || q.includes('práctica') || q.includes('aplicar') || q.includes('caso')) {
    return `¡Me alegra que busques aplicaciones prácticas! En el contexto de "${lessonTitle}", un ejemplo concreto sería: imagina que tienes que resolver un problema real en tu área de trabajo. Los principios que aprendes en esta lección te dan las herramientas conceptuales para abordarlo de forma sistemática y eficiente. ¿Quieres que exploremos algún caso de uso específico del mundo real?`;
  }

  if (q.includes('dificil') || q.includes('difícil') || q.includes('no entiendo') || q.includes('confuso')) {
    return `Entiendo que puede ser un poco complejo al inicio. Lo que te sugiero es: (1) Vuelve a ver los primeros minutos del video enfocándote solo en la definición principal, (2) Usa el modo "Resumen" para tener el texto, y (3) Prueba las flashcards para reforzar los conceptos clave. El aprendizaje es un proceso gradual. ¿En qué parte específica te quedaste? 💪`;
  }

  if (q.includes('resumen') || q.includes('puntos clave') || q.includes('importante')) {
    const kb = KNOWLEDGE_BASE[courseCategory] || KNOWLEDGE_BASE.default;
    return `📋 **Resumen de "${lessonTitle}":**\n\n${kb.summary}\n\n**Conceptos clave:**\n${kb.concepts.map((c, i) => `${i + 1}. ${c}`).join('\n')}\n\n¿Quieres profundizar en alguno de estos conceptos?`;
  }

  // Respuesta genérica contextual
  const genericResponses = [
    `Gracias por tu pregunta sobre "${lessonTitle}". Basándome en el contenido de esta lección, puedo decirte que los conceptos que se presentan son fundamentales para tu desarrollo en este curso. Te recomiendo también revisar los recursos complementarios disponibles en la pestaña de materiales. ¿Hay algo más específico en lo que pueda ayudarte?`,
    `¡Buena observación! En el contexto de "${lessonTitle}", lo que mencionas es muy relevante. El contenido de esta lección se conecta directamente con lo que verás en los siguientes módulos, así que dominar estos fundamentos es clave para tu progreso. ¿Quieres que te ayude a hacer un mapa mental de los conceptos?`,
    `Esta es una excelente área de exploración. Para comprender mejor "${lessonTitle}", te sugiero combinar el video con el modo de texto (resumen IA) para reforzar lo visual con lo textual. También puedes usar las flashcards para autoevaluarte. ¿Tienes alguna pregunta más específica sobre el contenido?`,
  ];
  return genericResponses[Math.floor(Math.random() * genericResponses.length)];
}

// ── Adaptación de Contenido ──

export function getLessonKnowledgeBase(courseCategory) {
  return KNOWLEDGE_BASE[courseCategory] || KNOWLEDGE_BASE.default;
}

export function generateAISummary(lessonTitle, courseCategory) {
  const kb = getLessonKnowledgeBase(courseCategory);
  return {
    title: lessonTitle,
    summary: kb.summary,
    concepts: kb.concepts,
    readingTime: '3-5 min',
  };
}

export function getFlashcards(courseCategory) {
  const kb = getLessonKnowledgeBase(courseCategory);
  return kb.flashcards || KNOWLEDGE_BASE.default.flashcards;
}

export function getMindmap(courseCategory) {
  const kb = getLessonKnowledgeBase(courseCategory);
  return kb.mindmap || KNOWLEDGE_BASE.default.mindmap;
}

// ── Recomendaciones IA ──

export function getAIRecommendations(studentId, enrollments, allCourses, progressFn) {
  const enrolled = new Set((enrollments || []).map(e => e.courseId));
  const notEnrolled = allCourses.filter(c => !enrolled.has(c.id) && c.status === 'publicado');

  // Simular recomendaciones basadas en categorías más vistas
  const profile = getCognitiveProfile();
  const style = detectLearningStyleFromProfile(profile);

  // Priorizar cursos según estilo de aprendizaje
  const stylePreferences = {
    visual: ['cat_1', 'cat_3', 'cat_4'], // cinematografía, narrativa, post-producción
    auditivo: ['cat_5', 'cat_3'],         // diseño sonoro, narrativa
    lector: ['cat_2', 'cat_6'],           // IA, tecnología educativa
    kinestesico: ['cat_4', 'cat_6'],      // post-producción, tecnología
  };

  const preferred = stylePreferences[style] || stylePreferences.visual;
  const prioritized = notEnrolled.sort((a, b) => {
    const aScore = preferred.includes(a.categoryId) ? 1 : 0;
    const bScore = preferred.includes(b.categoryId) ? 1 : 0;
    return bScore - aScore;
  });

  return prioritized.slice(0, 4);
}

// ── Test de Perfil Cognitivo (VARK) ──

export const VARK_QUIZ = [
  {
    id: 'q1',
    question: 'Cuando aprendes algo nuevo, prefieres:',
    options: [
      { value: 'visual', label: '📊 Ver diagramas, gráficos o mapas mentales' },
      { value: 'auditivo', label: '🎧 Escuchar una explicación o podcast' },
      { value: 'lector', label: '📖 Leer un texto bien estructurado' },
      { value: 'kinestesico', label: '🛠️ Practicar con un ejercicio o proyecto' },
    ]
  },
  {
    id: 'q2',
    question: 'Cuando necesitas recordar algo importante, tiendes a:',
    options: [
      { value: 'visual', label: '🖼️ Visualizar una imagen o esquema en mi mente' },
      { value: 'auditivo', label: '🔊 Repetirlo en voz alta o escucharlo varias veces' },
      { value: 'lector', label: '✏️ Escribirlo o leerlo repetidamente' },
      { value: 'kinestesico', label: '💪 Asociarlo con una acción o movimiento' },
    ]
  },
  {
    id: 'q3',
    question: 'En una clase magistral, te resulta más útil:',
    options: [
      { value: 'visual', label: '📽️ Que el docente use presentaciones con imágenes' },
      { value: 'auditivo', label: '🗣️ Escuchar la explicación oral del docente' },
      { value: 'lector', label: '📝 Tener material de lectura de apoyo' },
      { value: 'kinestesico', label: '🤝 Hacer actividades prácticas durante la clase' },
    ]
  },
  {
    id: 'q4',
    question: 'Cuando tienes tiempo libre, prefieres:',
    options: [
      { value: 'visual', label: '🎨 Ver películas, series o arte visual' },
      { value: 'auditivo', label: '🎵 Escuchar música, podcasts o audiolibros' },
      { value: 'lector', label: '📚 Leer libros, artículos o noticias' },
      { value: 'kinestesico', label: '🏃 Practicar deporte o hacer manualidades' },
    ]
  },
  {
    id: 'q5',
    question: 'Para explicarle algo a otra persona, prefieres:',
    options: [
      { value: 'visual', label: '✏️ Dibujar un esquema o diagrama' },
      { value: 'auditivo', label: '💬 Explicarlo verbalmente con ejemplos' },
      { value: 'lector', label: '📄 Escribir un resumen o lista de pasos' },
      { value: 'kinestesico', label: '🎭 Demostrar haciendo la acción en vivo' },
    ]
  },
];

export function calculateVARKProfile(answers) {
  const scores = { visual: 0, auditivo: 0, lector: 0, kinestesico: 0 };
  answers.forEach(a => { if (scores[a] !== undefined) scores[a]++; });
  const dominant = Object.entries(scores).sort((a, b) => b[1] - a[1])[0][0];
  return {
    scores,
    dominant,
    style: LEARNING_STYLES[dominant],
    completedAt: new Date().toISOString(),
  };
}
