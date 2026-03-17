export default {
  namespaced: true,
  state: {
    logo: null,
    background: null,
  },

  actions: {
    setLogo({ commit }, logo) {
      commit('setLogo', logo)
    },
    setBackground({ commit }, background) {
      commit('setBackground', background)
    },
  },

  mutations: {
    setLogo(state, logo) {
      state.logo = logo
    },
    setBackground(state, background) {
      state.background = background
    },
  },
} 