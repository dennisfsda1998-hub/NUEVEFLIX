// ============================================
// NUEVEFLIX Accessibility Panel
// Panel flotante de accesibilidad neurodidáctica
// Incluye: modo dislexia, regla de lectura,
// TTS, modo bajo en estímulos
// ============================================

import SoundEngine from '../sound.js';

const A11Y_PREFS_KEY = 'nf_a11y_prefs';

const DEFAULT_PREFS = {
  dyslexiaMode: false,
  readingGuide: false,
  reducedMotion: false,
  lowStimulus: false,
  ttsEnabled: false,
  fontSize: 'normal', // 'normal' | 'large' | 'xlarge'
  contrast: 'normal', // 'normal' | 'high'
};

export function getA11yPrefs() {
  const saved = localStorage.getItem(A11Y_PREFS_KEY);
  return saved ? { ...DEFAULT_PREFS, ...JSON.parse(saved) } : { ...DEFAULT_PREFS };
}

export function saveA11yPrefs(prefs) {
  localStorage.setItem(A11Y_PREFS_KEY, JSON.stringify(prefs));
}

export function applyA11yPrefs(prefs) {
  const root = document.documentElement;
  
  // Modo Dislexia
  if (prefs.dyslexiaMode) {
    root.classList.add('dyslexia-mode');
  } else {
    root.classList.remove('dyslexia-mode');
  }
  
  // Tamaño de fuente
  root.classList.remove('font-large', 'font-xlarge');
  if (prefs.fontSize === 'large') root.classList.add('font-large');
  if (prefs.fontSize === 'xlarge') root.classList.add('font-xlarge');
  
  // Modo bajo en estímulos
  if (prefs.lowStimulus) {
    root.classList.add('low-stimulus');
  } else {
    root.classList.remove('low-stimulus');
  }
  
  // Alto contraste
  if (prefs.contrast === 'high') {
    root.classList.add('high-contrast');
  } else {
    root.classList.remove('high-contrast');
  }
  
  // Regla de lectura
  const guide = document.getElementById('nf-reading-guide');
  if (prefs.readingGuide) {
    if (!guide) createReadingGuide();
    else guide.style.display = 'block';
  } else {
    if (guide) guide.style.display = 'none';
  }
}

function createReadingGuide() {
  if (document.getElementById('nf-reading-guide')) return;
  const guide = document.createElement('div');
  guide.id = 'nf-reading-guide';
  guide.style.cssText = `
    position: fixed;
    left: 0;
    right: 0;
    height: 60px;
    background: rgba(214, 40, 57, 0.06);
    border-top: 1px solid rgba(214, 40, 57, 0.15);
    border-bottom: 1px solid rgba(214, 40, 57, 0.15);
    pointer-events: none;
    z-index: 9998;
    transform: translateY(-50%);
    transition: top 0.05s linear;
  `;
  document.body.appendChild(guide);
  
  document.addEventListener('mousemove', (e) => {
    const g = document.getElementById('nf-reading-guide');
    if (g && g.style.display !== 'none') {
      g.style.top = e.clientY + 'px';
    }
  });
}

// Text-to-Speech
let ttsUtterance = null;
export function speakText(text) {
  if (!window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  ttsUtterance = new SpeechSynthesisUtterance(text);
  ttsUtterance.lang = 'es-ES';
  ttsUtterance.rate = 0.9;
  ttsUtterance.pitch = 1.0;
  const voices = window.speechSynthesis.getVoices();
  const esVoice = voices.find(v => v.lang.startsWith('es'));
  if (esVoice) ttsUtterance.voice = esVoice;
  window.speechSynthesis.speak(ttsUtterance);
}

export function stopTTS() {
  if (window.speechSynthesis) window.speechSynthesis.cancel();
}

// ── Render del Panel de Accesibilidad ──

export function renderAccessibilityPanel() {
  const prefs = getA11yPrefs();
  return `
    <div id="nf-a11y-panel" role="dialog" aria-label="Panel de Accesibilidad" aria-modal="true"
         style="display:none; position:fixed; top:80px; right:16px; width:320px; background:#1A1A1A; border:1px solid rgba(255,255,255,0.08); border-radius:12px; z-index:9999; box-shadow: 0 20px 60px rgba(0,0,0,0.8); font-family:'Inter',sans-serif; overflow:hidden;">
      <!-- Header -->
      <div style="background:#D62839; padding:16px 20px; display:flex; justify-content:space-between; align-items:center;">
        <div style="display:flex; align-items:center; gap:8px;">
          <span class="material-symbols-outlined" style="color:white; font-size:20px;">accessibility_new</span>
          <span style="color:white; font-weight:700; font-size:14px; letter-spacing:0.05em; text-transform:uppercase;">Accesibilidad</span>
        </div>
        <button id="nf-a11y-close" aria-label="Cerrar panel" style="background:rgba(255,255,255,0.2); border:none; border-radius:50%; width:28px; height:28px; cursor:pointer; color:white; display:flex; align-items:center; justify-content:center;">
          <span class="material-symbols-outlined" style="font-size:16px;">close</span>
        </button>
      </div>
      
      <!-- Body -->
      <div style="padding:20px; display:flex; flex-direction:column; gap:16px; max-height:calc(100vh - 200px); overflow-y:auto;">
        
        <!-- Modo Dislexia -->
        <div style="display:flex; justify-content:space-between; align-items:center; padding:12px; background:rgba(255,255,255,0.03); border-radius:8px; border:1px solid rgba(255,255,255,0.05);">
          <div style="display:flex; align-items:center; gap:10px;">
            <span class="material-symbols-outlined" style="color:#e4bdbc; font-size:20px;">text_fields</span>
            <div>
              <div style="color:#e5e2e1; font-weight:600; font-size:13px;">Modo Dislexia</div>
              <div style="color:#ab8887; font-size:11px;">Fuente OpenDyslexic</div>
            </div>
          </div>
          <label class="nf-toggle" aria-label="Modo Dislexia">
            <input type="checkbox" id="toggle-dyslexia" \${prefs.dyslexiaMode ? 'checked' : ''} />
            <span class="nf-toggle-slider"></span>
          </label>
        </div>
        
        <!-- Regla de Lectura -->
        <div style="display:flex; justify-content:space-between; align-items:center; padding:12px; background:rgba(255,255,255,0.03); border-radius:8px; border:1px solid rgba(255,255,255,0.05);">
          <div style="display:flex; align-items:center; gap:10px;">
            <span class="material-symbols-outlined" style="color:#e4bdbc; font-size:20px;">border_horizontal</span>
            <div>
              <div style="color:#e5e2e1; font-weight:600; font-size:13px;">Regla de Lectura</div>
              <div style="color:#ab8887; font-size:11px;">Guía visual anti-TDAH</div>
            </div>
          </div>
          <label class="nf-toggle" aria-label="Regla de Lectura">
            <input type="checkbox" id="toggle-reading-guide" \${prefs.readingGuide ? 'checked' : ''} />
            <span class="nf-toggle-slider"></span>
          </label>
        </div>
        
        <!-- Lector de pantalla -->
        <div style="display:flex; justify-content:space-between; align-items:center; padding:12px; background:rgba(255,255,255,0.03); border-radius:8px; border:1px solid rgba(255,255,255,0.05);">
          <div style="display:flex; align-items:center; gap:10px;">
            <span class="material-symbols-outlined" style="color:#e4bdbc; font-size:20px;">record_voice_over</span>
            <div>
              <div style="color:#e5e2e1; font-weight:600; font-size:13px;">Lector de Pantalla</div>
              <div style="color:#ab8887; font-size:11px;">Text-to-Speech</div>
            </div>
          </div>
          <label class="nf-toggle" aria-label="Lector de Pantalla">
            <input type="checkbox" id="toggle-tts" \${prefs.ttsEnabled ? 'checked' : ''} />
            <span class="nf-toggle-slider"></span>
          </label>
        </div>
        
        <!-- Bajo en Estímulos -->
        <div style="display:flex; justify-content:space-between; align-items:center; padding:12px; background:rgba(255,255,255,0.03); border-radius:8px; border:1px solid rgba(255,255,255,0.05);">
          <div style="display:flex; align-items:center; gap:10px;">
            <span class="material-symbols-outlined" style="color:#e4bdbc; font-size:20px;">energy_savings_leaf</span>
            <div>
              <div style="color:#e5e2e1; font-weight:600; font-size:13px;">Bajo en Estímulos</div>
              <div style="color:#ab8887; font-size:11px;">Sin animaciones ni sonidos</div>
            </div>
          </div>
          <label class="nf-toggle" aria-label="Bajo en Estímulos">
            <input type="checkbox" id="toggle-low-stimulus" \${prefs.lowStimulus ? 'checked' : ''} />
            <span class="nf-toggle-slider"></span>
          </label>
        </div>
        
        <!-- Tamaño de Fuente -->
        <div style="padding:12px; background:rgba(255,255,255,0.03); border-radius:8px; border:1px solid rgba(255,255,255,0.05);">
          <div style="display:flex; align-items:center; gap:8px; margin-bottom:10px;">
            <span class="material-symbols-outlined" style="color:#e4bdbc; font-size:20px;">format_size</span>
            <span style="color:#e5e2e1; font-weight:600; font-size:13px;">Tamaño de Texto</span>
          </div>
          <div style="display:flex; gap:8px;">
            <button class="nf-font-btn \${prefs.fontSize === 'normal' ? 'active' : ''}" data-size="normal" style="flex:1; padding:8px; border-radius:6px; font-size:12px; font-weight:600; cursor:pointer; transition:all 0.2s; border:1px solid rgba(255,255,255,0.1); background:\${prefs.fontSize === 'normal' ? '#D62839' : 'rgba(255,255,255,0.05)'}; color:white;">A Normal</button>
            <button class="nf-font-btn \${prefs.fontSize === 'large' ? 'active' : ''}" data-size="large" style="flex:1; padding:8px; border-radius:6px; font-size:14px; font-weight:600; cursor:pointer; transition:all 0.2s; border:1px solid rgba(255,255,255,0.1); background:\${prefs.fontSize === 'large' ? '#D62839' : 'rgba(255,255,255,0.05)'}; color:white;">A+ Grande</button>
            <button class="nf-font-btn \${prefs.fontSize === 'xlarge' ? 'active' : ''}" data-size="xlarge" style="flex:1; padding:8px; border-radius:6px; font-size:16px; font-weight:700; cursor:pointer; transition:all 0.2s; border:1px solid rgba(255,255,255,0.1); background:\${prefs.fontSize === 'xlarge' ? '#D62839' : 'rgba(255,255,255,0.05)'}; color:white;">A++ XL</button>
          </div>
        </div>
        
        <!-- Atajo de teclado -->
        <div style="text-align:center; color:#5b403f; font-size:11px; padding-top:4px;">
          Atajo: <kbd style="background:#2a2a2a; border:1px solid rgba(255,255,255,0.1); border-radius:4px; padding:2px 6px; font-family:monospace;">Alt+A</kbd>
        </div>
      </div>
    </div>
    
    <!-- Floating Trigger Button -->
    <button id="nf-a11y-trigger" aria-label="Abrir panel de accesibilidad" title="Accesibilidad (Alt+A)"
            style="position:fixed; bottom:24px; right:24px; width:52px; height:52px; background:#D62839; border:none; border-radius:50%; cursor:pointer; z-index:9997; display:flex; align-items:center; justify-content:center; box-shadow:0 4px 20px rgba(214,40,57,0.5); transition:all 0.3s;">
      <span class="material-symbols-outlined" style="color:white; font-size:24px;">accessibility_new</span>
    </button>
    
    <!-- Toggle CSS Styles -->
    <style>
      .nf-toggle { position:relative; display:inline-block; width:44px; height:24px; }
      .nf-toggle input { opacity:0; width:0; height:0; }
      .nf-toggle-slider { position:absolute; cursor:pointer; top:0; left:0; right:0; bottom:0; background:#353534; border-radius:24px; transition:0.3s; }
      .nf-toggle-slider::before { position:absolute; content:""; width:18px; height:18px; left:3px; bottom:3px; background:white; border-radius:50%; transition:0.3s; }
      .nf-toggle input:checked + .nf-toggle-slider { background:#D62839; }
      .nf-toggle input:checked + .nf-toggle-slider::before { transform:translateX(20px); }
      
      /* Modo Dislexia */
      .dyslexia-mode, .dyslexia-mode * {
        font-family: 'OpenDyslexic', 'Comic Sans MS', sans-serif !important;
        letter-spacing: 0.08em !important;
        line-height: 1.8 !important;
        word-spacing: 0.1em !important;
      }
      
      /* Tamaño de fuente */
      .font-large body, .font-large p, .font-large span, .font-large li, .font-large a {
        font-size: 1.1em !important;
      }
      .font-xlarge body, .font-xlarge p, .font-xlarge span, .font-xlarge li, .font-xlarge a {
        font-size: 1.25em !important;
      }
      
      /* Bajo en estímulos */
      .low-stimulus * {
        animation: none !important;
        transition: none !important;
      }
      .low-stimulus .intro-logo, .low-stimulus .badge-dot {
        display: none !important;
      }
      
      /* Alto contraste */
      .high-contrast {
        --nf-red: #FF4444;
        --bg-secondary: #000000;
        filter: contrast(1.2);
      }
      
      /* Focus visible mejorado */
      *:focus-visible {
        outline: 3px solid #D62839 !important;
        outline-offset: 3px !important;
        border-radius: 4px !important;
      }
    </style>
  `;
}

export function initAccessibilityPanel() {
  // Aplicar preferencias guardadas al cargar
  const prefs = getA11yPrefs();
  applyA11yPrefs(prefs);
  
  // Trigger button
  const trigger = document.getElementById('nf-a11y-trigger');
  const panel = document.getElementById('nf-a11y-panel');
  
  if (!trigger || !panel) return;
  
  trigger.addEventListener('click', () => {
    const isOpen = panel.style.display !== 'none';
    panel.style.display = isOpen ? 'none' : 'block';
    trigger.style.transform = isOpen ? 'scale(1)' : 'scale(0.9)';
  });
  
  // Close button
  document.getElementById('nf-a11y-close')?.addEventListener('click', () => {
    panel.style.display = 'none';
    trigger.style.transform = 'scale(1)';
  });
  
  // Atajos de teclado
  document.addEventListener('keydown', (e) => {
    if (e.altKey && e.key === 'a') {
      e.preventDefault();
      const isOpen = panel.style.display !== 'none';
      panel.style.display = isOpen ? 'none' : 'block';
    }
  });
  
  // Toggle handlers
  const handlers = [
    { id: 'toggle-dyslexia', key: 'dyslexiaMode' },
    { id: 'toggle-reading-guide', key: 'readingGuide' },
    { id: 'toggle-tts', key: 'ttsEnabled' },
    { id: 'toggle-low-stimulus', key: 'lowStimulus' },
  ];
  
  handlers.forEach(({ id, key }) => {
    document.getElementById(id)?.addEventListener('change', (e) => {
      const p = getA11yPrefs();
      p[key] = e.target.checked;
      saveA11yPrefs(p);
      applyA11yPrefs(p);
      if (key === 'lowStimulus' && e.target.checked) {
        SoundEngine.setEnabled(false);
      }
    });
  });
  
  // Font size buttons
  document.querySelectorAll('.nf-font-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const size = btn.dataset.size;
      const p = getA11yPrefs();
      p.fontSize = size;
      saveA11yPrefs(p);
      applyA11yPrefs(p);
      // Update button styles
      document.querySelectorAll('.nf-font-btn').forEach(b => {
        b.style.background = b.dataset.size === size ? '#D62839' : 'rgba(255,255,255,0.05)';
      });
    });
  });
  
  // Click fuera para cerrar
  document.addEventListener('click', (e) => {
    if (!panel.contains(e.target) && !trigger.contains(e.target)) {
      panel.style.display = 'none';
    }
  });
}
