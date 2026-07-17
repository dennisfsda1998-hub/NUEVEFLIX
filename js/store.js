// ============================================
// MRFlix Global Store
// Application state management
// ============================================

const Store = (() => {
  const state = {
    currentUser: null,
    isAuthenticated: false,
    appSettings: {
      supabaseUrl: '',
      supabaseAnonKey: '',
      googleApiKey: '',
      googleClientId: '',
      supabaseConnected: false,
      googleConnected: false
    },
    soundEnabled: true,
    searchQuery: ''
  };

  const listeners = [];

  function getState() {
    return state;
  }

  function setState(key, value) {
    state[key] = value;
    notifyListeners();
    persist();
  }

  function subscribe(listener) {
    listeners.push(listener);
    return () => {
      const idx = listeners.indexOf(listener);
      if (idx > -1) listeners.splice(idx, 1);
    };
  }

  function notifyListeners() {
    listeners.forEach(fn => fn(state));
  }

  function persist() {
    try {
      const toSave = {
        currentUser: state.currentUser,
        isAuthenticated: state.isAuthenticated,
        appSettings: state.appSettings,
        soundEnabled: state.soundEnabled
      };
      localStorage.setItem('mrflix_state', JSON.stringify(toSave));
    } catch (e) {
      // Ignore storage errors
    }
  }

  function restore() {
    try {
      const saved = localStorage.getItem('mrflix_state');
      if (saved) {
        const parsed = JSON.parse(saved);
        Object.assign(state, parsed);
      }
    } catch (e) {
      // Ignore
    }
  }

  function clear() {
    state.currentUser = null;
    state.isAuthenticated = false;
    persist();
  }

  // Initialize
  restore();

  return {
    getState,
    setState,
    subscribe,
    clear,
    restore
  };
})();

export default Store;
