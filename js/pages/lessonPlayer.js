// ============================================
// MRFlix Lesson Player Page
// ============================================

import Auth from '../auth.js';
import Router from '../router.js';
import SoundEngine from '../sound.js';
import { showToast, ICONS } from '../components/ui.js';
import {
  COURSES, getModulesByCourse, getLessonsByModule, getResourcesByLesson,
  isLessonCompleted, toggleLessonComplete, getCourseProgress, LESSONS
} from '../data/mockData.js';

export default async function renderLessonPlayerPage(container, params) {
  if (!Auth.requireAuth()) return;

  const { courseId, lessonId } = params;
  const course = COURSES.find(c => c.id === courseId);
  const lesson = LESSONS.find(l => l.id === lessonId);
  if (!course || !lesson) {
    container.innerHTML = '<div style="padding:120px 40px"><h2>Lección no encontrada</h2></div>';
    return;
  }

  const user = Auth.getCurrentUser();
  const modules = getModulesByCourse(courseId);
  const allLessons = modules.flatMap(m => getLessonsByModule(m.id));
  const currentIndex = allLessons.findIndex(l => l.id === lessonId);
  const nextLesson = currentIndex < allLessons.length - 1 ? allLessons[currentIndex + 1] : null;
  const progress = getCourseProgress(courseId, user.id);
  const resources = getResourcesByLesson(lessonId);
  const videoResource = resources.find(r => r.type === 'video');
  const completed = isLessonCompleted(lessonId, user.id);

  // Get YouTube embed URL
  let embedUrl = '';
  if (videoResource) {
    const match = videoResource.externalUrl.match(/(?:v=|youtu\.be\/)([^&?]+)/);
    if (match) embedUrl = `https://www.youtube.com/embed/${match[1]}?rel=0&modestbranding=1`;
  }

  container.innerHTML = `
    <style>
    @keyframes shake {
      0%, 100% { transform: translateX(0); }
      25% { transform: translateX(-6px); }
      75% { transform: translateX(6px); }
    }
    .resource-link.opened {
      background: rgba(46,204,113,0.05) !important;
      border-color: rgba(46,204,113,0.2) !important;
    }
    </style>
    <div class="player-page">
      <!-- Player Header -->
      <div class="player-header">
        <button class="player-back-btn" id="player-back-btn">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="15 18 9 12 15 6"/></svg>
        </button>
        <div class="player-course-info">
          <div class="player-course-label">${course.level}</div>
          <div class="player-course-title">${course.title}</div>
        </div>
        <button class="btn btn-outline btn-sm" id="report-btn">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg>
          Reportar Problema
        </button>
      </div>

      <!-- Main Content -->
      <div class="player-layout" style="padding-top:var(--navbar-height)">
        <div class="player-main">
          <!-- Video -->
          <div class="player-video-container">
            ${embedUrl ? `
              <iframe src="${embedUrl}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen title="${lesson.title}"></iframe>
            ` : `
              <div class="player-video-placeholder" style="background-image: url('${course.coverImage}')">
                <div class="player-play-btn">
                  ${ICONS.play}
                </div>
              </div>
            `}
          </div>

          <!-- Lesson Info -->
          <div class="player-lesson-content">
            <h1 class="player-lesson-title">${lesson.order}. ${lesson.title}</h1>
            <p class="player-lesson-desc">${lesson.description}</p>

            <div style="display:flex; gap:var(--space-md); align-items:center; margin-bottom:var(--space-xl)">
              <button class="btn ${completed ? 'btn-primary' : 'btn-outline'}" id="mark-complete-btn">
                ${completed ? ICONS.checkCircle : ICONS.playCircle}
                ${completed ? 'Completada' : 'Marcar como completada'}
              </button>
            </div>

            ${resources.length > 0 ? `
              <hr style="border-color:var(--border-subtle); margin-bottom:var(--space-xl)">
              <h3 style="display:flex; align-items:center; gap:var(--space-sm); color:var(--accent-red); margin-bottom:var(--space-lg)">
                ${ICONS.doc} Recursos de la Lección
              </h3>
              <div style="display:grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap:var(--space-md)">
                ${resources.map(r => {
                  const iconClass = `resource-icon-${r.type}`;
                  const typeLabels = { pdf: 'PDF', doc: 'Documento', slides: 'Presentación', sheet: 'Hoja de Cálculo', video: 'Video' };
                  const openedList = JSON.parse(localStorage.getItem('mrflix_opened_resources') || '[]');
                  const isOpened = openedList.includes(r.id);
                  return `
                    <a href="${r.externalUrl}" target="_blank" class="resource-item resource-link ${isOpened ? 'opened' : ''}" data-resource-id="${r.id}" style="text-decoration:none; display:flex; position:relative;">
                      <div class="resource-icon ${iconClass}">${r.type === 'video' ? ICONS.video : ICONS.doc}</div>
                      <div class="resource-info" style="flex:1">
                        <div class="resource-name" style="font-weight:600; display:flex; align-items:center; gap:6px;">
                          ${r.title}
                          ${isOpened ? `<span class="opened-badge" style="font-size:9px; background:rgba(46,204,113,0.15); color:#2ecc71; padding:2px 6px; border-radius:10px; font-weight:700">✓ VISTO</span>` : ''}
                        </div>
                        <div class="resource-meta">${typeLabels[r.type] || r.type}${r.size ? ' · ' + r.size : ''}</div>
                      </div>
                    </a>
                  `;
                }).join('')}
              </div>
            ` : ''}
          </div>
        </div>

        <!-- Sidebar -->
        <div class="player-sidebar">
          <div class="player-sidebar-header">
            <h3 class="player-sidebar-title">Contenido del Curso</h3>
            <div class="player-sidebar-progress">
              <div class="progress-bar">
                <div class="progress-bar-fill" style="width:${progress.percentage}%"></div>
              </div>
              <p class="player-sidebar-progress-text">${progress.percentage}% Completado (${progress.completed}/${progress.total} Lecciones)</p>
            </div>
          </div>

          <div style="overflow-y:auto; flex:1">
            ${modules.map((mod, idx) => {
              const modLessons = getLessonsByModule(mod.id);
              const isCurrentModule = modLessons.some(l => l.id === lessonId);
              return `
                <div class="accordion-item ${isCurrentModule ? 'open' : ''}" data-accordion>
                  <div class="accordion-header" data-accordion-toggle style="padding:var(--space-sm) var(--space-md)">
                    <div class="accordion-header-left">
                      <div>
                        <div style="font-size:var(--fs-xs); color:var(--text-muted); text-transform:uppercase">Módulo ${idx + 1}</div>
                        <div style="font-size:var(--fs-sm); font-weight:var(--fw-semibold)">${mod.title}</div>
                      </div>
                    </div>
                    <span class="accordion-chevron">${isCurrentModule ? ICONS.chevronUp : ICONS.chevronDown}</span>
                  </div>
                  <div class="accordion-body" ${isCurrentModule ? 'style="max-height:1000px"' : ''}>
                    <div class="accordion-content" style="padding:0">
                      ${modLessons.map(l => {
                        const isActive = l.id === lessonId;
                        const isComp = isLessonCompleted(l.id, user.id);
                        return `
                          <div class="lesson-item ${isActive ? 'active' : ''} ${isComp ? 'completed' : ''}" 
                               data-sidebar-lesson="${l.id}" data-course="${courseId}">
                            <span class="lesson-status">
                              ${isComp ? ICONS.checkCircle : (isActive ? `<span style="color:var(--accent-red)">${ICONS.playCircle}</span>` : ICONS.playCircle)}
                            </span>
                            <div class="lesson-info">
                              <div class="lesson-title" style="font-size:var(--fs-xs)">${l.order}. ${l.title}</div>
                              <div class="lesson-meta">${ICONS.clock} ${l.duration}</div>
                            </div>
                          </div>
                        `;
                      }).join('')}
                    </div>
                  </div>
                </div>
              `;
            }).join('')}
          </div>

          ${nextLesson ? `
            <button class="btn btn-primary player-next-btn" id="next-lesson-btn" data-next="${nextLesson.id}">
              Siguiente lección ${ICONS.arrowRight}
            </button>
          ` : `
            <button class="btn btn-primary player-next-btn" id="finish-course-btn">
              Finalizar Curso ${ICONS.check}
            </button>
          `}
        </div>
      </div>
    </div>
  `;

  // Back button
  document.getElementById('player-back-btn')?.addEventListener('click', () => {
    SoundEngine.playClick();
    Router.navigate(`/course/${courseId}`);
  });

  // Track resource clicks
  document.querySelectorAll('.resource-link').forEach(link => {
    link.addEventListener('click', () => {
      const resId = link.dataset.resourceId;
      let openedList = JSON.parse(localStorage.getItem('mrflix_opened_resources') || '[]');
      if (!openedList.includes(resId)) {
        openedList.push(resId);
        localStorage.setItem('mrflix_opened_resources', JSON.stringify(openedList));
        
        SoundEngine.playToggle();
        link.classList.add('opened');
        
        const nameEl = link.querySelector('.resource-name');
        if (nameEl && !nameEl.querySelector('.opened-badge')) {
          const badge = document.createElement('span');
          badge.className = 'opened-badge';
          badge.style.cssText = "font-size:9px; background:rgba(46,204,113,0.15); color:#2ecc71; padding:2px 6px; border-radius:10px; font-weight:700; margin-left:6px;";
          badge.textContent = '✓ VISTO';
          nameEl.appendChild(badge);
        }
      }
    });
  });

  // Mark complete
  document.getElementById('mark-complete-btn')?.addEventListener('click', () => {
    // ── PREREQUISITE CHECK: REQUIRE ALL LESSON RESOURCES TO BE OPENED ──
    const openedList = JSON.parse(localStorage.getItem('mrflix_opened_resources') || '[]');
    const missingResources = resources.filter(r => !openedList.includes(r.id));

    if (missingResources.length > 0) {
      SoundEngine.playError();
      showToast(`⚠️ Debes abrir todos los recursos (${missingResources.length} pendientes) antes de completar la lección.`, 'warning', 'Prerrequisitos Pendientes');
      
      document.querySelectorAll('.resource-link').forEach(link => {
        if (!openedList.includes(link.dataset.resourceId)) {
          link.style.border = '1px solid var(--accent-red)';
          link.style.animation = 'shake 0.5s';
          setTimeout(() => {
            link.style.animation = '';
          }, 500);
        }
      });
      return;
    }

    toggleLessonComplete(lessonId, user.id);
    const nowCompleted = isLessonCompleted(lessonId, user.id);
    if (nowCompleted) {
      showToast('¡Lección completada!', 'success');
    } else {
      showToast('Lección marcada como pendiente.', 'info');
    }
    Router.navigate(`/lesson/${courseId}/${lessonId}`);
  });

  // Next lesson
  document.getElementById('next-lesson-btn')?.addEventListener('click', () => {
    SoundEngine.playClick();
    const nextId = document.getElementById('next-lesson-btn').dataset.next;
    Router.navigate(`/lesson/${courseId}/${nextId}`);
  });

  // Finish course
  document.getElementById('finish-course-btn')?.addEventListener('click', () => {
    // Check if the last lesson itself is completed
    const openedList = JSON.parse(localStorage.getItem('mrflix_opened_resources') || '[]');
    const missingResources = resources.filter(r => !openedList.includes(r.id));

    if (missingResources.length > 0) {
      SoundEngine.playError();
      showToast(`⚠️ Debes abrir todos los recursos (${missingResources.length} pendientes) antes de finalizar el curso.`, 'warning', 'Prerrequisitos Pendientes');
      
      document.querySelectorAll('.resource-link').forEach(link => {
        if (!openedList.includes(link.dataset.resourceId)) {
          link.style.border = '1px solid var(--accent-red)';
          link.style.animation = 'shake 0.5s';
          setTimeout(() => {
            link.style.animation = '';
          }, 500);
        }
      });
      return;
    }

    if (!completed) {
      toggleLessonComplete(lessonId, user.id);
    }

    SoundEngine.playAchievement();
    showToast('¡Felicidades! Has completado el curso con éxito.', 'success', '🎓 Curso Completado');
    setTimeout(() => Router.navigate(`/course/${courseId}`), 2000);
  });

  // Sidebar lesson navigation
  document.querySelectorAll('[data-sidebar-lesson]').forEach(item => {
    item.addEventListener('click', () => {
      SoundEngine.playClick();
      Router.navigate(`/lesson/${courseId}/${item.dataset.sidebarLesson}`);
    });
  });

  // Accordion
  document.querySelectorAll('[data-accordion-toggle]').forEach(toggle => {
    toggle.addEventListener('click', () => {
      SoundEngine.playToggle();
      const item = toggle.closest('[data-accordion]');
      item.classList.toggle('open');
      const body = item.querySelector('.accordion-body');
      const chevron = item.querySelector('.accordion-chevron');
      if (item.classList.contains('open')) {
        body.style.maxHeight = '1000px';
        chevron.innerHTML = ICONS.chevronUp;
      } else {
        body.style.maxHeight = '0';
        chevron.innerHTML = ICONS.chevronDown;
      }
    });
  });

  // Report
  document.getElementById('report-btn')?.addEventListener('click', () => {
    SoundEngine.playClick();
    showToast('Reporte enviado. ¡Gracias!', 'info');
  });
}
