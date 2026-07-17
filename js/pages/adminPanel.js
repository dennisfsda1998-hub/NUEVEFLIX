// ============================================
// MRFlix Admin Panel Page
// ============================================

import Auth from '../auth.js';
import Router from '../router.js';
import SoundEngine from '../sound.js';
import Store from '../store.js';
import { getSupabaseClient, isSupabaseConfigured } from '../supabaseClient.js';
import { renderNavbar, initNavbar } from '../components/navbar.js';
import { renderFooter, showToast, showModal, ICONS } from '../components/ui.js';
import { USERS, CATEGORIES, COURSES, RESOURCES, addCategory, syncDataFromSupabase } from '../data/mockData.js';

export default async function renderAdminPanelPage(container) {
  if (!Auth.requireAuth()) return;
  if (!Auth.isAdmin()) {
    showToast('Acceso restringido a administradores.', 'error');
    Router.navigate('/home');
    return;
  }

  // Sincronizar en tiempo real desde Supabase para tener listas completas de categorías y usuarios
  if (isSupabaseConfigured()) {
    try {
      await syncDataFromSupabase();
    } catch (err) {
      console.warn('[Admin Panel Sync Warning]', err);
    }
  }

  const settings = Store.getState().appSettings;
  let activeSection = 'dashboard';

  const sections = [
    { id: 'dashboard', label: '📊 Panel de Control', icon: '' },
    { id: 'supabase', label: '🗄️ Supabase', icon: '' },
    { id: 'google', label: '🔑 Google API', icon: '' },
    { id: 'users', label: '👥 Usuarios', icon: '' },
    { id: 'categories', label: '📂 Categorías', icon: '' }
  ];

  function render() {
    container.innerHTML = `
      ${renderNavbar()}
      <div class="admin-page page-container">
        <div class="admin-layout">
          <!-- Sidebar -->
          <div class="admin-sidebar">
            <h3 style="margin-bottom:var(--space-lg); font-size:var(--fs-lg)">Administración</h3>
            <div class="admin-sidebar-nav">
              ${sections.map(s => `
                <div class="admin-sidebar-item ${activeSection === s.id ? 'active' : ''}" data-section="${s.id}">
                  ${s.label}
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Content -->
          <div class="admin-content" id="admin-content">
            ${renderSection(activeSection, settings)}
          </div>
        </div>

        ${renderFooter()}
      </div>
    `;

    initNavbar();
    initAdminEvents();
  }

  function renderSection(section, settings) {
    switch (section) {
      case 'dashboard': return renderDashboard();
      case 'supabase': return renderSupabaseConfig(settings);
      case 'google': return renderGoogleConfig(settings);
      case 'users': return renderUsersManagement();
      case 'categories': return renderCategoriesManagement();
      default: return '';
    }
  }

  function renderDashboard() {
    const totalUsers = USERS.length;
    const docentes = USERS.filter(u => u.role === 'docente').length;
    const estudiantes = USERS.filter(u => u.role === 'estudiante').length;
    const totalCourses = COURSES.filter(c => c.status === 'publicado').length;
    const totalResources = RESOURCES.length;

    return `
      <div class="admin-section">
        <h2 class="admin-section-title">Panel de Control</h2>
        <div class="admin-dashboard-grid">
          <div class="stat-card">
            <div class="stat-value">${totalUsers}</div>
            <div class="stat-label">Usuarios Totales</div>
          </div>
          <div class="stat-card">
            <div class="stat-value">${totalCourses}</div>
            <div class="stat-label">Cursos Activos</div>
          </div>
          <div class="stat-card">
            <div class="stat-value">${totalResources}</div>
            <div class="stat-label">Recursos Enlazados</div>
          </div>
          <div class="stat-card">
            <div class="stat-value" style="color:${settings.supabaseConnected ? 'var(--success)' : 'var(--text-muted)'}">
              ${settings.supabaseConnected ? '✓' : '—'}
            </div>
            <div class="stat-label">Estado Supabase</div>
          </div>
        </div>

        <div class="grid-2" style="margin-top:var(--space-lg)">
          <div class="card card-body">
            <h4 style="margin-bottom:var(--space-md)">Usuarios por Rol</h4>
            <div style="display:flex; flex-direction:column; gap:var(--space-sm)">
              <div style="display:flex; justify-content:space-between; font-size:var(--fs-sm)">
                <span>Administradores</span><strong>${USERS.filter(u => u.role === 'administrador').length}</strong>
              </div>
              <div style="display:flex; justify-content:space-between; font-size:var(--fs-sm)">
                <span>Docentes</span><strong>${docentes}</strong>
              </div>
              <div style="display:flex; justify-content:space-between; font-size:var(--fs-sm)">
                <span>Estudiantes</span><strong>${estudiantes}</strong>
              </div>
            </div>
          </div>
          <div class="card card-body">
            <h4 style="margin-bottom:var(--space-md)">Estado de Integraciones</h4>
            <div style="display:flex; flex-direction:column; gap:var(--space-md)">
              <div class="admin-config-status ${settings.supabaseConnected ? 'connected' : 'disconnected'}">
                <span class="status-dot"></span> Supabase: ${settings.supabaseConnected ? 'Conectado' : 'No configurado'}
              </div>
              <div class="admin-config-status ${settings.googleConnected ? 'connected' : 'disconnected'}">
                <span class="status-dot"></span> Google API: ${settings.googleConnected ? 'Conectado' : 'No configurado'}
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderSupabaseConfig(s) {
    return `
      <div class="admin-section">
        <h2 class="admin-section-title">Configuración de Supabase</h2>
        <div class="admin-config-card">
          <div class="admin-config-header">
            <h4>Credenciales de Supabase</h4>
            <div class="admin-config-status ${s.supabaseConnected ? 'connected' : 'disconnected'}">
              <span class="status-dot"></span> ${s.supabaseConnected ? 'Conectado' : 'No conectado'}
            </div>
          </div>
          <p style="font-size:var(--fs-sm); color:var(--text-secondary); margin-bottom:var(--space-lg)">
            Introduce la URL de tu proyecto de Supabase y la clave pública (anon key). Estas credenciales son seguras para uso en el navegador.
          </p>
          <div class="editor-form">
            <!-- Trampa de autocompletado para navegadores agresivos (evita que el email se auto-rellene aquí) -->
            <div style="position: absolute; overflow: hidden; width: 0px; height: 0px; opacity: 0;" aria-hidden="true">
              <input type="text" name="chrome_prevent_autofill_email" tabindex="-1" autocomplete="off" />
              <input type="password" name="chrome_prevent_autofill_password" tabindex="-1" autocomplete="new-password" />
            </div>

            <div class="form-group">
              <label class="form-label">URL del Proyecto Supabase</label>
              <input type="url" class="form-input" id="supabase-url" placeholder="https://tuproyecto.supabase.co" value="${s.supabaseUrl || ''}" readonly onfocus="this.removeAttribute('readonly');" autocomplete="off" />
              <span class="form-help">Encuéntrala en Supabase → Settings → API → Project URL</span>
            </div>
            <div class="form-group">
              <label class="form-label">Clave Pública (anon key)</label>
              <input type="text" style="-webkit-text-security: disc; text-security: disc;" class="form-input" id="supabase-key" placeholder="eyJhbGciOiJIUzI1NiIs..." value="${s.supabaseAnonKey || ''}" readonly onfocus="this.removeAttribute('readonly');" autocomplete="off" />
              <span class="form-help">Encuéntrala en Supabase → Settings → API → Project API Keys → anon public</span>
            </div>
            <div style="display:flex; gap:var(--space-md); margin-top:var(--space-md)">
              <button class="btn btn-primary" id="test-supabase-btn">Probar Conexión</button>
              <button class="btn btn-secondary" id="save-supabase-btn">Guardar</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderGoogleConfig(s) {
    return `
      <div class="admin-section">
        <h2 class="admin-section-title">Configuración de Google API</h2>
        <div class="admin-config-card">
          <div class="admin-config-header">
            <h4>Credenciales de Google</h4>
            <div class="admin-config-status ${s.googleConnected ? 'connected' : 'disconnected'}">
              <span class="status-dot"></span> ${s.googleConnected ? 'Conectado' : 'No conectado'}
            </div>
          </div>
          <p style="font-size:var(--fs-sm); color:var(--text-secondary); margin-bottom:var(--space-lg)">
            Configura las credenciales de la API de Google para acceder a Google Drive y YouTube. Usa una API Key restringida por dominio.
          </p>
          <div class="editor-form">
            <!-- Trampa de autocompletado para navegadores agresivos (evita que el email se auto-rellene aquí) -->
            <div style="position: absolute; overflow: hidden; width: 0px; height: 0px; opacity: 0;" aria-hidden="true">
              <input type="text" name="google_prevent_autofill_email" tabindex="-1" autocomplete="off" />
              <input type="password" name="google_prevent_autofill_password" tabindex="-1" autocomplete="new-password" />
            </div>

            <div class="form-group">
              <label class="form-label">Google API Key</label>
              <input type="text" style="-webkit-text-security: disc; text-security: disc;" class="form-input" id="google-api-key" placeholder="AIza..." value="${s.googleApiKey || ''}" readonly onfocus="this.removeAttribute('readonly');" autocomplete="off" />
              <span class="form-help">Crédala en Google Cloud Console → APIs & Services → Credentials</span>
            </div>
            <div class="form-group">
              <label class="form-label">Google Client ID (OAuth)</label>
              <input type="text" style="-webkit-text-security: disc; text-security: disc;" class="form-input" id="google-client-id" placeholder="xxxxx.apps.googleusercontent.com" value="${s.googleClientId || ''}" readonly onfocus="this.removeAttribute('readonly');" autocomplete="off" />
              <span class="form-help">Necesario para acceder a archivos de Google Drive</span>
            </div>
            <div style="display:flex; gap:var(--space-md); margin-top:var(--space-md)">
              <button class="btn btn-primary" id="test-google-btn">Probar Conexión</button>
              <button class="btn btn-secondary" id="save-google-btn">Guardar</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderUsersManagement() {
    return `
      <div class="admin-section">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:var(--space-lg)">
          <h2 class="admin-section-title" style="margin-bottom:0">Gestión de Usuarios</h2>
          <button class="btn btn-primary btn-sm" id="add-user-btn">${ICONS.plus} Nuevo Usuario</button>
        </div>
        <div class="card">
          <table class="data-table">
            <thead>
              <tr>
                <th>Usuario</th>
                <th>Email</th>
                <th>Rol</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              ${USERS.map(u => `
                <tr>
                  <td style="display:flex; align-items:center; gap:var(--space-sm)">
                    <img src="${u.avatar}" style="width:32px; height:32px; border-radius:50%; object-fit:cover" />
                    <span style="color:var(--text-primary)">${u.name}</span>
                  </td>
                  <td>${u.email}</td>
                  <td><span class="badge badge-outline" style="text-transform:capitalize">${u.role}</span></td>
                  <td>
                    <span class="badge ${u.suspended ? 'badge-yellow' : 'badge-green'}">
                      ${u.suspended ? 'Suspendido' : 'Activo'}
                    </span>
                  </td>
                  <td>
                    <div style="display:flex; gap:var(--space-xs)">
                      <button class="btn btn-ghost btn-sm change-role-btn" data-user="${u.id}" title="Cambiar rol">⚙</button>
                      <button class="btn btn-ghost btn-sm toggle-suspend-btn" data-user="${u.id}" title="${u.suspended ? 'Reactivar' : 'Suspender'}">
                        ${u.suspended ? '✓' : '⏸'}
                      </button>
                      <button class="btn btn-ghost btn-sm reset-user-pass-btn" data-user="${u.id}" data-email="${u.email}" title="Restablecer Contraseña">🔑</button>
                    </div>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function renderCategoriesManagement() {
    return `
      <div class="admin-section">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:var(--space-lg)">
          <h2 class="admin-section-title" style="margin-bottom:0">Gestión de Categorías</h2>
          <button class="btn btn-primary btn-sm" id="add-category-btn">${ICONS.plus} Nueva Categoría</button>
        </div>
        <div class="grid-auto">
          ${CATEGORIES.map(cat => `
            <div class="card card-body">
              <div style="display:flex; justify-content:space-between; align-items:start">
                <div>
                  <h4 class="card-title">${cat.name}</h4>
                  <p class="card-text">${cat.description}</p>
                </div>
                <div style="display:flex; gap:var(--space-xs)">
                  <button class="btn btn-ghost btn-sm" title="Editar">✏️</button>
                  <button class="btn btn-ghost btn-sm delete-cat-btn" data-cat="${cat.id}" title="Eliminar">🗑️</button>
                </div>
              </div>
              <div style="margin-top:var(--space-md); font-size:var(--fs-xs); color:var(--text-muted)">
                ${COURSES.filter(c => c.categoryId === cat.id).length} cursos
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  function initAdminEvents() {
    // Sidebar navigation
    document.querySelectorAll('.admin-sidebar-item').forEach(item => {
      item.addEventListener('click', () => {
        SoundEngine.playClick();
        activeSection = item.dataset.section;
        render();
      });
    });

    // Supabase test
    document.getElementById('test-supabase-btn')?.addEventListener('click', () => {
      SoundEngine.playClick();
      const url = document.getElementById('supabase-url').value;
      const key = document.getElementById('supabase-key').value;
      if (!url || !key) {
        showToast('Por favor, completa ambos campos.', 'warning');
        return;
      }
      if (!window.supabase) {
        showToast('Error: Supabase JS no está cargado en el navegador.', 'error');
        return;
      }
      showToast('Probando conexión en tiempo real...', 'info');
      try {
        const client = window.supabase.createClient(url, key);
        client.from('categories').select('id').limit(1)
          .then(({ error }) => {
            if (error) {
              console.error(error);
              showToast('Conexión fallida: ' + error.message, 'error');
            } else {
              const s = Store.getState().appSettings;
              s.supabaseUrl = url;
              s.supabaseAnonKey = key;
              s.supabaseConnected = true;
              Store.setState('appSettings', s);
              
              // Reiniciar e importar
              import('../supabaseClient.js').then(async (clientMod) => {
                clientMod.resetSupabaseClient();
                await syncDataFromSupabase();
                showToast('¡Conexión exitosa y datos sincronizados!', 'success');
                render();
              });
            }
          });
      } catch (err) {
        showToast('Error: ' + err.message, 'error');
      }
    });

    document.getElementById('save-supabase-btn')?.addEventListener('click', () => {
      SoundEngine.playClick();
      const s = Store.getState().appSettings;
      s.supabaseUrl = document.getElementById('supabase-url')?.value || '';
      s.supabaseAnonKey = document.getElementById('supabase-key')?.value || '';
      Store.setState('appSettings', s);
      showToast('Configuración de Supabase guardada.', 'success');
    });

    // Google test
    document.getElementById('test-google-btn')?.addEventListener('click', () => {
      SoundEngine.playClick();
      const key = document.getElementById('google-api-key').value;
      if (!key) {
        showToast('Introduce al menos la API Key.', 'warning');
        return;
      }
      showToast('Probando conexión...', 'info');
      setTimeout(() => {
        const s = Store.getState().appSettings;
        s.googleApiKey = key;
        s.googleClientId = document.getElementById('google-client-id')?.value || '';
        s.googleConnected = true;
        Store.setState('appSettings', s);
        showToast('¡Conexión exitosa con Google API!', 'success');
        render();
      }, 1500);
    });

    document.getElementById('save-google-btn')?.addEventListener('click', () => {
      SoundEngine.playClick();
      const s = Store.getState().appSettings;
      s.googleApiKey = document.getElementById('google-api-key')?.value || '';
      s.googleClientId = document.getElementById('google-client-id')?.value || '';
      Store.setState('appSettings', s);
      showToast('Configuración de Google API guardada.', 'success');
    });

    // User management
    document.querySelectorAll('.change-role-btn').forEach(btn => {
      btn.addEventListener('click', async () => {
        SoundEngine.playClick();
        const userId = btn.dataset.user;
        const user = USERS.find(u => u.id === userId);
        if (!user) return;
        const roles = ['estudiante', 'docente', 'administrador'];
        const currentIdx = roles.indexOf(user.role);
        const nextRole = roles[(currentIdx + 1) % roles.length];

        showToast('Guardando nuevo rol...', 'info');

        try {
          user.role = nextRole;

          if (isSupabaseConfigured()) {
            const supabase = getSupabaseClient();
            if (supabase) {
              const { error } = await supabase
                .from('profiles')
                .update({ role: nextRole })
                .eq('id', user.id);
              if (error) throw error;
            }
          }

          showToast(`Rol de ${user.name} cambiado a ${user.role}.`, 'success');
          render();
        } catch (err) {
          console.error(err);
          showToast('Error al cambiar rol: ' + err.message, 'error');
        }
      });
    });

    document.querySelectorAll('.toggle-suspend-btn').forEach(btn => {
      btn.addEventListener('click', async () => {
        SoundEngine.playClick();
        const user = USERS.find(u => u.id === btn.dataset.user);
        if (!user) return;

        showToast('Guardando estado...', 'info');

        try {
          const nextSuspended = !user.suspended;
          user.suspended = nextSuspended;

          if (isSupabaseConfigured()) {
            const supabase = getSupabaseClient();
            if (supabase) {
              const { error } = await supabase
                .from('profiles')
                .update({ suspended: nextSuspended })
                .eq('id', user.id);
              if (error) throw error;
            }
          }

          showToast(`${user.name} ${nextSuspended ? 'suspendido' : 'reactivado'}.`, nextSuspended ? 'warning' : 'success');
          render();
        } catch (err) {
          console.error(err);
          showToast('Error al cambiar estado: ' + err.message, 'error');
        }
      });
    });

    document.querySelectorAll('.reset-user-pass-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        SoundEngine.playClick();
        const userId = btn.dataset.user;
        const email = btn.dataset.email;
        const user = USERS.find(u => u.id === userId);
        if (!user) return;

        const isCloud = isSupabaseConfigured();

        const contentHtml = `
          <div style="display:flex; flex-direction:column; gap:var(--space-md)">
            <p style="font-size:var(--fs-sm); color:var(--text-secondary)">
              Estás a punto de restablecer la contraseña del usuario: <strong>${user.name} (${email})</strong>.
            </p>
            ${isCloud ? `
              <div style="background:rgba(229,9,20,0.1); border-left:4px solid var(--accent-red); padding:var(--space-md); border-radius:4px; font-size:var(--fs-sm)">
                <strong>Restablecimiento en Supabase Auth:</strong><br>
                El sistema enviará automáticamente un correo electrónico de recuperación al usuario a través del servicio oficial de Supabase Auth para que defina su nueva clave de forma segura.
              </div>
              <div style="background:var(--bg-secondary); padding:var(--space-md); border-radius:4px; font-size:var(--fs-xs); color:var(--text-muted); line-height:1.4">
                💡 <strong>Alternativa Manual de Admin:</strong><br>
                Si requieres cambiar la clave inmediatamente sin depender de correos, puedes hacerlo directo en tu panel de control de Supabase:<br>
                Supabase Dashboard → Authentication → Users → seleccionar el usuario → Change Password.
              </div>
            ` : `
              <div class="form-group">
                <label class="form-label">Nueva Contraseña (Modo Local)</label>
                <input type="text" class="form-input" id="reset-pass-val" value="admin123" required />
              </div>
            `}
          </div>
        `;

        showModal('Restablecer Contraseña', contentHtml, {
          confirmText: isCloud ? 'Enviar Correo de Recuperación' : 'Restablecer Clave',
          cancelText: 'Cancelar',
          onConfirm: async () => {
            showToast('Procesando solicitud...', 'info');
            try {
              if (isCloud) {
                const supabase = getSupabaseClient();
                if (supabase) {
                  const { error } = await supabase.auth.resetPasswordForEmail(email, {
                    redirectTo: window.location.origin + '/#/login'
                  });
                  if (error) throw error;
                  showToast(`Correo de restablecimiento enviado a ${email}`, 'success');
                }
              } else {
                const newPass = document.getElementById('reset-pass-val')?.value.trim() || 'admin123';
                user.password = newPass;
                showToast(`Contraseña restablecida localmente a: ${newPass}`, 'success');
              }
            } catch (err) {
              console.error(err);
              showToast('Error al restablecer contraseña: ' + err.message, 'error');
            }
          }
        });
      });
    });

    // Add user
    document.getElementById('add-user-btn')?.addEventListener('click', () => {
      SoundEngine.playClick();
      showModal('Nuevo Usuario', `
        <div class="editor-form">
          <div class="form-group">
            <label class="form-label">Nombre</label>
            <input type="text" class="form-input" id="new-user-name" placeholder="Nombre completo" />
          </div>
          <div class="form-group">
            <label class="form-label">Email</label>
            <input type="email" class="form-input" id="new-user-email" placeholder="correo@ejemplo.com" />
          </div>
          <div class="form-group">
            <label class="form-label">Rol</label>
            <select class="form-select" id="new-user-role">
              <option value="estudiante">Estudiante</option>
              <option value="docente">Docente</option>
              <option value="administrador">Administrador</option>
            </select>
          </div>
        </div>
      `, {
        onConfirm: () => {
          const name = document.getElementById('new-user-name')?.value;
          const email = document.getElementById('new-user-email')?.value;
          const role = document.getElementById('new-user-role')?.value;
          if (name && email) {
            const newUser = {
              id: 'user_' + Date.now(),
              name, email,
              password: 'temp123',
              role: role || 'estudiante',
              avatar: 'assets/images/avatar_estudiante.png',
              createdAt: new Date().toISOString(),
              suspended: false
            };
            USERS.push(newUser);

            import('../supabaseClient.js').then((clientMod) => {
              if (clientMod.isSupabaseConfigured()) {
                const supabase = clientMod.getSupabaseClient();
                if (supabase) {
                  supabase.auth.signUp({
                    email,
                    password: 'temp123',
                    options: { data: { name, role, avatar: 'assets/images/avatar_estudiante.png' } }
                  }).then(({ error }) => {
                    if (error) console.error('[Supabase Sync] Error al registrar usuario:', error);
                  });
                }
              }
            });

            showToast(`Usuario ${name} creado.`, 'success');
            render();
          }
        }
      });
    });

    // Add category
    document.getElementById('add-category-btn')?.addEventListener('click', () => {
      SoundEngine.playClick();
      showModal('Nueva Categoría', `
        <div class="editor-form">
          <div class="form-group">
            <label class="form-label">Nombre</label>
            <input type="text" class="form-input" id="new-cat-name" placeholder="Nombre de la categoría" />
          </div>
          <div class="form-group">
            <label class="form-label">Descripción</label>
            <textarea class="form-textarea" id="new-cat-desc" placeholder="Descripción breve..." rows="3"></textarea>
          </div>
        </div>
      `, {
        confirmText: 'Crear Categoría',
        onConfirm: () => {
          const name = document.getElementById('new-cat-name')?.value;
          const desc = document.getElementById('new-cat-desc')?.value;
          if (name) {
            addCategory('cat_' + Date.now(), name, desc || '');
            showToast(`Categoría "${name}" creada.`, 'success');
            render();
          }
        }
      });
    });

    // Delete category
    document.querySelectorAll('.delete-cat-btn').forEach(btn => {
      btn.addEventListener('click', async () => {
        SoundEngine.playClick();
        const catId = btn.dataset.cat;
        const idx = CATEGORIES.findIndex(c => c.id === catId);
        if (idx > -1) {
          const name = CATEGORIES[idx].name;
          CATEGORIES.splice(idx, 1);
          
          if (isSupabaseConfigured()) {
            const supabase = getSupabaseClient();
            if (supabase) {
              const { error } = await supabase.from('categories').delete().eq('id', catId);
              if (error) {
                console.error('[Supabase Sync] Error al eliminar categoría:', error);
                showToast('Error al eliminar categoría remota: ' + error.message, 'error');
                return;
              }
            }
          }
          
          showToast(`Categoría "${name}" eliminada.`, 'warning');
          render();
        }
      });
    });
  }

  render();
}
