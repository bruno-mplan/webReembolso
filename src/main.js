import Vue from 'vue'
import App from './App.vue'
import store from './store'
import router from './router'
import { BootstrapVue, IconsPlugin } from 'bootstrap-vue'
import VueTheMask from 'vue-the-mask'
import Toast from 'vue-toastification'
import 'vue-toastification/dist/index.css'
import { setRouter } from './configAxios'

import 'bootstrap/dist/css/bootstrap.css'
import 'bootstrap-vue/dist/bootstrap-vue.css'
import './css/index.css'

Vue.use(BootstrapVue)
Vue.use(IconsPlugin)
Vue.use(VueTheMask)
Vue.use(Toast, {
  position: 'top-right',
  timeout: 5000,
  closeOnClick: true,
  pauseOnFocusLoss: true,
  pauseOnHover: true,
  draggable: true,
  draggablePercent: 0.6,
  showCloseButtonOnHover: false,
  hideProgressBar: false,
  closeButton: 'button',
  icon: true,
  rtl: false
})

new Vue({
  store,
  router,
  render: h => h(App),
  created() {
    setRouter(this.$router)
    this.$store.commit('session/restore')
    this.$store.dispatch('auth/restoreSession')
    this.$store.dispatch('beneficiarios/restoreBeneficiarioData')
  }
}).$mount('#app')
