// ============================================
// MRFlix Sound Engine
// Netflix-inspired sonification with Web Audio API
// ============================================

const SoundEngine = (() => {
  let audioCtx = null;
  let enabled = true;
  let masterGain = null;
  let taDumBuffer = null;

  function getCtx() {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      masterGain = audioCtx.createGain();
      masterGain.gain.value = 0.3;
      masterGain.connect(audioCtx.destination);
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    return audioCtx;
  }

  function getMaster() {
    getCtx();
    return masterGain;
  }

  let taDumAudio = null;

  async function loadTaDumBuffer() {
    if (!taDumAudio) {
      taDumAudio = new Audio('assets/audio/netflix_intro.mp3');
      taDumAudio.preload = 'auto';
    }
  }

  // ── Ta-Dum (Netflix intro sound) ──
  async function playTaDum() {
    if (!enabled) return;
    
    // Reproducir el sonido
    if (!taDumAudio) {
      taDumAudio = new Audio('assets/audio/netflix_intro.mp3');
    }
    
    try {
      taDumAudio.volume = masterGain ? masterGain.gain.value : 0.4;
      taDumAudio.currentTime = 0;
      const playPromise = taDumAudio.play();
      if (playPromise !== undefined) {
        playPromise.catch(e => console.warn('Audio play failed:', e));
      }
    } catch (e) {
      console.error('Error playing taDum:', e);
    }
  }

  // ── Hover Sound ──
  function playHover() {
    if (!enabled) return;
    const ctx = getCtx();
    const master = getMaster();
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(800, now);
    osc.frequency.exponentialRampToValueAtTime(1200, now + 0.06);
    gain.gain.setValueAtTime(0.04, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
    osc.connect(gain);
    gain.connect(master);
    osc.start(now);
    osc.stop(now + 0.08);
  }

  // ── Click Sound ──
  function playClick() {
    if (!enabled) return;
    const ctx = getCtx();
    const master = getMaster();
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(600, now);
    osc.frequency.exponentialRampToValueAtTime(300, now + 0.05);
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
    osc.connect(gain);
    gain.connect(master);
    osc.start(now);
    osc.stop(now + 0.06);
  }

  // ── Navigation Whoosh ──
  function playWhoosh() {
    if (!enabled) return;
    const ctx = getCtx();
    const master = getMaster();
    const now = ctx.currentTime;

    // Filtered noise sweep
    const bufferSize = ctx.sampleRate * 0.2;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(500, now);
    filter.frequency.exponentialRampToValueAtTime(3000, now + 0.1);
    filter.frequency.exponentialRampToValueAtTime(800, now + 0.2);
    filter.Q.value = 2;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(master);
    noise.start(now);
  }

  // ── Achievement / Completion Sound ──
  function playAchievement() {
    if (!enabled) return;
    const ctx = getCtx();
    const master = getMaster();
    const now = ctx.currentTime;

    const notes = [523.25, 659.25, 783.99, 1046.50]; // C5 E5 G5 C6

    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      const t = now + i * 0.12;
      gain.gain.setValueAtTime(0, t);
      gain.gain.linearRampToValueAtTime(0.15, t + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.4);
      osc.connect(gain);
      gain.connect(master);
      osc.start(t);
      osc.stop(t + 0.4);
    });
  }

  // ── Error Sound ──
  function playError() {
    if (!enabled) return;
    const ctx = getCtx();
    const master = getMaster();
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(150, now);
    osc.frequency.exponentialRampToValueAtTime(100, now + 0.3);
    gain.gain.setValueAtTime(0.1, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
    osc.connect(gain);
    gain.connect(master);
    osc.start(now);
    osc.stop(now + 0.3);
  }

  // ── Notification Ping ──
  function playNotification() {
    if (!enabled) return;
    const ctx = getCtx();
    const master = getMaster();
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(1200, now);
    osc.frequency.exponentialRampToValueAtTime(900, now + 0.15);
    gain.gain.setValueAtTime(0.1, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
    osc.connect(gain);
    gain.connect(master);
    osc.start(now);
    osc.stop(now + 0.2);

    // Second ping
    const osc2 = ctx.createOscillator();
    const gain2 = ctx.createGain();
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(1400, now + 0.15);
    gain2.gain.setValueAtTime(0.08, now + 0.15);
    gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
    osc2.connect(gain2);
    gain2.connect(master);
    osc2.start(now + 0.15);
    osc2.stop(now + 0.35);
  }

  // ── Toggle Sound ──
  function playToggle() {
    if (!enabled) return;
    const ctx = getCtx();
    const master = getMaster();
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(500, now);
    osc.frequency.exponentialRampToValueAtTime(700, now + 0.05);
    gain.gain.setValueAtTime(0.06, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
    osc.connect(gain);
    gain.connect(master);
    osc.start(now);
    osc.stop(now + 0.06);
  }

  // ── Set Enabled ──
  function setEnabled(val) {
    enabled = val;
  }

  function isEnabled() {
    return enabled;
  }

  // ── Init: unlock audio context on first user interaction ──
  function init() {
    const unlock = () => {
      getCtx();
      loadTaDumBuffer(); // Iniciar pre-carga del MP3 de Netflix Intro al primer clic
      document.removeEventListener('click', unlock);
      document.removeEventListener('keydown', unlock);
      document.removeEventListener('touchstart', unlock);
    };
    document.addEventListener('click', unlock);
    document.addEventListener('keydown', unlock);
    document.addEventListener('touchstart', unlock);
  }

  return {
    init,
    playTaDum,
    playHover,
    playClick,
    playWhoosh,
    playAchievement,
    playError,
    playNotification,
    playToggle,
    setEnabled,
    isEnabled
  };
})();

export default SoundEngine;
