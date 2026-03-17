<template>
  <b-modal
    ref="modal"
    hide-header
    hide-footer
    centered
    no-close-on-backdrop
    no-close-on-esc
    dialog-class="reembolso-sucesso-dialog"
    content-class="reembolso-sucesso-content"
    body-class="p-0"
    @hidden="$emit('closed')"
  >
    <div class="reembolso-sucesso">
      <div class="reembolso-sucesso-icon">
        <i class="bi bi-check-lg"></i>
      </div>
      <h3 class="reembolso-sucesso-title">Solicitação Enviada!</h3>
      <p class="reembolso-sucesso-msg">
        Sua solicitação de reembolso foi registrada com sucesso.
      </p>

      <div class="reembolso-sucesso-dados">
        <div class="reembolso-sucesso-row">
          <span class="reembolso-sucesso-label">Número do Protocolo</span>
          <div class="reembolso-sucesso-protocolo">
            <span class="reembolso-sucesso-numero">{{ protocolo }}</span>
            <button
              type="button"
              class="reembolso-sucesso-copy"
              title="Copiar protocolo"
              @click="copiar"
            >
              <i class="bi bi-clipboard"></i>
            </button>
          </div>
        </div>
        <div class="reembolso-sucesso-row">
          <span class="reembolso-sucesso-label">Data da Solicitação</span>
          <span class="reembolso-sucesso-data">{{ dataSolicitacao }}</span>
        </div>
      </div>

      <b-button class="reembolso-sucesso-fechar" variant="primary" block @click="hide">
        Fechar
      </b-button>
    </div>
  </b-modal>
</template>

<script>
export default {
  name: 'ReembolsoSucessoModal',
  props: {
    protocolo: { type: String, default: '' },
    dataSolicitacao: { type: String, default: '' }
  },
  methods: {
    show() {
      this.$refs.modal && this.$refs.modal.show()
    },
    hide() {
      this.$refs.modal && this.$refs.modal.hide()
    },
    copiar() {
      if (!this.protocolo) return
      const text = this.protocolo
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => {
          this.$toast && this.$toast.success('Protocolo copiado.', { timeout: 2000 })
        }).catch(() => this.fallbackCopiar(text))
      } else {
        this.fallbackCopiar(text)
      }
    },
    fallbackCopiar(text) {
      const el = document.createElement('textarea')
      el.value = text
      el.setAttribute('readonly', '')
      el.style.position = 'absolute'
      el.style.left = '-9999px'
      document.body.appendChild(el)
      el.select()
      try {
        document.execCommand('copy')
        this.$toast && this.$toast.success('Protocolo copiado.', { timeout: 2000 })
      } catch (e) {}
      document.body.removeChild(el)
    }
  }
}
</script>

<style>
/* Bootstrap overrides no projeto colocam margin fixo no .modal-dialog,
   então garantimos centralização horizontal no nosso modal. */
.modal-dialog.reembolso-sucesso-dialog {
  max-width: 520px;
  width: calc(100% - 1rem);
  margin-left: auto !important;
  margin-right: auto !important;
}

.reembolso-sucesso-content {
  border-radius: 20px !important;
  overflow: hidden;
  border: none;
  box-shadow: 0 24px 56px rgba(15, 23, 42, 0.18);
}

.reembolso-sucesso {
  padding: 28px 26px 24px;
  text-align: center;
}

.reembolso-sucesso-icon {
  width: 56px;
  height: 56px;
  margin: 0 auto 16px;
  border-radius: 50%;
  background: #22c55e;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.75rem;
}

.reembolso-sucesso-title {
  font-size: 1.25rem;
  font-weight: 700;
  color: #0f172a;
  margin-bottom: 8px;
}

.reembolso-sucesso-msg {
  font-size: 0.9375rem;
  color: #64748b;
  margin-bottom: 20px;
  line-height: 1.45;
}

.reembolso-sucesso-dados {
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 16px;
  padding: 16px 18px;
  margin-bottom: 22px;
  text-align: left;
}

.reembolso-sucesso-row {
  margin-bottom: 12px;
}

.reembolso-sucesso-row:last-child {
  margin-bottom: 0;
}

.reembolso-sucesso-label {
  display: block;
  font-size: 0.75rem;
  color: #64748b;
  margin-bottom: 4px;
}

.reembolso-sucesso-protocolo {
  display: flex;
  align-items: center;
  gap: 8px;
}

.reembolso-sucesso-numero {
  font-size: 1.0625rem;
  font-weight: 700;
  color: #0f172a;
}

.reembolso-sucesso-copy {
  width: 36px;
  height: 36px;
  border: none;
  border-radius: 10px;
  background: transparent;
  color: #64748b;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: color 0.2s ease, background 0.2s ease;
}

.reembolso-sucesso-copy:hover {
  color: #0f172a;
  background: #f1f5f9;
}

.reembolso-sucesso-data {
  font-size: 0.9375rem;
  font-weight: 500;
  color: #0f172a;
}

.reembolso-sucesso-fechar {
  padding: 12px 24px;
  font-weight: 600;
  font-size: 1rem;
  border-radius: 12px;
  background: var(--primary-color);
  border: none;
}

.reembolso-sucesso-fechar:hover {
  background: var(--primary-color-hover);
}
</style>

