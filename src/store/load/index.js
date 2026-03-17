export default {
    namespaced: true,
    state: {
        isloading: false,
    },

    getters: {

    },

    actions: {
        async start({ commit }) {
            commit('start')
        },
        async stop({ commit }) {
            commit('stop')
        },
    },

    mutations: {
        start(state) { state.isloading = true },
        stop(state) { state.isloading = false },
    },
}
