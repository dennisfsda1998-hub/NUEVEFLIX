// ============================================
// NUEVEFLIX Navbar Component — Stitch Design
// Rediseñado con paleta Material You Dark +
// acceso al panel de accesibilidad
// ============================================

import Auth from '../auth.js';
import Router from '../router.js';
import SoundEngine from '../sound.js';
import Store from '../store.js';

export function renderNavbar() {
  const user = Auth.getCurrentUser();
  if (!user) return '';

  const isAdmin = Auth.isAdmin();
  const isDocente = Auth.isDocente();
  const currentPath = Router.getCurrentRoute();

  const navLinks = [
    { path: '/home', label: 'Inicio' },
    { path: '/library', label: 'Mi Aprendizaje' },
    { path: '/courses', label: 'Cursos' },
  ];
  if (isDocente) navLinks.push({ path: '/editor', label: 'Crear Curso' });
  if (isAdmin) navLinks.push({ path: '/admin', label: 'Admin' });

  const getInitials = (name) => name?.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2) || 'U';

  return `
    <nav class="nf-navbar" id="main-navbar" role="navigation" aria-label="Navegación principal">
      <!-- Brand -->
      <div class="nf-navbar-left">
        <a class="nf-brand" data-nav="/home" href="#/home" aria-label="NUEVEFLIX - Inicio">
          NUEVEFLIX
        </a>
        <!-- Desktop Nav Links -->
        <div class="nf-nav-links" id="nf-nav-links">
          ${navLinks.map(link => `
            <a data-nav="${link.path}" href="#${link.path}"
               class="nf-nav-link ${currentPath === link.path ? 'nf-nav-link--active' : ''}"
               aria-current="${currentPath === link.path ? 'page' : 'false'}">
              ${link.label}
            </a>
          `).join('')}
        </div>
      </div>

      <!-- Right Actions -->
      <div class="nf-navbar-right">
        <!-- Search -->
        <div class="nf-search-wrap" id="nf-search-wrap">
          <span class="material-symbols-outlined nf-search-icon" aria-hidden="true">search</span>
          <input type="search"
                 class="nf-search-input"
                 id="navbar-search-input"
                 placeholder="Buscar cursos, instructores..."
                 value="${Store.getState().searchQuery || ''}"
                 autocomplete="off"
                 aria-label="Buscar cursos" />
        </div>

        <!-- Accessibility Button -->
        <button class="nf-icon-btn" id="nf-a11y-nav-btn" title="Accesibilidad (Alt+A)" aria-label="Abrir panel de accesibilidad">
          <span class="material-symbols-outlined">accessibility_new</span>
        </button>

        <!-- Notifications -->
        <button class="nf-icon-btn" id="notification-btn" aria-label="Notificaciones">
          <span class="material-symbols-outlined">notifications</span>
          <span class="nf-badge-dot" aria-hidden="true"></span>
        </button>

        <!-- Avatar + Dropdown -->
        <div class="nf-avatar-wrap" id="avatar-container">
          ${user.avatar
            ? `<img src="${user.avatar}" alt="${user.name}" class="nf-avatar" id="navbar-avatar" />`
            : `<div class="nf-avatar nf-avatar--initials" id="navbar-avatar">${getInitials(user.name)}</div>`
          }
          <!-- Dropdown -->
          <div class="nf-dropdown" id="avatar-dropdown" style="display:none;" role="menu" aria-label="Menú de usuario">
            <div class="nf-dropdown-header">
              <div class="nf-dropdown-avatar-wrap">
                ${user.avatar
                  ? `<img src="${user.avatar}" alt="" class="nf-dropdown-avatar" aria-hidden="true" />`
                  : `<div class="nf-dropdown-avatar nf-avatar--initials" aria-hidden="true">${getInitials(user.name)}</div>`
                }
              </div>
              <div>
                <div class="nf-dropdown-name">${user.name}</div>
                <div class="nf-dropdown-role">${user.role}</div>
              </div>
            </div>
            <button class="nf-dropdown-item" data-nav="/profile" role="menuitem">
              <span class="material-symbols-outlined" aria-hidden="true">person</span> Mi Perfil
            </button>
            <button class="nf-dropdown-item" id="nf-a11y-dropdown-btn" role="menuitem">
              <span class="material-symbols-outlined" aria-hidden="true">accessibility_new</span> Accesibilidad
            </button>
            ${isAdmin ? `<button class="nf-dropdown-item" data-nav="/admin" role="menuitem"><span class="material-symbols-outlined" aria-hidden="true">admin_panel_settings</span> Administración</button>` : ''}
            <button class="nf-dropdown-item" id="toggle-sound" role="menuitem">
              <span class="material-symbols-outlined" aria-hidden="true" id="sound-icon">${SoundEngine.isEnabled() ? 'volume_up' : 'volume_off'}</span>
              <span id="sound-label">${SoundEngine.isEnabled() ? 'Sonido: Activado' : 'Sonido: Desactivado'}</span>
            </button>
            <div class="nf-dropdown-divider" role="separator"></div>
            <button class="nf-dropdown-item nf-dropdown-item--danger" id="logout-btn" role="menuitem">
              <span class="material-symbols-outlined" aria-hidden="true">logout</span> Cerrar Sesión
            </button>
          </div>
        </div>

        <!-- Mobile hamburger -->
        <button class="nf-icon-btn nf-hamburger" id="nf-mobile-menu-btn" aria-label="Menú móvil" aria-expanded="false">
          <span class="material-symbols-outlined">menu</span>
        </button>
      </div>
    </nav>

    <!-- Mobile nav drawer -->
    <div id="nf-mobile-drawer" class="nf-mobile-drawer" style="display:none;" role="dialog" aria-label="Menú móvil">
      ${navLinks.map(link => `
        <a data-nav="${link.path}" href="#${link.path}"
           class="nf-mobile-link ${currentPath === link.path ? 'nf-mobile-link--active' : ''}">
          ${link.label}
        </a>
      `).join('')}
    </div>

    <style>
      /* ── NUEVEFLIX Navbar Styles (Stitch Design) ── */
      .nf-navbar {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        z-index: var(--z-navbar, 300);
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 0 64px;
        height: 64px;
        background: rgba(19, 19, 19, 0.85);
        backdrop-filter: blur(20px);
        -webkit-backdrop-filter: blur(20px);
        border-bottom: 1px solid rgba(255, 255, 255, 0.08);
        transition: background 0.3s ease;
      }
      .nf-navbar.scrolled {
        background: rgba(10, 10, 10, 0.98);
        border-bottom-color: rgba(255, 255, 255, 0.12);
      }

      .nf-navbar-left {
        display: flex;
        align-items: center;
        gap: 40px;
      }

      .nf-brand {
        font-family: 'Sora', sans-serif;
        font-size: 22px;
        font-weight: 700;
        color: #D62839;
        letter-spacing: -0.02em;
        text-decoration: none;
        cursor: pointer;
        transition: opacity 0.2s;
        flex-shrink: 0;
      }
      .nf-brand:hover { opacity: 0.85; }

      .nf-nav-links {
        display: flex;
        align-items: center;
        gap: 4px;
      }

      .nf-nav-link {
        font-family: 'Inter', sans-serif;
        font-size: 12px;
        font-weight: 700;
        letter-spacing: 0.05em;
        text-transform: uppercase;
        color: #e4bdbc;
        text-decoration: none;
        padding: 6px 12px;
        border-radius: 6px;
        transition: all 0.2s;
        white-space: nowrap;
      }
      .nf-nav-link:hover {
        color: #e5e2e1;
        background: rgba(255, 255, 255, 0.05);
      }
      .nf-nav-link--active {
        color: #ffb3b1;
        border-bottom: 2px solid #D62839;
        padding-bottom: 4px;
      }

      .nf-navbar-right {
        display: flex;
        align-items: center;
        gap: 8px;
      }

      .nf-search-wrap {
        position: relative;
        display: flex;
        align-items: center;
      }
      .nf-search-icon {
        position: absolute;
        left: 12px;
        color: #e4bdbc;
        font-size: 18px;
        pointer-events: none;
      }
      .nf-search-input {
        background: #1c1b1b;
        border: 1px solid rgba(255, 255, 255, 0.1);
        border-radius: 8px;
        padding: 8px 16px 8px 40px;
        font-family: 'Inter', sans-serif;
        font-size: 13px;
        color: #e5e2e1;
        width: 220px;
        transition: all 0.2s;
        outline: none;
      }
      .nf-search-input::placeholder { color: rgba(228, 189, 188, 0.5); }
      .nf-search-input:focus {
        border-color: #D62839;
        box-shadow: 0 0 0 1px #D62839;
        width: 260px;
      }

      .nf-icon-btn {
        position: relative;
        background: none;
        border: none;
        color: #e4bdbc;
        cursor: pointer;
        padding: 8px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.2s;
      }
      .nf-icon-btn:hover {
        background: rgba(255, 255, 255, 0.07);
        color: #e5e2e1;
      }
      .nf-icon-btn .material-symbols-outlined { font-size: 22px; }

      .nf-badge-dot {
        position: absolute;
        top: 8px;
        right: 8px;
        width: 7px;
        height: 7px;
        background: #D62839;
        border-radius: 50%;
        border: 1.5px solid #131313;
      }

      .nf-avatar-wrap { position: relative; cursor: pointer; }
      .nf-avatar {
        width: 36px;
        height: 36px;
        border-radius: 50%;
        object-fit: cover;
        border: 1.5px solid rgba(255,255,255,0.15);
        transition: border-color 0.2s;
        display: block;
      }
      .nf-avatar:hover { border-color: #D62839; }
      .nf-avatar--initials {
        background: #D62839;
        display: flex;
        align-items: center;
        justify-content: center;
        font-family: 'Inter', sans-serif;
        font-size: 13px;
        font-weight: 700;
        color: white;
      }

      /* Dropdown */
      .nf-dropdown {
        position: absolute;
        top: calc(100% + 12px);
        right: 0;
        width: 220px;
        background: #1c1b1b;
        border: 1px solid rgba(255,255,255,0.1);
        border-radius: 12px;
        box-shadow: 0 20px 60px rgba(0,0,0,0.7);
        overflow: hidden;
        animation: nf-dropdown-in 0.18s ease;
        z-index: 1000;
      }
      @keyframes nf-dropdown-in {
        from { opacity: 0; transform: translateY(-8px); }
        to   { opacity: 1; transform: translateY(0); }
      }
      .nf-dropdown-header {
        padding: 14px 16px;
        border-bottom: 1px solid rgba(255,255,255,0.07);
        display: flex;
        align-items: center;
        gap: 10px;
      }
      .nf-dropdown-avatar-wrap .nf-dropdown-avatar {
        width: 36px;
        height: 36px;
        border-radius: 50%;
        object-fit: cover;
      }
      .nf-dropdown-name {
        font-family: 'Inter', sans-serif;
        font-size: 13px;
        font-weight: 600;
        color: #e5e2e1;
      }
      .nf-dropdown-role {
        font-family: 'Inter', sans-serif;
        font-size: 11px;
        color: #ab8887;
        text-transform: capitalize;
      }
      .nf-dropdown-item {
        width: 100%;
        background: none;
        border: none;
        padding: 11px 16px;
        display: flex;
        align-items: center;
        gap: 10px;
        font-family: 'Inter', sans-serif;
        font-size: 13px;
        color: #e4bdbc;
        cursor: pointer;
        transition: background 0.15s;
        text-align: left;
      }
      .nf-dropdown-item:hover { background: rgba(255,255,255,0.05); color: #e5e2e1; }
      .nf-dropdown-item .material-symbols-outlined { font-size: 17px; color: #ab8887; }
      .nf-dropdown-item--danger { color: #ffb4ab; }
      .nf-dropdown-item--danger .material-symbols-outlined { color: #ffb4ab; }
      .nf-dropdown-divider {
        height: 1px;
        background: rgba(255,255,255,0.07);
        margin: 4px 0;
      }

      /* Mobile */
      .nf-hamburger { display: none; }
      .nf-mobile-drawer {
        position: fixed;
        top: 64px;
        left: 0;
        right: 0;
        background: #0e0e0e;
        border-bottom: 1px solid rgba(255,255,255,0.1);
        padding: 16px;
        display: flex;
        flex-direction: column;
        gap: 4px;
        z-index: 299;
      }
      .nf-mobile-link {
        font-family: 'Inter', sans-serif;
        font-size: 14px;
        font-weight: 600;
        color: #e4bdbc;
        text-decoration: none;
        padding: 12px 16px;
        border-radius: 8px;
        transition: all 0.2s;
      }
      .nf-mobile-link:hover, .nf-mobile-link--active {
        background: rgba(214,40,57,0.1);
        color: #D62839;
      }

      @media (max-width: 768px) {
        .nf-navbar { padding: 0 16px; }
        .nf-nav-links { display: none; }
        .nf-search-wrap { display: none; }
        .nf-hamburger { display: flex; }
        .nf-search-input { width: 140px; }
      }
      @media (max-width: 480px) {
        .nf-brand { font-size: 18px; }
      }
    </style>
  `;
}

export function initNavbar() {
  const navbar = document.getElementById('main-navbar');
  if (!navbar) return;

  // Scroll effect
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  }, { passive: true });

  // Navigation links (all [data-nav] elements)
  document.querySelectorAll('[data-nav]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      SoundEngine.playClick();
      Router.navigate(el.dataset.nav);
      // Close mobile drawer if open
      const drawer = document.getElementById('nf-mobile-drawer');
      if (drawer) drawer.style.display = 'none';
    });
  });

  // Avatar dropdown toggle
  const avatarWrap = document.getElementById('avatar-container');
  const dropdown = document.getElementById('avatar-dropdown');
  if (avatarWrap && dropdown) {
    avatarWrap.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = dropdown.style.display !== 'none';
      dropdown.style.display = isOpen ? 'none' : 'block';
    });
    document.addEventListener('click', () => { dropdown.style.display = 'none'; });
  }

  // Mobile drawer
  const mobileBtn = document.getElementById('nf-mobile-menu-btn');
  const drawer = document.getElementById('nf-mobile-drawer');
  if (mobileBtn && drawer) {
    mobileBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = drawer.style.display !== 'none';
      drawer.style.display = isOpen ? 'none' : 'flex';
      mobileBtn.setAttribute('aria-expanded', !isOpen);
    });
    document.addEventListener('click', (e) => {
      if (!navbar.contains(e.target) && !drawer.contains(e.target)) {
        drawer.style.display = 'none';
      }
    });
  }

  // Search
  const searchInput = document.getElementById('navbar-search-input');
  if (searchInput) {
    let searchTimeout;
    searchInput.addEventListener('input', (e) => {
      clearTimeout(searchTimeout);
      searchTimeout = setTimeout(() => {
        Store.setState('searchQuery', e.target.value);
        if (Router.getCurrentRoute() !== '/home') {
          Router.navigate('/home');
        } else {
          import('../pages/home.js').then(m => {
            const app = document.getElementById('app');
            if (app) m.default(app);
          });
        }
      }, 350);
    });
  }

  // Sound toggle
  document.getElementById('toggle-sound')?.addEventListener('click', () => {
    const enabled = !SoundEngine.isEnabled();
    SoundEngine.setEnabled(enabled);
    const icon = document.getElementById('sound-icon');
    const label = document.getElementById('sound-label');
    if (icon) icon.textContent = enabled ? 'volume_up' : 'volume_off';
    if (label) label.textContent = enabled ? 'Sonido: Activado' : 'Sonido: Desactivado';
    Store.setState('soundEnabled', enabled);
  });

  // Logout
  document.getElementById('logout-btn')?.addEventListener('click', async () => {
    SoundEngine.playClick();
    const { default: Auth } = await import('../auth.js');
    await Auth.logout();
    Router.navigate('/login');
  });

  // Accessibility panel triggers from navbar
  const a11yTrigger = document.getElementById('nf-a11y-trigger');
  const a11yNavBtn = document.getElementById('nf-a11y-nav-btn');
  const a11yDropdownBtn = document.getElementById('nf-a11y-dropdown-btn');
  const a11yPanel = document.getElementById('nf-a11y-panel');

  const toggleA11yPanel = () => {
    if (a11yPanel) {
      const isOpen = a11yPanel.style.display !== 'none';
      a11yPanel.style.display = isOpen ? 'none' : 'block';
    }
  };

  a11yNavBtn?.addEventListener('click', toggleA11yPanel);
  a11yDropdownBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    if (dropdown) dropdown.style.display = 'none';
    toggleA11yPanel();
  });
}
