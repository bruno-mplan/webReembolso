// eslint-disable-next-line import/no-cycle
import axios from '../configAxios'
import axiosOriginal from 'axios'

export default {
  namespaced: true,
  state: {
    usuarioAutenticado: null,
    token: null,
    codtit: null,
    nome: '',
    client: '',
    logo: '',
    ipCliente: '',
  },
  getters: {
    usuarioAutenticadoGetter: state => state.usuarioAutenticado,
    tokenGetter: state => state.token,
    codtitGetter: state => state.codtit,
    nomeGetter: state => state.nome,
    clientGetter: state => state.client,
    ipClienteGetter: state => state.ipCliente,
    isAuthenticated: state => !!state.token,
  },
  actions: {
    restoreSession({ commit }) {
      try {
        const token = sessionStorage.getItem('auth_token');
        const codtit = sessionStorage.getItem('auth_codtit');
        const nome = sessionStorage.getItem('auth_nome');
        const client = sessionStorage.getItem('auth_client');
        const usuarioAutenticado = sessionStorage.getItem('auth_usuarioAutenticado');
        if (token && codtit) {
          commit('set_token', token);
          commit('set_codtit', codtit);
          commit('set_nome', nome || 'Titular');
          commit('set_client', client || '');
          if (usuarioAutenticado) {
            commit('set_usuarioAutenticado', JSON.parse(usuarioAutenticado));
          }
        }
      } catch (e) {
        // Se der erro, limpa tudo
        commit('set_usuarioAutenticado', null);
        commit('set_token', null);
        commit('set_codtit', null);
        commit('set_nome', '');
        commit('set_client', '');
      }
    },
    async login({ commit }, authData) {
      commit('set_usuarioAutenticado', null)
      commit('set_token', null)
      commit('set_codtit', null)
      commit('set_nome', '')
      commit('set_client', '')

      try {
        const response = await axios.post('/auth/login', {
          cpf: authData.cpf,
          password: authData.password
        })

        // Se o status for 401, tratar como erro
        if (response.status === 401) {
          throw new Error(response.data.Mensagem || 'Usuário ou senha inválidos')
        }

        // Verificar se a resposta tem erro mesmo com status 200
        if (response.data.Mensagem && response.data.Mensagem.includes('inválidos')) {
          throw new Error(response.data.Mensagem)
        }

        // Extrair dados da estrutura correta da resposta
        const { token, users } = response.data
        
        // Verificar se users existe e tem pelo menos um elemento
        if (!users || !Array.isArray(users) || users.length === 0) {
          throw new Error('Dados do usuário não encontrados')
        }

        const user = users[0]
        const { codtit, nomeusu } = user

        // Validar se os dados necessários foram retornados
        if (!token) {
          throw new Error('Token não encontrado na resposta')
        }

        if (!codtit) {
          throw new Error('Código do titular não encontrado')
        }

        commit('set_usuarioAutenticado', response.data)
        commit('set_token', token)
        commit('set_codtit', codtit)
        commit('set_nome', nomeusu || 'Titular')
        commit('set_client', authData.client )
        
        // Salvar no sessionStorage
        sessionStorage.setItem('auth_token', token);
        sessionStorage.setItem('auth_codtit', codtit);
        sessionStorage.setItem('auth_nome', nomeusu || 'Titular');
        sessionStorage.setItem('auth_client', authData.client || '');
        sessionStorage.setItem('auth_usuarioAutenticado', JSON.stringify(response.data));
        
        // Marcar sessão como válida
        commit('session/login', null, { root: true })

        return response.data
      } catch (error) {
        // Se for erro de resposta da API (status 401, 400, etc)
        if (error.response) {
          const { status, data } = error.response
          
          // Se for erro de autenticação (401), retornar mensagem específica
          if (status === 401) {
            throw new Error(data.Mensagem || 'Usuário ou senha inválidos')
          }
          
          // Se for erro de validação (400), retornar mensagem específica
          if (status === 400) {
            throw new Error(data.Mensagem || 'Dados inválidos')
          }
          
          // Para outros erros de resposta, retornar a mensagem da API
          throw new Error(data.Mensagem || `Erro ${status}`)
        }
        
        // Se for erro de rede (sem resposta)
        if (error.request) {
          throw new Error('Erro de conexão. Verifique sua internet.')
        }
        
        // Para outros erros, retornar a mensagem do erro
        throw new Error(error.message || 'Erro no login')
      }
    },

    logout({ commit }) {
      commit('set_usuarioAutenticado', null)
      commit('set_token', null)
      commit('set_codtit', null)
      commit('set_nome', '')
      commit('set_logo', '')
      commit('set_client', '')
      
      // Limpar sessionStorage
      sessionStorage.removeItem('auth_token');
      sessionStorage.removeItem('auth_codtit');
      sessionStorage.removeItem('auth_nome');
      sessionStorage.removeItem('auth_client');
      sessionStorage.removeItem('auth_usuarioAutenticado');
      
      // Marcar sessão como inválida
      commit('session/logout', null, { root: true })
    },

    async logo({ commit }, client) {
      if (client) {
        try {
          const response = await axios.get(`/usuario/logoOperator/${client}`)
          commit('set_logo', response.data[0].logo)
            } catch (error) {
      // Erro ao buscar logo
    }
      }
    },

    async client({ commit }, client) {
      commit('set_client', client)
    },

    async ipCliente({ commit }) {
      try {
        const response = await axiosOriginal.get('https://api.ipify.org?format=json')
        commit('set_ipCliente', response.data.ip)
          } catch (error) {
      // Erro ao buscar IP
    }
    },
  },

  mutations: {
    set_usuarioAutenticado(state, payload) {
      state.usuarioAutenticado = payload
    },

    set_token(state, payload) {
      state.token = payload
    },

    set_codtit(state, payload) {
      state.codtit = payload
    },

    set_nome(state, payload) {
      state.nome = payload
    },

    set_client(state, payload) {
      state.client = payload
    },

    set_logo(state, payload) {
      state.logo = payload
    },

    set_ipCliente(state, payload) {
      state.ipCliente = payload
    },
  },
} 