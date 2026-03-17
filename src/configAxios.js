import axios from 'axios'
import store from './store'

const baseURL = process.env.NODE_ENV === 'production' ? 'https://mplan-sys.com.br:3070' : 'http://localhost:3070'

const configAxios = axios.create({
  baseURL,
})

let currentClient = null
export function setCurrentClient(client) {
  currentClient = client
}

let routerInstance = null
export function setRouter(router) {
  routerInstance = router
}

const errorHandler = error => {
  store.dispatch('load/stop')

  if (error.response && error.response.status === 401) {
    store.dispatch('auth/logout')
    if (routerInstance) {
      routerInstance.replace('/')
    }
    throw error
  }

  let errorMessage = 'Erro na requisição'
  if (error.response) {
    const status = error.response.status
    const data = error.response.data
    switch (status) {
      case 400:
        errorMessage = data.Mensagem || 'Dados inválidos'
        break
      case 403:
        errorMessage = 'Acesso negado'
        break
      case 404:
        errorMessage = 'Recurso não encontrado'
        break
      case 500:
        errorMessage = 'Erro interno do servidor'
        break
      default:
        errorMessage = data.Mensagem || `Erro ${status}`
    }
  } else if (error.request) {
    errorMessage = 'Erro de conexão. Verifique sua internet.'
  } else {
    errorMessage = error.message || 'Erro desconhecido'
  }

  if (window.Vue && window.Vue.prototype.$toast) {
    window.Vue.prototype.$toast.error(errorMessage, {
      timeout: 5000,
      position: 'top-right'
    })
  }
  throw error
}

configAxios.interceptors.request.use(
  request => {
    const token = store.state.auth && store.state.auth.token
    if (token) {
      request.headers['x-access-token'] = token
    } else if (currentClient) {
      request.headers['x-access-company'] = currentClient
    }
    store.dispatch('load/start')
    return request
  },
  err => errorHandler(err),
)

configAxios.interceptors.response.use(
  response => {
    store.dispatch('load/stop')
    return response
  },
  error => errorHandler(error),
)

export default configAxios
