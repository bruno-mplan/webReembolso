export default {
  namespaced: true,
  state: {
    loggedIn: false,
    lastLogin: null, // timestamp em ms
  },
  mutations: {
    login(state) {
      state.loggedIn = true;
      state.lastLogin = Date.now();
      localStorage.setItem('session_lastLogin', state.lastLogin);
      localStorage.setItem('session_loggedIn', 'true');
    },
    logout(state) {
      state.loggedIn = false;
      state.lastLogin = null;
      localStorage.removeItem('session_lastLogin');
      localStorage.removeItem('session_loggedIn');
    },
    restore(state) {
      const lastLogin = localStorage.getItem('session_lastLogin');
      const loggedIn = localStorage.getItem('session_loggedIn') === 'true';
      state.lastLogin = lastLogin ? parseInt(lastLogin) : null;
      state.loggedIn = loggedIn && !!lastLogin;
    }
  },
  getters: {
    isSessionValid: state => {
      if (!state.loggedIn || !state.lastLogin) return false;
      const now = Date.now();
      // 24h = 86400000 ms
      return (now - state.lastLogin) < 86400000;
    }
  }
} 