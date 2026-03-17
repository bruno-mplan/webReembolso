<template>
  <div class="reembolso-shell">
    <div class="reembolso-card" role="region" aria-label="Solicitação de Reembolso">
      <div v-if="logoUrl" class="reembolso-logo-wrap">
        <img :src="logoUrl" alt="Logo" class="reembolso-logo" />
      </div>
      <h1 class="reembolso-title">Solicitação de Reembolso</h1>
      <p class="reembolso-subtitle">Insira o CPF do beneficiário para iniciar.</p>

      <b-form-group label="CPF do Beneficiário" label-for="cpfBeneficiario" class="reembolso-form">
        <b-form-input
          id="cpfBeneficiario"
          v-model="cpf"
          v-mask="'###.###.###-##'"
          inputmode="numeric"
          autocomplete="off"
          placeholder="000.000.000-00"
        />
      </b-form-group>

      <b-button class="reembolso-btn" variant="primary" block @click="onConsultar">
        Consultar
      </b-button>
    </div>
  </div>
</template>

<script>
export default {
  name: 'SolicitacaoReembolsoPage',
  props: {
    client: { type: String, default: '' }
  },
  data() {
    return {
      cpf: ''
    }
  },
  computed: {
    logoUrl() {
      return this.$store.state.theme && this.$store.state.theme.logo
        ? this.$store.state.theme.logo
        : ''
    }
  },
  methods: {
    async onConsultar() {
      const cpfNumeros = this.cpf.replace(/\D/g, '')
      if (cpfNumeros.length !== 11) {
        this.$toast.warning('Informe um CPF válido com 11 dígitos.', { timeout: 4000 })
        return
      }
      try {
        const result = await this.$store.dispatch('beneficiarios/buscarBeneficiarioPorCpf', cpfNumeros)
        if (result.success && result.multiple && result.data) {
          this.$store.dispatch('beneficiarios/selecionarBeneficiario', {
            beneficiario: result.data[0],
            cpf: cpfNumeros
          })
        }
        if (result.success) {
          this.$router.push(this.client ? `/${this.client}/form` : '/form')
        } else {
          this.$toast.warning(result.message || 'Nenhum beneficiário encontrado. Abrindo com dados de exemplo.')
          this.abrirComExemplo()
        }
      } catch (e) {
        this.$toast.info('API indisponível. Abrindo formulário com dados de exemplo.')
        this.abrirComExemplo()
      }
    },
    abrirComExemplo() {
      this.$store.dispatch('beneficiarios/setBeneficiarioDemo')
      this.$router.push(this.client ? `/${this.client}/form` : '/form')
    }
  }
}
</script>

<style src="../css/pages/SolicitacaoReembolsoPage.css"></style>

