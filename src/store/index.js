import Vue from 'vue'
import Vuex from 'vuex'
import load from './load'
import theme from './theme'
import session from './session'
import auth from './auth'
import beneficiarios from './beneficiarios'
import createPersistedState from 'vuex-persistedstate'

Vue.use(Vuex)

export default new Vuex.Store({
  modules: {
    load,
    theme,
    session,
    auth,
    beneficiarios
  },
  plugins: [createPersistedState()],
})
