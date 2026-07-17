// ============================================
// NUEVEFLIX Home Page — Stitch Design
// Hero Banner 70vh + Shelves horizontales con
// carruseles Stitch y recomendaciones IA
// ============================================

import Auth from '../auth.js';
import Router from '../router.js';
import { renderNavbar, initNavbar } from '../components/navbar.js';
import { renderAccessibilityPanel, initAccessibilityPanel, getA11yPrefs, applyA11yPrefs } from '../components/accessibilityPanel.js';
import { renderFooter } from '../components/ui.js';
import {
  COURSES, CATEGORIES,
  getPublishedCourses, getEnrolledCourses, getCourseProgress,
  syncDataFromSupabase, getCategoryName
} from '../data/mockData.js';
import { isSupabaseConfigured } from '../supabaseClient.js';
import { getAIRecommendations, getStudyStreak, updateStudyStreak, getOverallMastery, getCognitiveProfile } from '../services/aiService.js';
import Store from '../store.js';

// ── Helpers ──

function renderCourseCard(course, opts = {}) {
  const { showProgress = false, progressPct = 0 } = opts;
  const levelColors = { 'Principiante': '#46d369', 'Intermedio': '#f5c518', 'Avanzado': '#D62839' };
  const levelColor = levelColors[course.level] || '#e4bdbc';

  return `
    <div class="nf-shelf-card" data-course-id="${course.id}" role="article" tabindex="0"
         aria-label="${course.title} — ${course.level}">
      <!-- Thumbnail 16:9 -->
      <div class="nf-shelf-card__thumb">
        <img src="${course.coverImage || 'assets/images/hero_main.png'}"
             alt="${course.title}"
             class="nf-shelf-card__img"
             loading="lazy"
             onerror="this.src='assets/images/hero_main.png'" />
        <div class="nf-shelf-card__overlay"></div>
        <!-- Badges -->
        <div class="nf-shelf-card__badges">
          <span class="nf-chip" style="font-size:9px;">${course.level}</span>
          ${course.contentType === 'video' ? '<span class="nf-chip nf-chip--ai"><span class="material-symbols-outlined" style="font-size:10px;">smart_display</span> Video</span>' : ''}
        </div>
        <!-- Bookmark btn -->
        <button class="nf-shelf-card__bookmark nf-bookmark-btn" data-course-id="${course.id}" aria-label="Guardar en mi lista">
          <span class="material-symbols-outlined" style="font-size:16px;">bookmark_add</span>
        </button>
        <!-- Progress bar (red line at bottom of thumbnail) -->
        ${showProgress && progressPct > 0 ? `
          <div class="nf-shelf-card__progress-bar">
            <div class="nf-shelf-card__progress-fill" style="width:${progressPct}%;"></div>
          </div>
        ` : ''}
      </div>
      <!-- Content -->
      <div class="nf-shelf-card__content">
        <div class="nf-shelf-card__meta">
          <span style="color:#D62839; font-size:10px; font-weight:700; letter-spacing:0.05em; text-transform:uppercase;">${getCategoryName(course.categoryId)}</span>
          <span style="color:rgba(255,255,255,0.2);">•</span>
          <span style="color:${levelColor}; font-size:10px; font-weight:700; text-transform:uppercase;">${course.level}</span>
        </div>
        <h3 class="nf-shelf-card__title">${course.title}</h3>
        <div class="nf-shelf-card__footer">
          ${showProgress && progressPct > 0
            ? `<span style="font-size:11px; color:#D62839;">${progressPct}% completado</span>`
            : `<span style="font-size:11px; color:#ab8887;">${course.duration || ''}</span>`
          }
          ${course.rating ? `
            <span style="display:flex; align-items:center; gap:2px; font-size:11px; color:#f5c518;">
              <span class="material-symbols-outlined" style="font-size:12px; font-variation-settings:'FILL' 1;">star</span>
              ${course.rating.toFixed(1)}
            </span>
          ` : ''}
        </div>
      </div>
    </div>
  `;
}

function renderShelf(title, cards, icon = '') {
  if (!cards || cards.trim() === '') return '';
  return `
    <section class="nf-shelf" aria-label="${title}">
      <h2 class="nf-shelf__title">
        ${icon ? `<span class="material-symbols-outlined" style="font-size:20px; color:#D62839;" aria-hidden="true">${icon}</span>` : ''}
        ${title}
      </h2>
      <div class="nf-shelf__track" role="list">
        ${cards}
      </div>
    </section>
  `;
}

// ── Main Render ──

export default async function renderHomePage(container) {
  if (!Auth.requireAuth()) return;

  // Sync con Supabase
  if (isSupabaseConfigured()) {
    try { await syncDataFromSupabase(); } catch (e) { /* silent */ }
  }

  // Actualizar racha de estudio
  updateStudyStreak();

  const user = Auth.getCurrentUser();
  const published = getPublishedCourses();
  const enrolled = getEnrolledCourses(user.id);

  // SEARCH MODE
  const query = Store.getState().searchQuery?.toLowerCase().trim() || '';
  if (query) {
    const filtered = published.filter(c =>
      c.title.toLowerCase().includes(query) ||
      c.description.toLowerCase().includes(query) ||
      getCategoryName(c.categoryId).toLowerCase().includes(query)
    );

    container.innerHTML = `
      ${renderNavbar()}
      ${renderAccessibilityPanel()}
      <main class="nf-page-main" style="padding-top:80px; padding-bottom:80px;">
        <div class="nf-search-results-header">
          <div>
            <h1 class="nf-search-results-title">Resultados: "${Store.getState().searchQuery}"</h1>
            <p class="nf-search-results-count">${filtered.length} curso(s) encontrado(s)</p>
          </div>
          <button class="nf-btn-secondary" id="clear-search-btn">
            <span class="material-symbols-outlined" style="font-size:16px;">close</span> Limpiar
          </button>
        </div>
        ${filtered.length > 0
          ? `<div class="nf-course-grid">${filtered.map(c => renderCourseCard(c)).join('')}</div>`
          : `<div class="nf-empty-state">
              <div style="font-size:3rem;">🔍</div>
              <h3>Sin resultados</h3>
              <p>Intenta con otras palabras clave como "IA", "Diseño" o "Iluminación".</p>
            </div>`
        }
      </main>
    `;

    initNavbar();
    initAccessibilityPanel();
    applyA11yPrefs(getA11yPrefs());
    document.getElementById('clear-search-btn')?.addEventListener('click', () => {
      Store.setState('searchQuery', '');
      renderHomePage(container);
    });
    initCardListeners();
    return;
  }

  // ── Build hero ──
  const heroCourse = published[0];

  // ── Continuar Aprendiendo ──
  const continueCards = enrolled.map(c => {
    const prog = getCourseProgress(c.id, user.id);
    return renderCourseCard(c, { showProgress: true, progressPct: prog.percentage });
  }).join('');

  // ── Recomendados por IA ──
  const aiRecs = getAIRecommendations(user.id, enrolled, published, getCourseProgress);
  const aiRecCards = aiRecs.map(c => renderCourseCard(c)).join('');

  // ── Populares ──
  const popularCards = [...published]
    .sort((a, b) => b.studentCount - a.studentCount)
    .map(c => renderCourseCard(c)).join('');

  // ── Nuevos ──
  const newCards = [...published]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .map(c => renderCourseCard(c)).join('');

  // ── Categorías ──
  const categoryShelvesHtml = CATEGORIES.map(cat => {
    const catCourses = published.filter(c => c.categoryId === cat.id);
    if (catCourses.length === 0) return '';
    return renderShelf(cat.name, catCourses.map(c => renderCourseCard(c)).join(''));
  }).join('');

  container.innerHTML = `
    ${renderNavbar()}
    ${renderAccessibilityPanel()}

    <main class="nf-home" role="main">
      <!-- ── Hero Banner ── -->
      ${heroCourse ? renderHeroBanner(heroCourse, user) : ''}

      <!-- ── Shelves Container ── -->
      <div class="nf-shelves-container">
        ${enrolled.length > 0 ? renderShelf('Continuar aprendiendo', continueCards, 'play_circle') : ''}
        ${aiRecCards ? renderShelf('Recomendado por IA para ti', aiRecCards, 'auto_awesome') : ''}
        ${renderShelf('Más populares', popularCards, 'trending_up')}
        ${categoryShelvesHtml}
        ${renderShelf('Nuevos cursos', newCards, 'new_releases')}
      </div>

      ${renderFooter ? renderFooter() : ''}
    </main>

    ${renderHomeStyles()}
  `;

  initNavbar();
  initAccessibilityPanel();
  applyA11yPrefs(getA11yPrefs());
  initHeroRotation(published.slice(0, 5));
  initCardListeners();
}

// ── Hero Banner Component ──

function renderHeroBanner(course, user) {
  return `
    <section class="nf-hero" id="nf-hero" aria-label="Curso destacado">
      <div class="nf-hero__bg" id="nf-hero-bg">
        <img src="${course.coverImage || 'assets/images/hero_main.png'}"
             alt=""
             class="nf-hero__img"
             id="nf-hero-img"
             aria-hidden="true"
             onerror="this.src='assets/images/hero_main.png'" />
        <div class="nf-hero__gradient-t"></div>
        <div class="nf-hero__gradient-l"></div>
      </div>

      <div class="nf-hero__content">
        <div class="nf-hero__badges">
          <span class="nf-hero-badge"><span class="material-symbols-outlined" style="font-size:12px;">new_releases</span> NUEVO</span>
          <span class="nf-hero-badge nf-hero-badge--ai"><span class="material-symbols-outlined" style="font-size:12px;">psychology</span> Impulsado por IA</span>
        </div>

        <h1 class="nf-hero__title" id="nf-hero-title">${course.title}</h1>

        <p class="nf-hero__description" id="nf-hero-desc">
          ${course.description?.slice(0, 160) + (course.description?.length > 160 ? '...' : '') || ''}
        </p>

        <div class="nf-hero__meta" id="nf-hero-meta">
          <span style="display:flex; align-items:center; gap:4px; font-size:13px; color:#e4bdbc;">
            <span class="material-symbols-outlined" style="font-size:16px;">schedule</span> ${course.duration || ''}
          </span>
          <span style="display:flex; align-items:center; gap:4px; font-size:13px; color:#e4bdbc;">
            <span class="material-symbols-outlined" style="font-size:16px;">signal_cellular_alt</span> ${course.level}
          </span>
          ${course.rating ? `
            <span style="display:flex; align-items:center; gap:4px; font-size:13px; color:#f5c518;">
              <span class="material-symbols-outlined" style="font-size:16px; font-variation-settings:'FILL' 1;">star</span>
              ${course.rating.toFixed(1)}
            </span>
          ` : ''}
        </div>

        <div class="nf-hero__actions">
          <button class="nf-btn-primary nf-hero-play-btn" id="nf-hero-play" data-course-id="${course.id}">
            <span class="material-symbols-outlined" style="font-size:22px; font-variation-settings:'FILL' 1;" aria-hidden="true">play_arrow</span>
            Continuar curso
          </button>
          <button class="nf-btn-secondary" id="nf-hero-info" data-course-id="${course.id}">
            <span class="material-symbols-outlined" style="font-size:18px;" aria-hidden="true">info</span>
            Más información
          </button>
        </div>
      </div>

      <!-- Hero dots indicator -->
      <div class="nf-hero__dots" id="nf-hero-dots" role="tablist" aria-label="Seleccionar curso destacado"></div>
    </section>
  `;
}

// ── Hero rotation ──

let heroInterval = null;
function initHeroRotation(courses) {
  if (!courses || courses.length === 0) return;
  if (heroInterval) clearInterval(heroInterval);

  let current = 0;
  const dotsContainer = document.getElementById('nf-hero-dots');

  // Build dots
  if (dotsContainer) {
    dotsContainer.innerHTML = courses.map((_, i) => `
      <button class="nf-hero-dot ${i === 0 ? 'nf-hero-dot--active' : ''}"
              role="tab" aria-selected="${i === 0}" aria-label="Curso destacado ${i + 1}"
              data-idx="${i}"></button>
    `).join('');

    dotsContainer.querySelectorAll('.nf-hero-dot').forEach(btn => {
      btn.addEventListener('click', () => {
        current = parseInt(btn.dataset.idx);
        updateHero(courses[current]);
        updateDots(current);
        resetHeroInterval(courses);
      });
    });
  }

  const updateHero = (course) => {
    const img = document.getElementById('nf-hero-img');
    const title = document.getElementById('nf-hero-title');
    const desc = document.getElementById('nf-hero-desc');
    const playBtn = document.getElementById('nf-hero-play');
    const infoBtn = document.getElementById('nf-hero-info');

    if (img) { img.style.opacity = '0'; setTimeout(() => { img.src = course.coverImage || 'assets/images/hero_main.png'; img.style.opacity = '1'; }, 300); }
    if (title) title.textContent = course.title;
    if (desc) desc.textContent = course.description?.slice(0, 160) + '...' || '';
    if (playBtn) playBtn.dataset.courseId = course.id;
    if (infoBtn) infoBtn.dataset.courseId = course.id;
  };

  const updateDots = (idx) => {
    document.querySelectorAll('.nf-hero-dot').forEach((d, i) => {
      d.classList.toggle('nf-hero-dot--active', i === idx);
      d.setAttribute('aria-selected', i === idx);
    });
  };

  const resetHeroInterval = (cs) => {
    clearInterval(heroInterval);
    heroInterval = setInterval(() => {
      current = (current + 1) % cs.length;
      updateHero(cs[current]);
      updateDots(current);
    }, 6000);
  };

  resetHeroInterval(courses);

  // Hero action buttons
  document.getElementById('nf-hero-play')?.addEventListener('click', (e) => {
    const cid = e.currentTarget.dataset.courseId;
    Router.navigate(`/course/${cid}`);
  });
  document.getElementById('nf-hero-info')?.addEventListener('click', (e) => {
    const cid = e.currentTarget.dataset.courseId;
    Router.navigate(`/course/${cid}`);
  });
}

// ── Card click listeners ──

function initCardListeners() {
  document.querySelectorAll('.nf-shelf-card').forEach(card => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('.nf-bookmark-btn')) return;
      const cid = card.dataset.courseId;
      if (cid) Router.navigate(`/course/${cid}`);
    });
    card.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') card.click();
    });
  });

  document.querySelectorAll('.nf-bookmark-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      btn.innerHTML = '<span class="material-symbols-outlined" style="font-size:16px; font-variation-settings:\'FILL\' 1; color:#D62839;">bookmark</span>';
    });
  });
}

// ── Styles ──

function renderHomeStyles() {
  return `
    <style>
      /* ── NUEVEFLIX Home Page Styles ── */
      .nf-home {
        min-height: 100vh;
        background: #131313;
        padding-top: 0;
      }

      /* Hero */
      .nf-hero {
        position: relative;
        width: 100%;
        height: 70vh;
        min-height: 560px;
        display: flex;
        align-items: flex-end;
        margin-bottom: 0;
      }
      .nf-hero__bg {
        position: absolute;
        inset: 0;
        z-index: 0;
      }
      .nf-hero__img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        object-position: center top;
        transition: opacity 0.5s;
      }
      .nf-hero__gradient-t {
        position: absolute;
        inset: 0;
        background: linear-gradient(to top, #131313 0%, rgba(19,19,19,0.7) 50%, transparent 100%);
      }
      .nf-hero__gradient-l {
        position: absolute;
        inset: 0;
        background: linear-gradient(to right, #131313 0%, rgba(19,19,19,0.5) 40%, transparent 100%);
      }
      .nf-hero__content {
        position: relative;
        z-index: 10;
        width: 100%;
        max-width: 1440px;
        margin: 0 auto;
        padding: 0 64px 64px;
        max-width: 620px;
        padding-left: 64px;
      }
      .nf-hero__badges {
        display: flex;
        gap: 8px;
        margin-bottom: 16px;
      }
      .nf-hero-badge {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        background: rgba(255,255,255,0.1);
        backdrop-filter: blur(8px);
        border: 1px solid rgba(255,255,255,0.15);
        color: white;
        font-family: 'Inter', sans-serif;
        font-size: 10px;
        font-weight: 700;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        padding: 5px 10px;
        border-radius: 999px;
      }
      .nf-hero-badge--ai {
        background: rgba(214,40,57,0.15);
        border-color: rgba(214,40,57,0.3);
        color: #ffb3b1;
      }
      .nf-hero__title {
        font-family: 'Sora', sans-serif;
        font-size: clamp(2rem, 4vw, 3rem);
        font-weight: 700;
        letter-spacing: -0.02em;
        color: white;
        line-height: 1.15;
        margin-bottom: 16px;
        text-shadow: 0 2px 20px rgba(0,0,0,0.5);
      }
      .nf-hero__description {
        font-family: 'Inter', sans-serif;
        font-size: 15px;
        color: #e4bdbc;
        line-height: 1.6;
        margin-bottom: 16px;
        display: -webkit-box;
        -webkit-line-clamp: 3;
        -webkit-box-orient: vertical;
        overflow: hidden;
      }
      .nf-hero__meta {
        display: flex;
        align-items: center;
        gap: 16px;
        margin-bottom: 24px;
        flex-wrap: wrap;
      }
      .nf-hero__actions {
        display: flex;
        gap: 12px;
        flex-wrap: wrap;
      }
      .nf-hero__dots {
        position: absolute;
        bottom: 24px;
        right: 64px;
        display: flex;
        gap: 6px;
        z-index: 10;
      }
      .nf-hero-dot {
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: rgba(255,255,255,0.3);
        border: none;
        cursor: pointer;
        transition: all 0.3s;
        padding: 0;
      }
      .nf-hero-dot--active {
        width: 24px;
        border-radius: 3px;
        background: #D62839;
        box-shadow: 0 0 8px rgba(214,40,57,0.6);
      }

      /* Buttons */
      .nf-btn-primary {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        background: #D62839;
        color: white;
        border: none;
        border-radius: 8px;
        padding: 14px 28px;
        font-family: 'Inter', sans-serif;
        font-size: 15px;
        font-weight: 700;
        cursor: pointer;
        transition: all 0.25s;
        box-shadow: 0 0 15px rgba(214,40,57,0.3);
        text-decoration: none;
      }
      .nf-btn-primary:hover {
        background: #F03A4C;
        box-shadow: 0 0 25px rgba(240,58,76,0.5);
        transform: translateY(-1px);
      }
      .nf-btn-secondary {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        background: rgba(255,255,255,0.07);
        color: white;
        border: 1px solid rgba(255,255,255,0.2);
        border-radius: 8px;
        padding: 14px 28px;
        font-family: 'Inter', sans-serif;
        font-size: 15px;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.25s;
        text-decoration: none;
      }
      .nf-btn-secondary:hover {
        background: rgba(255,255,255,0.12);
        border-color: rgba(255,255,255,0.4);
      }

      /* Shelves */
      .nf-shelves-container {
        max-width: 1440px;
        margin: 0 auto;
        padding: 0 64px;
        display: flex;
        flex-direction: column;
        gap: 48px;
        padding-bottom: 64px;
        padding-top: 48px;
      }
      .nf-shelf {}
      .nf-shelf__title {
        font-family: 'Inter', sans-serif;
        font-size: 18px;
        font-weight: 600;
        color: #e5e2e1;
        margin-bottom: 16px;
        display: flex;
        align-items: center;
        gap: 8px;
      }
      .nf-shelf__track {
        display: flex;
        gap: 16px;
        overflow-x: auto;
        padding-bottom: 12px;
        scrollbar-width: none;
        -ms-overflow-style: none;
        scroll-behavior: smooth;
        -webkit-overflow-scrolling: touch;
      }
      .nf-shelf__track::-webkit-scrollbar { display: none; }

      /* Cards */
      .nf-shelf-card {
        flex: 0 0 280px;
        min-width: 0;
        background: #1A1A1A;
        border: 1px solid rgba(255,255,255,0.08);
        border-radius: 10px;
        overflow: hidden;
        cursor: pointer;
        transition: all 0.3s ease;
        display: flex;
        flex-direction: column;
        outline: none;
      }
      .nf-shelf-card:hover, .nf-shelf-card:focus-visible {
        background: #2A2A2A;
        border-color: rgba(255,255,255,0.2);
        transform: translateY(-4px);
        box-shadow: 0 12px 40px rgba(0,0,0,0.6);
      }
      .nf-shelf-card__thumb {
        position: relative;
        aspect-ratio: 16/9;
        overflow: hidden;
        background: #0e0e0e;
      }
      .nf-shelf-card__img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        transition: transform 0.6s ease, opacity 0.3s;
        opacity: 0.9;
      }
      .nf-shelf-card:hover .nf-shelf-card__img {
        transform: scale(1.05);
        opacity: 1;
      }
      .nf-shelf-card__overlay {
        position: absolute;
        inset: 0;
        background: linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 60%);
      }
      .nf-shelf-card__badges {
        position: absolute;
        top: 10px;
        left: 10px;
        display: flex;
        gap: 4px;
      }
      .nf-shelf-card__bookmark {
        position: absolute;
        top: 8px;
        right: 8px;
        width: 30px;
        height: 30px;
        border-radius: 50%;
        background: rgba(0,0,0,0.5);
        backdrop-filter: blur(8px);
        border: 1px solid rgba(255,255,255,0.1);
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        cursor: pointer;
        opacity: 0;
        transition: all 0.2s;
      }
      .nf-shelf-card:hover .nf-shelf-card__bookmark { opacity: 1; }
      .nf-shelf-card__bookmark:hover { background: #D62839; border-color: #D62839; }

      .nf-shelf-card__progress-bar {
        position: absolute;
        bottom: 0;
        left: 0;
        right: 0;
        height: 2px;
        background: rgba(255,255,255,0.2);
      }
      .nf-shelf-card__progress-fill {
        height: 100%;
        background: #D62839;
        box-shadow: 0 0 6px rgba(214,40,57,0.8);
        transition: width 0.5s ease;
      }

      .nf-shelf-card__content {
        padding: 12px 14px;
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: 4px;
      }
      .nf-shelf-card__meta {
        display: flex;
        align-items: center;
        gap: 6px;
        font-family: 'Inter', sans-serif;
      }
      .nf-shelf-card__title {
        font-family: 'Inter', sans-serif;
        font-size: 13px;
        font-weight: 600;
        color: #e5e2e1;
        line-height: 1.35;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
        transition: color 0.2s;
      }
      .nf-shelf-card:hover .nf-shelf-card__title { color: #ffb3b1; }
      .nf-shelf-card__footer {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-top: 4px;
      }

      /* Chips */
      .nf-chip {
        display: inline-flex;
        align-items: center;
        gap: 3px;
        background: rgba(0,0,0,0.6);
        backdrop-filter: blur(8px);
        border: 1px solid rgba(255,255,255,0.1);
        color: white;
        font-family: 'Inter', sans-serif;
        font-size: 9px;
        font-weight: 700;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        padding: 3px 8px;
        border-radius: 999px;
      }
      .nf-chip--ai { background: rgba(214,40,57,0.4); border-color: rgba(214,40,57,0.5); color: #ffb3b1; }

      /* Search results */
      .nf-page-main {
        min-height: 100vh;
        background: #131313;
        max-width: 1440px;
        margin: 0 auto;
        padding: 80px 64px 80px;
      }
      .nf-search-results-header {
        display: flex;
        justify-content: space-between;
        align-items: flex-end;
        margin-bottom: 32px;
        padding-bottom: 24px;
        border-bottom: 1px solid rgba(255,255,255,0.07);
      }
      .nf-search-results-title {
        font-family: 'Sora', sans-serif;
        font-size: 2rem;
        font-weight: 700;
        color: #e5e2e1;
        margin-bottom: 4px;
      }
      .nf-search-results-count {
        font-family: 'Inter', sans-serif;
        font-size: 14px;
        color: #e4bdbc;
      }
      .nf-course-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
        gap: 20px;
      }
      .nf-empty-state {
        text-align: center;
        padding: 80px 32px;
        color: #e4bdbc;
      }
      .nf-empty-state h3 {
        font-family: 'Sora', sans-serif;
        font-size: 1.5rem;
        color: #e5e2e1;
        margin: 16px 0 8px;
      }
      .nf-empty-state p {
        font-family: 'Inter', sans-serif;
        font-size: 14px;
        color: #ab8887;
        max-width: 360px;
        margin: 0 auto;
      }

      /* Responsive */
      @media (max-width: 1024px) {
        .nf-hero__content { padding-left: 32px; }
        .nf-shelves-container { padding: 32px; }
        .nf-page-main { padding: 80px 32px 64px; }
      }
      @media (max-width: 768px) {
        .nf-navbar { padding: 0 16px; }
        .nf-hero { height: 55vh; min-height: 420px; }
        .nf-hero__content { padding: 0 16px 40px; max-width: 100%; }
        .nf-hero__title { font-size: 1.6rem; }
        .nf-hero__dots { right: 16px; bottom: 16px; }
        .nf-shelves-container { padding: 24px 16px; gap: 32px; }
        .nf-shelf-card { flex: 0 0 220px; }
        .nf-page-main { padding: 80px 16px 48px; }
      }
    </style>
  `;
}
