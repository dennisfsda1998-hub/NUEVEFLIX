// ============================================
// MRFlix Mock Data
// Demo data for all entities
// ============================================

import { getSupabaseClient, isSupabaseConfigured } from '../supabaseClient.js';

// ── USERS ──
const savedUsers = localStorage.getItem('mrflix_users');
export const USERS = savedUsers ? JSON.parse(savedUsers) : [
  {
    id: 'user_manuel',
    name: 'Manuel Reyes',
    email: 'manuel.reyes.w@gmail.com',
    password: 'admin123',
    role: 'administrador',
    avatar: 'assets/images/avatar_admin.png',
    createdAt: '2026-05-30T12:00:00Z',
    suspended: false
  },
  {
    id: 'user_admin',
    name: 'Dr. Carlos Mendoza',
    email: 'admin@mrflix.edu',
    password: 'admin123',
    role: 'administrador',
    avatar: 'assets/images/avatar_admin.png',
    createdAt: '2026-01-15T10:00:00Z',
    suspended: false
  },
  {
    id: 'user_docente',
    name: 'Dra. Elena Vance',
    email: 'docente@mrflix.edu',
    password: 'docente123',
    role: 'docente',
    avatar: 'assets/images/avatar_docente.png',
    createdAt: '2026-02-01T10:00:00Z',
    suspended: false
  },
  {
    id: 'user_estudiante',
    name: 'María García',
    email: 'estudiante@mrflix.edu',
    password: 'estudiante123',
    role: 'estudiante',
    avatar: 'assets/images/avatar_estudiante.png',
    createdAt: '2026-03-01T10:00:00Z',
    suspended: false
  },
  {
    id: 'user_docente2',
    name: 'Prof. Julián Reed',
    email: 'julian@mrflix.edu',
    password: 'docente123',
    role: 'docente',
    avatar: 'assets/images/avatar_admin.png',
    createdAt: '2026-02-15T10:00:00Z',
    suspended: false
  },
  {
    id: 'user_est2',
    name: 'Andrés López',
    email: 'andres@mrflix.edu',
    password: 'estudiante123',
    role: 'estudiante',
    avatar: 'assets/images/avatar_admin.png',
    createdAt: '2026-03-15T10:00:00Z',
    suspended: false
  }
];

export function saveUsersToLocalStorage() {
  localStorage.setItem('mrflix_users', JSON.stringify(USERS));
}

// ── CATEGORIES ──
export const CATEGORIES = [
  { id: 'cat_1', name: 'Cinematografía', description: 'Arte y técnica de la filmación' },
  { id: 'cat_2', name: 'Inteligencia Artificial', description: 'IA aplicada a la educación' },
  { id: 'cat_3', name: 'Narrativa Visual', description: 'Contar historias a través de la imagen' },
  { id: 'cat_4', name: 'Post-Producción', description: 'Edición, color y efectos visuales' },
  { id: 'cat_5', name: 'Diseño Sonoro', description: 'Audio y música para medios' },
  { id: 'cat_6', name: 'Tecnología Educativa', description: 'Herramientas digitales para la enseñanza' }
];

// ── COURSES ──
export const COURSES = [
  {
    id: 'course_1',
    title: 'Masterclass de Cinematografía',
    description: 'Aprende los secretos de la iluminación, composición y narrativa visual con los directores de fotografía más premiados de la industria. Domina el arte de contar historias a través de la lente.',
    categoryId: 'cat_1',
    level: 'Avanzado',
    coverImage: 'assets/images/hero_main.png',
    docenteId: 'user_docente',
    status: 'publicado',
    contentType: 'mixto',
    rating: 4.9,
    reviewCount: 2100,
    studentCount: 12500,
    resourceCount: 142,
    duration: '12h 30m',
    objectives: [
      'Dominar la teoría del color y su impacto psicológico',
      'Controlar sombras para un efecto dramático',
      'Flujos de trabajo eficientes de iluminación en set'
    ],
    createdAt: '2026-03-01T10:00:00Z'
  },
  {
    id: 'course_2',
    title: 'Dominando la Narrativa Visual',
    description: 'Descubre los secretos estructurales detrás de una narración convincente. Aprende a controlar el ritmo, construir tensión y crear arcos que mantengan al público cautivado.',
    categoryId: 'cat_3',
    level: 'Intermedio',
    coverImage: 'assets/images/course_narrative.png',
    docenteId: 'user_docente',
    status: 'publicado',
    contentType: 'documental',
    rating: 4.8,
    reviewCount: 1500,
    studentCount: 8700,
    resourceCount: 98,
    duration: '9h 45m',
    objectives: [
      'Estructurar historias con arcos narrativos sólidos',
      'Crear personajes memorables y multidimensionales',
      'Dominar técnicas de ritmo y tensión narrativa'
    ],
    createdAt: '2026-03-15T10:00:00Z'
  },
  {
    id: 'course_3',
    title: 'IA Aplicada a la Educación',
    description: 'Explora cómo la inteligencia artificial está transformando el panorama educativo. Desde chatbots pedagógicos hasta sistemas de evaluación adaptativos.',
    categoryId: 'cat_2',
    level: 'Intermedio',
    coverImage: 'assets/images/course_ai.png',
    docenteId: 'user_docente2',
    status: 'publicado',
    contentType: 'video',
    rating: 4.7,
    reviewCount: 980,
    studentCount: 6200,
    resourceCount: 76,
    duration: '8h 20m',
    objectives: [
      'Comprender los fundamentos de la IA en educación',
      'Implementar herramientas de IA en el aula',
      'Diseñar experiencias de aprendizaje adaptativo'
    ],
    createdAt: '2026-04-01T10:00:00Z'
  },
  {
    id: 'course_4',
    title: 'Iluminación Cinematográfica Avanzada',
    description: 'Domina las técnicas de iluminación que usan los directores de fotografía galardonados. Desde iluminación de tres puntos hasta esquemas complejos de múltiples fuentes.',
    categoryId: 'cat_1',
    level: 'Avanzado',
    coverImage: 'assets/images/course_lighting.png',
    docenteId: 'user_docente',
    status: 'publicado',
    contentType: 'video',
    rating: 4.9,
    reviewCount: 2100,
    studentCount: 12500,
    resourceCount: 142,
    duration: '12h 30m',
    objectives: [
      'Dominar la teoría del color y su impacto psicológico',
      'Controlar sombras para un efecto dramático',
      'Flujos de trabajo eficientes de iluminación en set'
    ],
    createdAt: '2026-04-10T10:00:00Z'
  },
  {
    id: 'course_5',
    title: 'Edición y Post-Producción Pro',
    description: 'Aprende técnicas avanzadas de edición de video, corrección de color y composición visual usando herramientas profesionales de la industria.',
    categoryId: 'cat_4',
    level: 'Avanzado',
    coverImage: 'assets/images/course_editing.png',
    docenteId: 'user_docente2',
    status: 'publicado',
    contentType: 'mixto',
    rating: 4.6,
    reviewCount: 750,
    studentCount: 5400,
    resourceCount: 89,
    duration: '15h 00m',
    objectives: [
      'Flujos de trabajo profesionales de edición no-lineal',
      'Corrección de color y gradación cinematográfica',
      'Composición y efectos visuales básicos'
    ],
    createdAt: '2026-04-20T10:00:00Z'
  },
  {
    id: 'course_6',
    title: 'Diseño Sonoro para Cine',
    description: 'Descubre el poder del sonido en la narrativa cinematográfica. Desde foley y diseño de ambientes hasta mezcla en formato surround.',
    categoryId: 'cat_5',
    level: 'Intermedio',
    coverImage: 'assets/images/course_sound.png',
    docenteId: 'user_docente',
    status: 'publicado',
    contentType: 'video',
    rating: 4.8,
    reviewCount: 620,
    studentCount: 4100,
    resourceCount: 67,
    duration: '10h 15m',
    objectives: [
      'Crear paisajes sonoros inmersivos',
      'Técnicas de foley y grabación de campo',
      'Mezcla de audio para cine y streaming'
    ],
    createdAt: '2026-05-01T10:00:00Z'
  },
  {
    id: 'course_7',
    title: 'Efectos Visuales y Composición',
    description: 'Sumérgete en el mundo de los VFX. Desde pantalla verde hasta tracking y composición avanzada para producciones cinematográficas.',
    categoryId: 'cat_4',
    level: 'Avanzado',
    coverImage: 'assets/images/course_vfx.png',
    docenteId: 'user_docente2',
    status: 'publicado',
    contentType: 'video',
    rating: 4.5,
    reviewCount: 430,
    studentCount: 3200,
    resourceCount: 55,
    duration: '14h 45m',
    objectives: [
      'Técnicas de composición con pantalla verde',
      'Tracking 3D y matchmoving',
      'Integración de CGI en metraje real'
    ],
    createdAt: '2026-05-10T10:00:00Z'
  },
  {
    id: 'course_8',
    title: 'Tecnología Educativa Moderna',
    description: 'Herramientas y plataformas digitales que están revolucionando la enseñanza. Gamificación, realidad aumentada y aprendizaje interactivo.',
    categoryId: 'cat_6',
    level: 'Principiante',
    coverImage: 'assets/images/course_ai.png',
    docenteId: 'user_docente2',
    status: 'borrador',
    contentType: 'documental',
    rating: 0,
    reviewCount: 0,
    studentCount: 0,
    resourceCount: 12,
    duration: '6h 00m',
    objectives: [
      'Seleccionar las mejores herramientas EdTech',
      'Diseñar experiencias gamificadas',
      'Implementar evaluación formativa digital'
    ],
    createdAt: '2026-05-20T10:00:00Z'
  }
];

// ── MODULES ──
export const MODULES = [
  // Course 1 modules
  { id: 'mod_1_1', courseId: 'course_1', title: 'Los Fundamentos de la Luz', order: 1 },
  { id: 'mod_1_2', courseId: 'course_1', title: 'Teoría del Color y Geles', order: 2 },
  { id: 'mod_1_3', courseId: 'course_1', title: 'Iluminación Práctica en Locación', order: 3 },
  // Course 2 modules
  { id: 'mod_2_1', courseId: 'course_2', title: 'Estructura Narrativa', order: 1 },
  { id: 'mod_2_2', courseId: 'course_2', title: 'Desarrollo de Personajes', order: 2 },
  // Course 3 modules
  { id: 'mod_3_1', courseId: 'course_3', title: 'Fundamentos de IA', order: 1 },
  { id: 'mod_3_2', courseId: 'course_3', title: 'IA en el Aula', order: 2 },
  // Course 4 modules
  { id: 'mod_4_1', courseId: 'course_4', title: 'Los Fundamentos de la Luz', order: 1 },
  { id: 'mod_4_2', courseId: 'course_4', title: 'Temperatura de Color y Geles', order: 2 },
  { id: 'mod_4_3', courseId: 'course_4', title: 'Iluminación Práctica en Locación', order: 3 },
  // Course 5
  { id: 'mod_5_1', courseId: 'course_5', title: 'Flujos de Edición', order: 1 },
  { id: 'mod_5_2', courseId: 'course_5', title: 'Corrección de Color', order: 2 },
  // Course 6
  { id: 'mod_6_1', courseId: 'course_6', title: 'Paisajes Sonoros', order: 1 },
  { id: 'mod_6_2', courseId: 'course_6', title: 'Mezcla de Audio', order: 2 },
  // Course 7
  { id: 'mod_7_1', courseId: 'course_7', title: 'Composición Digital', order: 1 },
];

// ── LESSONS ──
export const LESSONS = [
  // Module 1.1 lessons
  {
    id: 'les_1_1_0', moduleId: 'mod_1_1', title: 'Visión General del Curso y Configuración',
    description: 'Bienvenida al curso y configuración del entorno de trabajo.', order: 0, duration: '05:30'
  },
  {
    id: 'les_1_1_1', moduleId: 'mod_1_1', title: 'Introducción a la Iluminación de Tres Puntos',
    description: 'Domina la técnica fundamental de la iluminación cinematográfica. Esta lección desglosa las luces principal, de relleno y de contra, demostrando cómo su intensidad y posición dictan el estado de ánimo y la dimensionalidad de tu sujeto.', order: 1, duration: '45:00'
  },
  {
    id: 'les_1_1_2', moduleId: 'mod_1_1', title: 'Manipulando Sombras y Contraste',
    description: 'Aprende a usar las sombras como elemento narrativo.', order: 2, duration: '32:15'
  },
  {
    id: 'les_1_1_3', moduleId: 'mod_1_1', title: 'Ley del Inverso del Cuadrado Aplicada',
    description: 'Comprende cómo la distancia afecta la intensidad de la luz.', order: 3, duration: '28:00'
  },
  // Module 1.2 lessons
  {
    id: 'les_1_2_1', moduleId: 'mod_1_2', title: 'Fundamentos de la Teoría del Color',
    description: 'Explora la rueda de color y la psicología del color en cinematografía.', order: 1, duration: '38:00'
  },
  {
    id: 'les_1_2_2', moduleId: 'mod_1_2', title: 'Uso Creativo de Geles de Color',
    description: 'Técnicas para transformar ambientes con geles de color.', order: 2, duration: '42:00'
  },
  // Module 1.3 lessons
  {
    id: 'les_1_3_1', moduleId: 'mod_1_3', title: 'Iluminación Natural en Exteriores',
    description: 'Aprovecha la luz del sol como tu principal herramienta.', order: 1, duration: '35:00'
  },
  // Module 2.1
  {
    id: 'les_2_1_1', moduleId: 'mod_2_1', title: 'El Viaje del Héroe',
    description: 'Explora la estructura universal de las historias.', order: 1, duration: '40:00'
  },
  {
    id: 'les_2_1_2', moduleId: 'mod_2_1', title: 'Estructura en Tres Actos',
    description: 'La base de toda narrativa cinematográfica.', order: 2, duration: '35:00'
  },
  // Module 2.2
  {
    id: 'les_2_2_1', moduleId: 'mod_2_2', title: 'Arcos de Personaje',
    description: 'Cómo crear personajes que evolucionan.', order: 1, duration: '45:00'
  },
  // Module 3.1
  {
    id: 'les_3_1_1', moduleId: 'mod_3_1', title: '¿Qué es la IA?',
    description: 'Introducción conceptual a la inteligencia artificial.', order: 1, duration: '30:00'
  },
  {
    id: 'les_3_1_2', moduleId: 'mod_3_1', title: 'Machine Learning Básico',
    description: 'Conceptos fundamentales de aprendizaje automático.', order: 2, duration: '40:00'
  },
  // Module 3.2
  {
    id: 'les_3_2_1', moduleId: 'mod_3_2', title: 'Chatbots Pedagógicos',
    description: 'Diseño e implementación de asistentes educativos.', order: 1, duration: '35:00'
  },
  // Module 4.1
  {
    id: 'les_4_1_1', moduleId: 'mod_4_1', title: 'Bases de Iluminación de Tres Puntos',
    description: 'Los fundamentos de la iluminación profesional.', order: 1, duration: '15:30'
  },
  {
    id: 'les_4_1_2', moduleId: 'mod_4_1', title: 'Creando Profundidad con Sombras',
    description: 'Usa las sombras para dar tridimensionalidad a tus escenas.', order: 2, duration: '25:00'
  },
  {
    id: 'les_4_1_3', moduleId: 'mod_4_1', title: 'Ley del Inverso del Cuadrado Aplicada',
    description: 'Comprende la física de la luz en cinematografía.', order: 3, duration: '20:00'
  },
  // Module 4.2
  {
    id: 'les_4_2_1', moduleId: 'mod_4_2', title: 'Temperatura de Color',
    description: 'Kelvin, balance de blancos y su efecto dramático.', order: 1, duration: '30:00'
  },
  // Module 4.3
  {
    id: 'les_4_3_1', moduleId: 'mod_4_3', title: 'Lighting on Location',
    description: 'Técnicas prácticas de iluminación en locaciones reales.', order: 1, duration: '40:00'
  },
  // Modules 5.x
  {
    id: 'les_5_1_1', moduleId: 'mod_5_1', title: 'Flujo de Trabajo en Premiere Pro',
    description: 'Configura tu proyecto para máxima eficiencia.', order: 1, duration: '35:00'
  },
  {
    id: 'les_5_2_1', moduleId: 'mod_5_2', title: 'DaVinci Resolve: Primeros Pasos',
    description: 'Corrección de color profesional desde cero.', order: 1, duration: '50:00'
  },
  // Modules 6.x
  {
    id: 'les_6_1_1', moduleId: 'mod_6_1', title: 'Diseño de Ambientes Sonoros',
    description: 'Crea atmósferas sonoras inmersivas.', order: 1, duration: '40:00'
  },
  {
    id: 'les_6_2_1', moduleId: 'mod_6_2', title: 'Mezcla en 5.1 Surround',
    description: 'Técnicas de mezcla multicanal para cine.', order: 1, duration: '45:00'
  },
  // Module 7.1
  {
    id: 'les_7_1_1', moduleId: 'mod_7_1', title: 'Composición en After Effects',
    description: 'Fundamentos de composición visual.', order: 1, duration: '55:00'
  },
];

// ── RESOURCES ──
export const RESOURCES = [
  {
    id: 'res_1', lessonId: 'les_1_1_1', type: 'video', origin: 'youtube',
    externalUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    thumbnailUrl: 'assets/images/course_lighting.png',
    title: 'Demostración de Iluminación de Tres Puntos', order: 1
  },
  {
    id: 'res_2', lessonId: 'les_1_1_1', type: 'pdf', origin: 'drive',
    externalUrl: 'https://drive.google.com/file/d/example1/view',
    thumbnailUrl: '', title: 'Guía del Marco de Escena', size: '2.4 MB', order: 2
  },
  {
    id: 'res_3', lessonId: 'les_1_1_1', type: 'sheet', origin: 'drive',
    externalUrl: 'https://docs.google.com/spreadsheets/d/example2/edit',
    thumbnailUrl: '', title: 'Plantilla de Arco de Personaje', size: '1.1 MB', order: 3
  },
  {
    id: 'res_4', lessonId: 'les_1_1_2', type: 'video', origin: 'youtube',
    externalUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    thumbnailUrl: 'assets/images/course_lighting.png',
    title: 'Técnicas de Sombra Avanzadas', order: 1
  },
  {
    id: 'res_5', lessonId: 'les_1_1_2', type: 'doc', origin: 'drive',
    externalUrl: 'https://docs.google.com/document/d/example3/edit',
    thumbnailUrl: '', title: 'Análisis de Guion del Director', size: '1.8 MB', order: 2
  },
  {
    id: 'res_6', lessonId: 'les_4_1_1', type: 'slides', origin: 'drive',
    externalUrl: 'https://docs.google.com/presentation/d/example4/edit',
    thumbnailUrl: '', title: 'Diapositivas: Fundamentos de Iluminación', size: '5.2 MB', order: 1
  },
  {
    id: 'res_7', lessonId: 'les_4_1_2', type: 'video', origin: 'youtube',
    externalUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    thumbnailUrl: 'assets/images/course_lighting.png',
    title: 'Creando Profundidad con Sombras', order: 1
  },
  {
    id: 'res_8', lessonId: 'les_4_1_2', type: 'doc', origin: 'drive',
    externalUrl: 'https://docs.google.com/document/d/example5/edit',
    thumbnailUrl: '', title: 'Guía de Sombras Cinematográficas', size: '3.1 MB', order: 2
  },
  {
    id: 'res_9', lessonId: 'les_5_1_1', type: 'pdf', origin: 'drive',
    externalUrl: 'https://drive.google.com/file/d/example6/view',
    thumbnailUrl: '', title: 'Physics Engine Cheatsheet v2', size: '2.4 MB', order: 1
  },
  {
    id: 'res_10', lessonId: 'les_6_1_1', type: 'video', origin: 'youtube',
    externalUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    thumbnailUrl: 'assets/images/course_sound.png',
    title: 'Demostración de Paisaje Sonoro', order: 1
  },
];

// ── ENROLLMENTS ──
export const ENROLLMENTS = [
  { id: 'enr_1', courseId: 'course_1', studentId: 'user_estudiante', date: '2026-04-01' },
  { id: 'enr_2', courseId: 'course_4', studentId: 'user_estudiante', date: '2026-04-15' },
  { id: 'enr_3', courseId: 'course_3', studentId: 'user_estudiante', date: '2026-05-01' },
  { id: 'enr_4', courseId: 'course_5', studentId: 'user_estudiante', date: '2026-05-10' },
  { id: 'enr_5', courseId: 'course_6', studentId: 'user_estudiante', date: '2026-05-15' },
  { id: 'enr_6', courseId: 'course_2', studentId: 'user_est2', date: '2026-04-01' },
  { id: 'enr_7', courseId: 'course_1', studentId: 'user_est2', date: '2026-04-10' },
];

// ── PROGRESS ──
export const PROGRESS = [
  { id: 'prog_1', studentId: 'user_estudiante', lessonId: 'les_1_1_0', completed: true, date: '2026-04-02' },
  { id: 'prog_2', studentId: 'user_estudiante', lessonId: 'les_1_1_1', completed: true, date: '2026-04-03' },
  { id: 'prog_3', studentId: 'user_estudiante', lessonId: 'les_1_1_2', completed: false, date: '2026-04-04' },
  { id: 'prog_4', studentId: 'user_estudiante', lessonId: 'les_4_1_1', completed: true, date: '2026-04-16' },
  { id: 'prog_5', studentId: 'user_estudiante', lessonId: 'les_4_1_2', completed: false, date: '2026-04-17' },
  { id: 'prog_6', studentId: 'user_estudiante', lessonId: 'les_3_1_1', completed: true, date: '2026-05-02' },
  { id: 'prog_7', studentId: 'user_estudiante', lessonId: 'les_5_1_1', completed: true, date: '2026-05-12' },
];

// ── HELPER FUNCTIONS ──

export function getCoursesByCategory(categoryId) {
  return COURSES.filter(c => c.categoryId === categoryId && c.status === 'publicado');
}

export function getCoursesByDocente(docenteId) {
  return COURSES.filter(c => c.docenteId === docenteId);
}

export function getModulesByCourse(courseId) {
  return MODULES.filter(m => m.courseId === courseId).sort((a, b) => a.order - b.order);
}

export function getLessonsByModule(moduleId) {
  return LESSONS.filter(l => l.moduleId === moduleId).sort((a, b) => a.order - b.order);
}

export function getResourcesByLesson(lessonId) {
  return RESOURCES.filter(r => r.lessonId === lessonId).sort((a, b) => a.order - b.order);
}

export function getEnrollmentsByStudent(studentId) {
  return ENROLLMENTS.filter(e => e.studentId === studentId);
}

export function getProgressByStudent(studentId) {
  return PROGRESS.filter(p => p.studentId === studentId);
}

export function getCourseProgress(courseId, studentId) {
  const modules = getModulesByCourse(courseId);
  const allLessons = modules.flatMap(m => getLessonsByModule(m.id));
  const studentProgress = getProgressByStudent(studentId);
  const completedLessons = allLessons.filter(l =>
    studentProgress.some(p => p.lessonId === l.id && p.completed)
  );
  return {
    total: allLessons.length,
    completed: completedLessons.length,
    percentage: allLessons.length > 0 ? Math.round((completedLessons.length / allLessons.length) * 100) : 0
  };
}

export function isLessonCompleted(lessonId, studentId) {
  return PROGRESS.some(p => p.studentId === studentId && p.lessonId === lessonId && p.completed);
}

export function toggleLessonComplete(lessonId, studentId) {
  const existing = PROGRESS.find(p => p.studentId === studentId && p.lessonId === lessonId);
  const dateStr = new Date().toISOString().split('T')[0];
  let completedVal = true;
  let idVal = 'prog_' + Date.now();

  if (existing) {
    existing.completed = !existing.completed;
    existing.date = dateStr;
    completedVal = existing.completed;
    idVal = existing.id;
  } else {
    PROGRESS.push({
      id: idVal,
      studentId,
      lessonId,
      completed: true,
      date: dateStr
    });
  }

  // Sincronización en segundo plano con Supabase (non-blocking)
  if (isSupabaseConfigured()) {
    const supabase = getSupabaseClient();
    if (supabase) {
      supabase.from('progress').upsert({
        id: idVal,
        student_id: studentId,
        lesson_id: lessonId,
        completed: completedVal,
        date: dateStr
      }).then(({ error }) => {
        if (error) console.error('[Supabase Sync] Error al actualizar progreso:', error);
      });
    }
  }
}

export function enrollStudent(courseId, studentId) {
  const idVal = 'enr_' + Date.now();
  const dateStr = new Date().toISOString().split('T')[0];
  
  ENROLLMENTS.push({
    id: idVal,
    courseId,
    studentId,
    date: dateStr
  });

  if (isSupabaseConfigured()) {
    const supabase = getSupabaseClient();
    if (supabase) {
      supabase.from('enrollments').insert({
        id: idVal,
        course_id: courseId,
        student_id: studentId,
        date: dateStr
      }).then(({ error }) => {
        if (error) console.error('[Supabase Sync] Error al matricular estudiante:', error);
      });
    }
  }
}

export function addCategory(id, name, description) {
  CATEGORIES.push({ id, name, description });

  if (isSupabaseConfigured()) {
    const supabase = getSupabaseClient();
    if (supabase) {
      supabase.from('categories').insert({
        id,
        name,
        description
      }).then(({ error }) => {
        if (error) console.error('[Supabase Sync] Error al crear categoría:', error);
      });
    }
  }
}

export async function syncDataFromSupabase() {
  if (!isSupabaseConfigured()) return;
  const supabase = getSupabaseClient();
  if (!supabase) return;

  try {
    console.log('[MRFlix Sync] Sincronizando datos desde Supabase...');
    
    // 1. Categorías
    const { data: cats, error: catErr } = await supabase.from('categories').select('*').order('name');
    if (!catErr && cats) {
      CATEGORIES.length = 0;
      CATEGORIES.push(...cats);
    }

    // 2. Cursos
    const { data: crs, error: crsErr } = await supabase.from('courses').select('*').order('created_at', { ascending: false });
    if (!crsErr && crs) {
      COURSES.length = 0;
      COURSES.push(...crs.map(c => ({
        id: c.id,
        title: c.title,
        description: c.description,
        categoryId: c.category_id,
        level: c.level,
        coverImage: c.cover_image,
        docenteId: c.docente_id,
        status: c.status,
        contentType: c.content_type,
        rating: Number(c.rating),
        reviewCount: c.review_count,
        studentCount: c.student_count,
        resourceCount: c.resource_count,
        duration: c.duration,
        objectives: c.objectives || [],
        createdAt: c.created_at
      })));
    }

    // 3. Módulos
    const { data: mods, error: modErr } = await supabase.from('modules').select('*').order('order');
    if (!modErr && mods) {
      MODULES.length = 0;
      MODULES.push(...mods.map(m => ({
        id: m.id,
        courseId: m.course_id,
        title: m.title,
        order: m.order
      })));
    }

    // 4. Lecciones
    const { data: less, error: lessErr } = await supabase.from('lessons').select('*').order('order');
    if (!lessErr && less) {
      LESSONS.length = 0;
      LESSONS.push(...less.map(l => ({
        id: l.id,
        moduleId: l.module_id,
        title: l.title,
        description: l.description,
        order: l.order,
        duration: l.duration
      })));
    }

    // 5. Recursos
    const { data: res, error: resErr } = await supabase.from('resources').select('*').order('order');
    if (!resErr && res) {
      RESOURCES.length = 0;
      RESOURCES.push(...res.map(r => ({
        id: r.id,
        lessonId: r.lesson_id,
        type: r.type,
        origin: r.origin,
        externalUrl: r.external_url,
        thumbnailUrl: r.thumbnail_url || '',
        title: r.title,
        size: r.size || '',
        order: r.order
      })));
    }

    // 6. Inscripciones
    const { data: enrs, error: enrsErr } = await supabase.from('enrollments').select('*');
    if (!enrsErr && enrs) {
      ENROLLMENTS.length = 0;
      ENROLLMENTS.push(...enrs.map(e => ({
        id: e.id,
        courseId: e.course_id,
        studentId: e.student_id,
        date: e.date
      })));
    }

    // 7. Progreso
    const { data: progs, error: progsErr } = await supabase.from('progress').select('*');
    if (!progsErr && progs) {
      PROGRESS.length = 0;
      PROGRESS.push(...progs.map(p => ({
        id: p.id,
        studentId: p.student_id,
        lessonId: p.lesson_id,
        completed: p.completed,
        date: p.date
      })));
    }

    // 8. Perfiles (Usuarios)
    const { data: profs, error: profsErr } = await supabase.from('profiles').select('*');
    if (!profsErr && profs) {
      USERS.length = 0;
      USERS.push(...profs.map(u => ({
        id: u.id,
        name: u.name,
        email: u.email,
        role: u.role,
        avatar: u.avatar,
        suspended: u.suspended,
        createdAt: u.created_at
      })));
    }

    console.log('[MRFlix Sync] Sincronización remota finalizada.');
  } catch (err) {
    console.error('[MRFlix Sync] Error fatal al sincronizar con Supabase:', err);
  }
}

export function getDocenteName(docenteId) {
  const user = USERS.find(u => u.id === docenteId);
  return user ? user.name : 'Docente Desconocido';
}

export function getDocenteAvatar(docenteId) {
  const user = USERS.find(u => u.id === docenteId);
  return user ? user.avatar : '';
}

export function getCategoryName(categoryId) {
  const cat = CATEGORIES.find(c => c.id === categoryId);
  return cat ? cat.name : 'Sin Categoría';
}

export function getPublishedCourses() {
  return COURSES.filter(c => c.status === 'publicado');
}

export function getEnrolledCourses(studentId) {
  const enrollments = getEnrollmentsByStudent(studentId);
  return enrollments.map(e => COURSES.find(c => c.id === e.courseId)).filter(Boolean);
}

export async function saveCourse(course, modulesWithLessons) {
  // Add/Update in COURSES array
  const existingIdx = COURSES.findIndex(c => c.id === course.id);
  if (existingIdx > -1) {
    COURSES[existingIdx] = course;
  } else {
    COURSES.push(course);
  }

  // Sync to Supabase if configured
  if (isSupabaseConfigured()) {
    const supabase = getSupabaseClient();
    if (supabase) {
      try {
        const { error: courseErr } = await supabase.from('courses').upsert({
          id: course.id,
          title: course.title,
          description: course.description,
          category_id: course.categoryId,
          level: course.level,
          cover_image: course.coverImage,
          docente_id: course.docenteId,
          status: course.status,
          content_type: course.contentType || 'mixto',
          rating: course.rating || 0.0,
          review_count: course.reviewCount || 0,
          student_count: course.studentCount || 0,
          resource_count: course.resourceCount || 0,
          duration: course.duration || '0h',
          objectives: course.objectives || []
        });

        if (courseErr) throw courseErr;

        // Upsert modules, lessons and resources
        for (const mod of modulesWithLessons) {
          const { error: modErr } = await supabase.from('modules').upsert({
            id: mod.id,
            course_id: course.id,
            title: mod.title,
            order: mod.order
          });
          if (modErr) throw modErr;

          for (const les of mod.lessons) {
            const { error: lesErr } = await supabase.from('lessons').upsert({
              id: les.id,
              module_id: mod.id,
              title: les.title,
              description: les.description || '',
              order: les.order,
              duration: les.duration || '10:00'
            });
            if (lesErr) throw lesErr;

            if (les.resources && les.resources.length > 0) {
              for (const res of les.resources) {
                const { error: resErr } = await supabase.from('resources').upsert({
                  id: res.id,
                  lesson_id: les.id,
                  type: res.type,
                  origin: res.origin,
                  external_url: res.externalUrl,
                  thumbnail_url: res.thumbnailUrl || '',
                  title: res.title,
                  size: res.size || '',
                  order: res.order
                });
                if (resErr) throw resErr;
              }
            }
          }
        }
        await syncDataFromSupabase();
      } catch (err) {
        console.error('[Supabase Sync] Error al guardar curso completo:', err);
      }
    }
  } else {
    // Local mock data insertion
    for (const mod of modulesWithLessons) {
      const mIdx = MODULES.findIndex(m => m.id === mod.id);
      const modObj = { id: mod.id, courseId: course.id, title: mod.title, order: mod.order };
      if (mIdx > -1) MODULES[mIdx] = modObj;
      else MODULES.push(modObj);

      for (const les of mod.lessons) {
        const lIdx = LESSONS.findIndex(l => l.id === les.id);
        const lesObj = { id: les.id, moduleId: mod.id, title: les.title, description: les.description || '', order: les.order, duration: les.duration || '10:00' };
        if (lIdx > -1) LESSONS[lIdx] = lesObj;
        else LESSONS.push(lesObj);

        if (les.resources) {
          for (const res of les.resources) {
            const rIdx = RESOURCES.findIndex(r => r.id === res.id);
            const resObj = { id: res.id, lessonId: les.id, type: res.type, origin: res.origin, externalUrl: res.externalUrl, thumbnailUrl: res.thumbnailUrl || '', title: res.title, size: res.size || '', order: res.order };
            if (rIdx > -1) RESOURCES[rIdx] = resObj;
            else RESOURCES.push(resObj);
          }
        }
      }
    }
  }
}

export async function deleteCourse(courseId) {
  const cIdx = COURSES.findIndex(c => c.id === courseId);
  if (cIdx > -1) COURSES.splice(cIdx, 1);

  if (isSupabaseConfigured()) {
    const supabase = getSupabaseClient();
    if (supabase) {
      try {
        const { error } = await supabase.from('courses').delete().eq('id', courseId);
        if (error) throw error;
        await syncDataFromSupabase();
      } catch (err) {
        console.error('[Supabase Sync] Error al eliminar curso:', err);
      }
    }
  }
}
