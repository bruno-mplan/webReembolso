import configAxios from '../configAxios'

const state = {
  beneficiario: null,
  cpf: '',
  locais: [],
  lastRequest: null,
  isAuthenticated: false,
  plano: null,
  cidade: null,
  estado: null
}

const mutations = {
  SET_BENEFICIARIO(state, beneficiario) {
    state.beneficiario = beneficiario
  },
  SET_CPF(state, cpf) {
    state.cpf = cpf
  },
  SET_LOCAIS(state, locais) {
    state.locais = locais
  },
  SET_LAST_REQUEST(state, timestamp) {
    state.lastRequest = timestamp
  },
  SET_AUTHENTICATED(state, status) {
    state.isAuthenticated = status
  },
  SET_PLANO(state, plano) {
    state.plano = plano
  },
  SET_CIDADE(state, cidade) {
    state.cidade = cidade
  },
  SET_ESTADO(state, estado) {
    state.estado = estado
  },
  CLEAR_BENEFICIARIO_DATA(state) {
    state.beneficiario = null
    state.cpf = ''
    state.locais = []
    state.lastRequest = null
    state.isAuthenticated = false
    state.plano = null
    state.cidade = null
    state.estado = null
    
    // Limpar localStorage
    localStorage.removeItem('beneficiario_cpf')
    localStorage.removeItem('beneficiario_lastRequest')
    localStorage.removeItem('beneficiario_plano')
    localStorage.removeItem('beneficiario_cidade')
          localStorage.removeItem('beneficiario_estado')
  }
}

const actions = {
  restoreBeneficiarioData({ commit }) {
    try {
      const cpf = localStorage.getItem('beneficiario_cpf')
      const lastRequest = localStorage.getItem('beneficiario_lastRequest')
      const plano = localStorage.getItem('beneficiario_plano')
      const cidade = localStorage.getItem('beneficiario_cidade')
      const estado = localStorage.getItem('beneficiario_estado')
      
      if (cpf && lastRequest) {
        commit('SET_CPF', cpf)
        commit('SET_LAST_REQUEST', lastRequest)
        if (plano) commit('SET_PLANO', plano)
        if (cidade) commit('SET_CIDADE', cidade)
        if (estado) commit('SET_ESTADO', estado)
        commit('SET_AUTHENTICATED', true)
      }
    } catch (error) {
      // Erro ao restaurar dados do beneficiário
    }
  },

  async buscarBeneficiarioPorCpf({ commit }, cpf) {
          try {
        const cpfNumeros = cpf.replace(/\D/g, '');
        
        const response = await configAxios.get(`/beneficiaries/getBeneficiarisToCpf/${cpfNumeros}`);
      
      let beneficiarios = [];
      
      if (Array.isArray(response.data) && response.data.length > 0) {
        beneficiarios = response.data;
      } else if (response.data && response.data.success && response.data.data) {
        beneficiarios = Array.isArray(response.data.data) ? response.data.data : [response.data.data];
      }
      
              if (beneficiarios.length === 0) {
          return { success: false, message: 'Nenhum beneficiário encontrado para este CPF' };
        }
      
      // Se houver múltiplos beneficiários, retornar todos para seleção
      if (beneficiarios.length > 1) {
        return { success: true, data: beneficiarios, multiple: true };
      }
      
      // Se houver apenas um, processar normalmente
      const beneficiario = beneficiarios[0];
      const timestamp = new Date().toISOString();
      
      // Extrair dados do beneficiário
      const plano = beneficiario.codplano || beneficiario.descplano || null;
      const cidade = beneficiario.cidres || null;
      const estado = beneficiario.ufres || null;
      
      // Salvar no state
      commit('SET_BENEFICIARIO', beneficiario);
      commit('SET_CPF', cpfNumeros);
      commit('SET_LAST_REQUEST', timestamp);
      commit('SET_AUTHENTICATED', true);
      commit('SET_PLANO', plano);
      commit('SET_CIDADE', cidade);
      commit('SET_ESTADO', estado);
      
      // Salvar no localStorage
      localStorage.setItem('beneficiario_cpf', cpfNumeros);
      localStorage.setItem('beneficiario_lastRequest', timestamp);
      if (plano) localStorage.setItem('beneficiario_plano', plano);
              if (cidade) localStorage.setItem('beneficiario_cidade', cidade);
        if (estado) localStorage.setItem('beneficiario_estado', estado);
        
        return { success: true, data: beneficiario, multiple: false };
    } catch (error) {
      return { success: false, message: 'Erro ao buscar beneficiário' };
    }
  },
  
  setBeneficiarioDemo({ commit }) {
    const timestamp = new Date().toISOString()
    const demo = {
      numcarteirinha: '0012345678',
      nome: 'Maria Silva dos Santos',
      nomedobeneficiario: 'Maria Silva dos Santos',
      descplano: 'Plano Ouro - Enfermaria',
      codplano: 'Plano Ouro - Enfermaria',
      modalidade: 'Empresarial',
      titular: 'S',
      titulardependente: 'T',
      datanascimento: '1985-03-15',
      dtnasc: '1985-03-15',
      nomeempresa: 'Tech Solutions Ltda.',
      empresa: 'Tech Solutions Ltda.',
      dataadesao: '2020-06-01',
      dtadesao: '2020-06-01',
      nometitular: 'Maria Silva dos Santos',
      nomedotitular: 'Maria Silva dos Santos'
    }
    commit('SET_BENEFICIARIO', demo)
    commit('SET_CPF', '13123123123')
    commit('SET_LAST_REQUEST', timestamp)
    commit('SET_AUTHENTICATED', true)
    commit('SET_PLANO', demo.descplano)
    commit('SET_CIDADE', null)
    commit('SET_ESTADO', null)
    localStorage.setItem('beneficiario_cpf', '13123123123')
    localStorage.setItem('beneficiario_lastRequest', timestamp)
    localStorage.setItem('beneficiario_plano', demo.descplano)
  },

  async selecionarBeneficiario({ commit }, { beneficiario, cpf }) {
    const timestamp = new Date().toISOString();
    
    // Extrair dados do beneficiário
    const plano = beneficiario.codplano || beneficiario.descplano || null;
    const cidade = beneficiario.cidres || null;
    const estado = beneficiario.ufres || null;
    
    // Salvar no state
    commit('SET_BENEFICIARIO', beneficiario);
    commit('SET_CPF', cpf);
    commit('SET_LAST_REQUEST', timestamp);
    commit('SET_AUTHENTICATED', true);
    commit('SET_PLANO', plano);
    commit('SET_CIDADE', cidade);
    commit('SET_ESTADO', estado);
    
    // Salvar no localStorage
    localStorage.setItem('beneficiario_cpf', cpf);
    localStorage.setItem('beneficiario_lastRequest', timestamp);
    if (plano) localStorage.setItem('beneficiario_plano', plano);
    if (cidade) localStorage.setItem('beneficiario_cidade', cidade);
    if (estado) localStorage.setItem('beneficiario_estado', estado);
    
    return { success: true, data: beneficiario };
  },

  async buscarBeneficiarios({ commit, state }) {
          try {
        if (!state.cpf) {
          return { success: false, message: 'CPF não encontrado' }
        }

        const cpfNumeros = state.cpf.replace(/\D/g, '')
        
        const response = await configAxios.get(`/beneficiaries/getBeneficiarisToCpf/${cpfNumeros}`)
      
      let locais = [];
      
      if (Array.isArray(response.data)) {
        locais = response.data;
      } else if (response.data && response.data.success) {
        locais = response.data.data || [];
      }
      
              commit('SET_LOCAIS', locais);
        
        return { success: true, data: locais }
    } catch (error) {
      return { success: false, message: 'Erro ao buscar planos' }
    }
  },

      logout({ commit }) {
      commit('CLEAR_BENEFICIARIO_DATA')
    },
    
      verificarSessao({ commit, state }) {
      if (!state.lastRequest || !state.cpf) {
        return false
      }

      const now = new Date()
      const lastRequest = new Date(state.lastRequest)
      const diffHours = (now - lastRequest) / (1000 * 60 * 60)

      // Se passou mais de 24 horas, limpar dados
      if (diffHours >= 24) {
        commit('CLEAR_BENEFICIARIO_DATA')
        return false
      }

      return true
    }
}

const getters = {
  beneficiario: state => state.beneficiario,
  cpf: state => state.cpf,
  locais: state => state.locais,
  isAuthenticated: state => state.isAuthenticated,
  plano: state => state.plano,
  cidade: state => state.cidade,
  estado: state => state.estado,
  lastRequest: state => state.lastRequest,
  hasValidSession: state => {
    if (!state.lastRequest || !state.cpf) {
      return false
    }

    const now = new Date()
    const lastRequest = new Date(state.lastRequest)
    const diffHours = (now - lastRequest) / (1000 * 60 * 60)

    return diffHours < 24
  }
}

export default {
  namespaced: true,
  state,
  mutations,
  actions,
  getters
} 