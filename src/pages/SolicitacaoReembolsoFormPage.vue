<template>
  <div class="reembolso-form-shell">
    <div v-if="logoUrl" class="reembolso-form-logo-wrap">
      <img :src="logoUrl" alt="Logo" class="reembolso-form-logo" />
    </div>
    <h1 class="reembolso-form-page-title">Solicitação de Reembolso</h1>

    <div class="reembolso-stepper">
      <div class="stepper-track" aria-hidden="true" />
      <div
        v-for="(step, index) in steps"
        :key="step.id"
        class="stepper-item"
        :class="{ active: stepIndex === index, done: stepIndex > index }"
      >
        <div class="stepper-circle">
          <i v-if="stepIndex > index" class="bi bi-check stepper-check"></i>
          <span v-else class="stepper-num">{{ index + 1 }}</span>
        </div>
        <span class="stepper-label">{{ step.label }}</span>
      </div>
    </div>

    <div class="reembolso-form-card">
      <!-- Step 1: Identificação -->
      <template v-if="stepIndex === 0">
        <h2 class="reembolso-form-card-title">Identificação do Beneficiário</h2>
        <p class="reembolso-form-card-subtitle">
          Confirme seus dados e preencha as informações de contato.
        </p>

      <div class="reembolso-info-grid">
        <div class="reembolso-info-item">
          <span class="reembolso-info-label">Carteirinha</span>
          <span class="reembolso-info-value">{{ dadosBeneficiario.carteirinha }}</span>
        </div>
        <div class="reembolso-info-item">
          <span class="reembolso-info-label">Nome</span>
          <span class="reembolso-info-value">{{ dadosBeneficiario.nome }}</span>
        </div>
        <div class="reembolso-info-item">
          <span class="reembolso-info-label">CPF</span>
          <span class="reembolso-info-value">{{ dadosBeneficiario.cpf }}</span>
        </div>
        <div class="reembolso-info-item">
          <span class="reembolso-info-label">Data de Nascimento</span>
          <span class="reembolso-info-value">{{ dadosBeneficiario.dataNascimento }}</span>
        </div>
        <div class="reembolso-info-item">
          <span class="reembolso-info-label">Plano</span>
          <span class="reembolso-info-value">{{ dadosBeneficiario.plano }}</span>
        </div>
        <div class="reembolso-info-item">
          <span class="reembolso-info-label">Modalidade</span>
          <span class="reembolso-info-value">{{ dadosBeneficiario.modalidade }}</span>
        </div>
        <div class="reembolso-info-item">
          <span class="reembolso-info-label">Titular ou Dependente</span>
          <span class="reembolso-info-value">{{ dadosBeneficiario.titularOuDependente }}</span>
        </div>
        <div class="reembolso-info-item">
          <span class="reembolso-info-label">Empresa</span>
          <span class="reembolso-info-value">{{ dadosBeneficiario.empresa }}</span>
        </div>
        <div class="reembolso-info-item">
          <span class="reembolso-info-label">Adesão</span>
          <span class="reembolso-info-value">{{ dadosBeneficiario.adesao }}</span>
        </div>
        <div class="reembolso-info-item">
          <span class="reembolso-info-label">Nome do titular</span>
          <span class="reembolso-info-value">{{ dadosBeneficiario.nomeTitular }}</span>
        </div>
      </div>

      <div class="reembolso-form-contact">
        <b-form-group label="E-mail" label-for="email" class="reembolso-form-group">
          <b-form-input
            id="email"
            v-model="form.email"
            type="email"
            placeholder="seu@email.com"
          />
        </b-form-group>
        <b-form-group label="Telefone" label-for="telefone" class="reembolso-form-group">
          <b-form-input
            id="telefone"
            v-model="form.telefone"
            v-mask="'(##) ####-####'"
            type="tel"
            placeholder="(00) 0000-0000"
          />
        </b-form-group>
        <b-form-group label="Celular" label-for="celular" class="reembolso-form-group">
          <b-form-input
            id="celular"
            v-model="form.celular"
            v-mask="'(##) #####-####'"
            type="tel"
            placeholder="(00) 00000-0000"
          />
        </b-form-group>
      </div>

      <div class="reembolso-form-actions">
        <b-button class="btn-voltar" variant="light" @click="voltar">
          <i class="bi bi-chevron-left"></i> Voltar
        </b-button>
        <b-button class="btn-continuar" variant="primary" @click="continuar">
          Continuar <i class="bi bi-chevron-right"></i>
        </b-button>
      </div>
      </template>

      <!-- Step 2: Motivo -->
      <template v-if="stepIndex === 1">
        <h2 class="reembolso-form-card-title">Motivo do Reembolso</h2>
        <p class="reembolso-form-card-subtitle">
          Selecione o motivo da solicitação de reembolso.
        </p>

        <div class="reembolso-motivo-opcoes">
          <button
            v-for="opt in opcoesMotivo"
            :key="opt.value"
            type="button"
            class="motivo-opt"
            :class="{ selected: form.motivo === opt.value }"
            @click="form.motivo = opt.value"
          >
            {{ opt.label }}
          </button>
        </div>

        <div class="reembolso-motivo-section">
          <span class="reembolso-motivo-pergunta">Entrou em contato com a operadora antes?</span>
          <div class="reembolso-sim-nao">
            <button
              type="button"
              class="btn-sim-nao"
              :class="{ selected: form.contatoOperadora === true }"
              @click="form.contatoOperadora = true"
            >
              Sim
            </button>
            <button
              type="button"
              class="btn-sim-nao"
              :class="{ selected: form.contatoOperadora === false }"
              @click="form.contatoOperadora = false"
            >
              Não
            </button>
          </div>
          <b-form-group
            v-if="form.contatoOperadora === true"
            label="Número de Protocolo"
            label-for="numeroProtocolo"
            class="reembolso-form-group motivo-protocolo"
          >
            <b-form-input
              id="numeroProtocolo"
              v-model="form.numeroProtocolo"
              placeholder="Informe o protocolo"
            />
          </b-form-group>
        </div>

        <b-form-group label="Observações" label-for="observacoes" class="reembolso-form-group">
          <b-form-textarea
            id="observacoes"
            v-model="form.observacoes"
            rows="4"
            placeholder="Opcional"
          />
        </b-form-group>

        <div class="reembolso-form-actions">
          <b-button class="btn-voltar" variant="light" @click="voltarStep">
            <i class="bi bi-chevron-left"></i> Voltar
          </b-button>
          <b-button class="btn-continuar" variant="primary" @click="continuar">
            Continuar <i class="bi bi-chevron-right"></i>
          </b-button>
        </div>
      </template>

      <!-- Step 3: Atendimento -->
      <template v-if="stepIndex === 2">
        <h2 class="reembolso-form-card-title">Dados do Atendimento</h2>
        <p class="reembolso-form-card-subtitle">
          Informações sobre o atendimento realizado.
        </p>

        <div class="reembolso-atendimento-grid">
          <!-- Linha 1: Tipo de Atendimento / Data do Atendimento -->
          <b-form-group label="Tipo de Atendimento" label-for="tipoAtendimento" class="reembolso-form-group">
            <b-form-select
              id="tipoAtendimento"
              v-model="form.tipoAtendimento"
              :options="opcoesTipoAtendimento"
              value-field="value"
              text-field="label"
            >
              <template #first>
                <b-form-select-option :value="null" disabled>Selecione</b-form-select-option>
              </template>
            </b-form-select>
          </b-form-group>
          <b-form-group label="Data do Atendimento" label-for="dataAtendimento" class="reembolso-form-group">
            <b-form-input
              id="dataAtendimento"
              v-model="form.dataAtendimento"
              v-mask="'##/##/####'"
              placeholder="dd/mm/aaaa"
            />
          </b-form-group>

          <!-- Linha 2: Cidade / Estado (UF) -->
          <b-form-group label="Cidade" label-for="cidade" class="reembolso-form-group">
            <b-form-input
              id="cidade"
              v-model="form.cidade"
              placeholder="Cidade"
            />
          </b-form-group>
          <b-form-group label="Estado" label-for="uf" class="reembolso-form-group">
            <b-form-select
              id="uf"
              v-model="form.uf"
              :options="listaUfs"
              value-field="value"
              text-field="label"
            >
              <template #first>
                <b-form-select-option :value="null" disabled>UF</b-form-select-option>
              </template>
            </b-form-select>
          </b-form-group>

          <!-- Linha 3: Nome do Prestador / CPF/CNPJ do Prestador -->
          <b-form-group label="Nome do Prestador" label-for="nomePrestador" class="reembolso-form-group">
            <b-form-input
              id="nomePrestador"
              v-model="form.nomePrestador"
              placeholder="Nome do prestador"
            />
          </b-form-group>
          <b-form-group label="CPF/CNPJ do Prestador" label-for="cpfCnpjPrestador" class="reembolso-form-group">
            <b-form-input
              id="cpfCnpjPrestador"
              v-model="form.cpfCnpjPrestador"
              placeholder="CPF ou CNPJ"
            />
          </b-form-group>

          <!-- Linha 4: Especialidade / Conselho profissional -->
          <b-form-group label="Especialidade" label-for="especialidade" class="reembolso-form-group">
            <b-form-input
              id="especialidade"
              v-model="form.especialidade"
              placeholder="Especialidade"
            />
          </b-form-group>
          <b-form-group label="Conselho profissional" label-for="tipoConselho" class="reembolso-form-group">
            <b-form-select
              id="tipoConselho"
              v-model="form.tipoConselho"
              :options="opcoesConselho"
              value-field="value"
              text-field="label"
            />
          </b-form-group>

          <!-- Linha 5: UF do Conselho / Nº Conselho -->
          <b-form-group label="UF do Conselho" label-for="ufConselho" class="reembolso-form-group">
            <b-form-select
              id="ufConselho"
              v-model="form.ufConselho"
              :options="listaUfs"
              value-field="value"
              text-field="label"
            >
              <template #first>
                <b-form-select-option :value="null" disabled>UF</b-form-select-option>
              </template>
            </b-form-select>
          </b-form-group>
          <b-form-group label="Nº do Conselho" label-for="numeroConselho" class="reembolso-form-group">
            <b-form-input
              id="numeroConselho"
              v-model="form.numeroConselho"
              placeholder="Número do conselho"
            />
          </b-form-group>
        </div>

        <div class="reembolso-form-actions">
          <b-button class="btn-voltar" variant="light" @click="voltarStep">
            <i class="bi bi-chevron-left"></i> Voltar
          </b-button>
          <b-button class="btn-continuar" variant="primary" @click="continuar">
            Continuar <i class="bi bi-chevron-right"></i>
          </b-button>
        </div>
      </template>

      <!-- Step 4: Procedimento -->
      <template v-if="stepIndex === 3">
        <h2 class="reembolso-form-card-title">Dados do Procedimento</h2>
        <p class="reembolso-form-card-subtitle">
          Informações técnicas dos procedimentos realizados.
        </p>

        <div
          v-for="(proc, idx) in form.procedimentos"
          :key="proc.id"
          class="reembolso-procedimento-card"
        >
          <div class="reembolso-procedimento-header">
            <span class="reembolso-procedimento-titulo">Procedimento {{ idx + 1 }}</span>
            <button
              v-if="idx > 0"
              type="button"
              class="reembolso-procedimento-remover"
              title="Remover"
              @click="removerProcedimento(idx)"
            >
              <i class="bi bi-trash"></i>
            </button>
          </div>

          <!-- Descrição vem primeiro e é obrigatória -->
          <b-form-group label="Descrição*" :label-for="'desc-' + proc.id" class="reembolso-form-group">
            <b-form-input
              :id="'desc-' + proc.id"
              v-model="proc.descricao"
              :readonly="idx === 0 && form.tipoAtendimento === 'consulta'"
              placeholder="Descrição do procedimento"
              required
              aria-required="true"
            />
          </b-form-group>

          <div class="reembolso-procedimento-row">
            <b-form-group label="Código TUSS" label-for="'tuss-' + proc.id" class="reembolso-form-group reembolso-proc-tuss">
              <b-form-input
                :id="'tuss-' + proc.id"
                v-model="proc.codigoTuss"
                :readonly="idx === 0 && form.tipoAtendimento === 'consulta'"
                placeholder="Código TUSS"
              />
            </b-form-group>
            <b-form-group label="Quantidade" label-for="'qtd-' + proc.id" class="reembolso-form-group reembolso-proc-qtd">
              <b-form-input
                :id="'qtd-' + proc.id"
                v-model.number="proc.quantidade"
                type="number"
                min="1"
                placeholder="1"
              />
            </b-form-group>
            <b-form-group label="Valor (R$)" label-for="'valor-' + proc.id" class="reembolso-form-group reembolso-proc-valor">
              <b-form-input
                :id="'valor-' + proc.id"
                v-model="proc.valor"
                placeholder="R$"
              />
            </b-form-group>
          </div>
          <template v-if="idx === 0">
            <b-form-group label="CID" :label-for="'cid-' + proc.id" class="reembolso-form-group">
              <b-form-input
                :id="'cid-' + proc.id"
                v-model="proc.cid"
                placeholder="CID"
              />
            </b-form-group>
            <b-form-group label="Indicação Médica" :label-for="'indic-' + proc.id" class="reembolso-form-group">
              <b-form-textarea
                :id="'indic-' + proc.id"
                v-model="proc.indicacaoMedica"
                rows="3"
                placeholder="Indicação médica"
              />
            </b-form-group>
          </template>
        </div>

        <button type="button" class="reembolso-btn-adicionar" @click="adicionarProcedimento">
          <i class="bi bi-plus-lg"></i> Adicionar Procedimento
        </button>

        <div class="reembolso-total-procedimentos">
          Total Procedimentos: <strong class="reembolso-total-valor">{{ totalProcedimentos }}</strong>
        </div>

        <div class="reembolso-form-actions">
          <b-button class="btn-voltar" variant="light" @click="voltarStep">
            <i class="bi bi-chevron-left"></i> Voltar
          </b-button>
          <b-button class="btn-continuar" variant="primary" @click="continuar">
            Continuar <i class="bi bi-chevron-right"></i>
          </b-button>
        </div>
      </template>

      <!-- Step 5: Financeiro -->
      <template v-if="stepIndex === 4">
        <h2 class="reembolso-form-card-title">Dados Financeiros</h2>
        <p class="reembolso-form-card-subtitle">
          Informações de pagamento e dados para crédito do reembolso.
        </p>

        <div class="reembolso-financeiro-banner">
          <span class="reembolso-financeiro-banner-label">Valor Total dos Procedimentos</span>
          <span class="reembolso-financeiro-banner-valor">{{ totalProcedimentos }}</span>
        </div>

        <div class="reembolso-transporte-card">
          <div class="reembolso-transporte-header">
            <input
              id="solicitarTransporte"
              v-model="form.solicitarTransporte"
              type="checkbox"
              class="reembolso-transporte-toggle"
            >
            <label class="reembolso-transporte-titulo" for="solicitarTransporte">
              Solicitar reembolso de transporte
            </label>
          </div>

          <div v-if="form.solicitarTransporte">
            <span class="reembolso-motivo-pergunta">Houve deslocamento para outra cidade?</span>
            <div class="reembolso-sim-nao">
              <button
                type="button"
                class="btn-sim-nao"
                :class="{ selected: form.deslocamentoOutraCidade === true }"
                @click="form.deslocamentoOutraCidade = true"
              >
                Sim
              </button>
              <button
                type="button"
                class="btn-sim-nao"
                :class="{ selected: form.deslocamentoOutraCidade === false }"
                @click="form.deslocamentoOutraCidade = false"
              >
                Não
              </button>
            </div>

            <!-- Cidades só aparecem quando houve deslocamento para outra cidade -->
            <div v-if="form.deslocamentoOutraCidade === true" class="reembolso-transporte-grid">
              <b-form-group label="Cidade de Origem" label-for="cidadeOrigem" class="reembolso-form-group">
                <b-form-input
                  id="cidadeOrigem"
                  v-model="form.cidadeOrigem"
                  placeholder="Cidade de origem"
                />
              </b-form-group>
              <b-form-group label="Cidade do Atendimento" label-for="cidadeAtendimentoTransp" class="reembolso-form-group">
                <b-form-input
                  id="cidadeAtendimentoTransp"
                  v-model="form.cidadeAtendimentoTransporte"
                  placeholder="Cidade do atendimento"
                />
              </b-form-group>
            </div>

            <div class="reembolso-transporte-grid">
              <b-form-group label="Tipo de Transporte" label-for="tipoTransporte" class="reembolso-form-group reembolso-transporte-full">
                <b-form-select
                  id="tipoTransporte"
                  v-model="form.tipoTransporte"
                  :options="opcoesTipoTransporte"
                  value-field="value"
                  text-field="label"
                >
                  <template #first>
                    <b-form-select-option :value="null" disabled>Selecione</b-form-select-option>
                  </template>
                </b-form-select>
              </b-form-group>
              <b-form-group label="Valor Gasto com Transporte" label-for="valorTransporte" class="reembolso-form-group reembolso-transporte-full">
                <b-form-input
                  id="valorTransporte"
                  v-model="form.valorTransporte"
                  placeholder="R$"
                />
              </b-form-group>
            </div>
          </div>
        </div>

        <div class="reembolso-financeiro-resumo">
          <div class="reembolso-financeiro-resumo-row">
            <span class="reembolso-financeiro-resumo-label">Procedimentos</span>
            <span class="reembolso-financeiro-resumo-valor">{{ totalProcedimentos }}</span>
          </div>
          <div class="reembolso-financeiro-resumo-row">
            <span class="reembolso-financeiro-resumo-label">Transporte</span>
            <span class="reembolso-financeiro-resumo-valor">{{ totalTransporte }}</span>
          </div>
          <div class="reembolso-financeiro-resumo-row reembolso-financeiro-resumo-total">
            <span class="reembolso-financeiro-resumo-label">Total para Reembolso</span>
            <span class="reembolso-financeiro-resumo-valor">{{ totalReembolso }}</span>
          </div>
        </div>

        <h3 class="reembolso-form-card-title" style="margin-bottom: 12px;">Conta para Reembolso</h3>
        <div class="reembolso-conta-tabs">
          <button
            type="button"
            class="reembolso-conta-tab"
            :class="{ ativo: form.tipoContaReembolso === 'pix' }"
            @click="form.tipoContaReembolso = 'pix'"
          >
            PIX
          </button>
          <button
            type="button"
            class="reembolso-conta-tab"
            :class="{ ativo: form.tipoContaReembolso === 'transferencia' }"
            @click="form.tipoContaReembolso = 'transferencia'"
          >
            Transferência Bancária
          </button>
        </div>

        <div v-if="form.tipoContaReembolso === 'pix'" class="reembolso-conta-grid">
          <b-form-group label="Tipo de Chave PIX" label-for="tipoChavePix" class="reembolso-form-group">
            <b-form-select
              id="tipoChavePix"
              v-model="form.tipoChavePix"
              :options="opcoesTipoChavePix"
              value-field="value"
              text-field="label"
            />
          </b-form-group>
          <b-form-group label="Chave PIX" label-for="chavePix" class="reembolso-form-group">
            <b-form-input
              id="chavePix"
              v-model="form.chavePix"
              placeholder="Informe sua chave PIX"
            />
          </b-form-group>
        </div>

        <div v-else class="reembolso-conta-grid">
          <b-form-group label="Banco" label-for="banco" class="reembolso-form-group">
            <b-form-input
              id="banco"
              v-model="form.banco"
              placeholder="Nome do banco"
            />
          </b-form-group>
          <b-form-group label="Agência" label-for="agencia" class="reembolso-form-group">
            <b-form-input
              id="agencia"
              v-model="form.agencia"
              placeholder="Agência"
            />
          </b-form-group>
          <b-form-group label="Conta" label-for="conta" class="reembolso-form-group">
            <b-form-input
              id="conta"
              v-model="form.conta"
              placeholder="Conta"
            />
          </b-form-group>
          <b-form-group label="Tipo de Conta" label-for="tipoConta" class="reembolso-form-group">
            <b-form-select
              id="tipoConta"
              v-model="form.tipoConta"
              :options="opcoesTipoConta"
              value-field="value"
              text-field="label"
            />
          </b-form-group>
          <b-form-group label="Nome do Favorecido" label-for="nomeFavorecido" class="reembolso-form-group">
            <b-form-input
              id="nomeFavorecido"
              v-model="form.nomeFavorecido"
              placeholder="Nome completo"
            />
          </b-form-group>
          <b-form-group label="CPF/CNPJ do Favorecido" label-for="cpfCnpjFavorecido" class="reembolso-form-group">
            <b-form-input
              id="cpfCnpjFavorecido"
              v-model="form.cpfCnpjFavorecido"
              placeholder="CPF ou CNPJ"
            />
          </b-form-group>
        </div>

        <div class="reembolso-form-actions">
          <b-button class="btn-voltar" variant="light" @click="voltarStep">
            <i class="bi bi-chevron-left"></i> Voltar
          </b-button>
          <b-button class="btn-continuar" variant="primary" @click="continuar">
            Continuar <i class="bi bi-chevron-right"></i>
          </b-button>
        </div>
      </template>

      <!-- Step 6: Documentos -->
      <template v-if="stepIndex === 5">
        <h2 class="reembolso-form-card-title">Documentos / Comprovantes</h2>
        <p class="reembolso-form-card-subtitle">
          Anexe os documentos necessários para análise do seu pedido.
        </p>

        <div class="reembolso-docs-alert">
          <i class="bi bi-exclamation-triangle-fill reembolso-docs-alert-icon"></i>
          <div class="reembolso-docs-alert-body">
            <strong class="reembolso-docs-alert-title">Documentos Obrigatórios</strong>
            <p class="reembolso-docs-alert-text">
              <strong>Nota Fiscal ou Recibo e Comprovante de Pagamento</strong> são obrigatórios. Todos os demais documentos que tiver em posse podem agilizar a análise do seu pedido.
            </p>
          </div>
        </div>

        <div
          class="reembolso-upload-zone"
          @click="triggerFileInput"
          @dragover.prevent="dragOver = true"
          @dragleave.prevent="dragOver = false"
          @drop.prevent="onDrop"
          :class="{ 'reembolso-upload-zone-drag': dragOver }"
        >
          <input
            ref="fileInput"
            type="file"
            multiple
            accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
            class="reembolso-upload-input"
            @change="onFilesSelected"
          >
          <i class="bi bi-cloud-arrow-up reembolso-upload-icon"></i>
          <span class="reembolso-upload-text">Clique para enviar documentos</span>
          <small class="reembolso-upload-hint">PDF, JPG, PNG, DOC (múltiplos arquivos)</small>
        </div>

        <div v-if="form.anexos && form.anexos.length > 0" class="reembolso-upload-list">
          <div
            v-for="(file, idx) in form.anexos"
            :key="idx"
            class="reembolso-upload-item"
          >
            <i class="bi bi-file-earmark"></i>
            <span class="reembolso-upload-item-name">{{ file.name }}</span>
            <button
              type="button"
              class="reembolso-upload-item-remove"
              title="Remover"
              @click.stop="removerAnexo(idx)"
            >
              <i class="bi bi-x-lg"></i>
            </button>
          </div>
        </div>

        <div class="reembolso-form-actions">
          <b-button class="btn-voltar" variant="light" @click="voltarStep">
            <i class="bi bi-chevron-left"></i> Voltar
          </b-button>
          <b-button class="btn-continuar" variant="primary" @click="continuar">
            Continuar <i class="bi bi-chevron-right"></i>
          </b-button>
        </div>
      </template>

      <!-- Step 7: Declaração -->
      <template v-if="stepIndex === 6">
        <h2 class="reembolso-form-card-title">Declaração</h2>
        <p class="reembolso-form-card-subtitle">
          Leia e confirme as declarações abaixo para finalizar sua solicitação.
        </p>

        <div class="reembolso-declaracao-card">
          <button
            type="button"
            class="reembolso-declaracao-item"
            :class="{ selected: form.declaracao1 }"
            @click="form.declaracao1 = !form.declaracao1"
          >
            <span class="reembolso-declaracao-check" :class="{ marcado: form.declaracao1 }"></span>
            <span class="reembolso-declaracao-text">
              Declaro que o atendimento foi realizado e pago por mim.
            </span>
          </button>

          <button
            type="button"
            class="reembolso-declaracao-item"
            :class="{ selected: form.declaracao2 }"
            @click="form.declaracao2 = !form.declaracao2"
          >
            <span class="reembolso-declaracao-check" :class="{ marcado: form.declaracao2 }"></span>
            <span class="reembolso-declaracao-text">
              Declaro que as informações prestadas são verdadeiras.
            </span>
          </button>

          <button
            type="button"
            class="reembolso-declaracao-item"
            :class="{ selected: form.declaracao3 }"
            @click="form.declaracao3 = !form.declaracao3"
          >
            <span class="reembolso-declaracao-check" :class="{ marcado: form.declaracao3 }"></span>
            <span class="reembolso-declaracao-text">
              Estou ciente de que solicitar reembolso indevido pode caracterizar fraude.
            </span>
          </button>
        </div>

        <div class="reembolso-form-actions">
          <b-button class="btn-voltar" variant="light" @click="voltarStep">
            <i class="bi bi-chevron-left"></i> Voltar
          </b-button>
          <b-button
            class="btn-continuar btn-finalizar"
            variant="primary"
            :disabled="!todasDeclaracoesMarcadas"
            @click="finalizar"
          >
            Finalizar <i class="bi bi-send-fill"></i>
          </b-button>
        </div>
      </template>
    </div>

    <ReembolsoSucessoModal
      ref="sucessoModal"
      :protocolo="protocoloGerado"
      :data-solicitacao="dataSolicitacaoFormatada"
      @closed="onModalSucessoFechar"
    />
  </div>
</template>

<script>
import ReembolsoSucessoModal from '../components/ReembolsoSucessoModal.vue'

export default {
  name: 'SolicitacaoReembolsoFormPage',
  components: { ReembolsoSucessoModal },
  data() {
    return {
      stepIndex: 0,
      steps: [
        { id: 'identificacao', label: 'Identificação' },
        { id: 'motivo', label: 'Motivo' },
        { id: 'atendimento', label: 'Atendimento' },
        { id: 'procedimento', label: 'Procedimento' },
        { id: 'financeiro', label: 'Financeiro' },
        { id: 'documentos', label: 'Documentos' },
        { id: 'declaracao', label: 'Declaração' }
      ],
      form: {
        email: '',
        telefone: '',
        celular: '',
        motivo: '',
        contatoOperadora: null,
        numeroProtocolo: '',
        observacoes: '',
        tipoAtendimento: null,
        uf: null,
        cidade: '',
        nomePrestador: '',
        especialidade: '',
        tipoConselho: 'CRM',
        ufConselho: null,
        numeroConselho: '',
        dataAtendimento: '',
        cpfCnpjPrestador: '',
        procedimentos: [],
        solicitarTransporte: false,
        deslocamentoOutraCidade: null,
        cidadeOrigem: '',
        cidadeAtendimentoTransporte: '',
        tipoTransporte: null,
        valorTransporte: '',
        tipoContaReembolso: 'pix',
        tipoChavePix: 'telefone',
        chavePix: '',
        banco: '',
        agencia: '',
        conta: '',
        tipoConta: 'corrente',
        nomeFavorecido: '',
        cpfCnpjFavorecido: '',
        anexos: [],
        declaracao1: false,
        declaracao2: false,
        declaracao3: false
      },
      dragOver: false,
      protocoloGerado: '',
      dataSolicitacaoFormatada: '',
      proximoIdProcedimento: 1,
      opcoesTipoAtendimento: [
        { value: 'consulta', label: 'Consulta' },
        { value: 'exame', label: 'Exame' },
        { value: 'terapia', label: 'Terapia' },
        { value: 'cirurgia', label: 'Cirurgia' },
        { value: 'internacao', label: 'Internação' },
        { value: 'urgencia', label: 'Urgência' },
        { value: 'emergencia', label: 'Emergência' }
      ],
      listaUfs: [
        { value: 'AC', label: 'AC' }, { value: 'AL', label: 'AL' }, { value: 'AP', label: 'AP' }, { value: 'AM', label: 'AM' },
        { value: 'BA', label: 'BA' }, { value: 'CE', label: 'CE' }, { value: 'DF', label: 'DF' }, { value: 'ES', label: 'ES' },
        { value: 'GO', label: 'GO' }, { value: 'MA', label: 'MA' }, { value: 'MT', label: 'MT' }, { value: 'MS', label: 'MS' },
        { value: 'MG', label: 'MG' }, { value: 'PA', label: 'PA' }, { value: 'PB', label: 'PB' }, { value: 'PR', label: 'PR' },
        { value: 'PE', label: 'PE' }, { value: 'PI', label: 'PI' }, { value: 'RJ', label: 'RJ' }, { value: 'RN', label: 'RN' },
        { value: 'RS', label: 'RS' }, { value: 'RO', label: 'RO' }, { value: 'RR', label: 'RR' }, { value: 'SC', label: 'SC' },
        { value: 'SP', label: 'SP' }, { value: 'SE', label: 'SE' }, { value: 'TO', label: 'TO' }
      ],
      opcoesMotivo: [
        { value: 'livre_escolha', label: 'Livre escolha de prestador' },
        { value: 'falta_prestador', label: 'Falta de prestador na rede' },
        { value: 'urgencia', label: 'Urgência' },
        { value: 'emergencia', label: 'Emergência' },
        { value: 'outro', label: 'Outro' }
      ],
      opcoesTipoTransporte: [
        { value: 'onibus', label: 'Ônibus' },
        { value: 'metro', label: 'Metrô/Trem' },
        { value: 'taxi', label: 'Táxi' },
        { value: 'app', label: 'Transporte por aplicativo' },
        { value: 'unico', label: 'Único' },
        { value: 'outro', label: 'Outro' }
      ],
      opcoesConselho: [
        { value: 'CRAS', label: 'CRAS' },
        { value: 'CREFITO', label: 'CREFITO' },
        { value: 'CRF', label: 'CRF' },
        { value: 'CRFA', label: 'CRFA' },
        { value: 'CRM', label: 'CRM' },
        { value: 'CRN', label: 'CRN' },
        { value: 'CRO', label: 'CRO' },
        { value: 'CRP', label: 'CRP' },
        { value: 'OUTROS', label: 'OUTROS' }
      ],
      opcoesTipoChavePix: [
        { value: 'telefone', label: 'Telefone' },
        { value: 'cpf_cnpj', label: 'CPF/CNPJ' },
        { value: 'email', label: 'E-mail' },
        { value: 'aleatoria', label: 'Chave aleatória' }
      ],
      opcoesTipoConta: [
        { value: 'corrente', label: 'Conta corrente' },
        { value: 'poupanca', label: 'Conta poupança' }
      ]
    }
  },
  created() {
    if (this.form.procedimentos.length === 0) {
      this.form.procedimentos.push(
        { id: this.proximoIdProcedimento++, codigoTuss: '', quantidade: 1, valor: '', descricao: '', cid: '', indicacaoMedica: '' }
      )
    }
  },
  computed: {
    totalProcedimentos() {
      const total = (this.form.procedimentos || []).reduce((acc, p) => {
        const str = String(p.valor || '').replace(/\s/g, '').replace(/R\$/gi, '').replace(/\./g, '').replace(',', '.')
        const v = parseFloat(str) || 0
        return acc + v * (p.quantidade || 1)
      }, 0)
      return total.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
    },
    totalTransporte() {
      const str = String(this.form.valorTransporte || '').replace(/\s/g, '').replace(/R\$/gi, '').replace(/\./g, '').replace(',', '.')
      const v = parseFloat(str) || 0
      return v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
    },
    totalReembolso() {
      const totalProc = (this.form.procedimentos || []).reduce((acc, p) => {
        const str = String(p.valor || '').replace(/\s/g, '').replace(/R\$/gi, '').replace(/\./g, '').replace(',', '.')
        const v = parseFloat(str) || 0
        return acc + v * (p.quantidade || 1)
      }, 0)
      const strTransp = String(this.form.valorTransporte || '').replace(/\s/g, '').replace(/R\$/gi, '').replace(/\./g, '').replace(',', '.')
      const vTransp = parseFloat(strTransp) || 0
      const total = totalProc + vTransp
      return total.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
    },
    todasDeclaracoesMarcadas() {
      return !!(this.form.declaracao1 && this.form.declaracao2 && this.form.declaracao3)
    },
    beneficiario() {
      return this.$store.getters['beneficiarios/beneficiario']
    },
    cpfFormatado() {
      const cpf = this.$store.getters['beneficiarios/cpf'] || ''
      if (cpf.length !== 11) return cpf
      return cpf.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4')
    },
    dadosBeneficiario() {
      const b = this.beneficiario || {}
      const fmtDate = (d) => {
        if (!d) return '—'
        const date = typeof d === 'string' ? new Date(d) : d
        return isNaN(date.getTime()) ? d : date.toLocaleDateString('pt-BR')
      }
      return {
        carteirinha: b.numcarteirinha || b.carteirinha || '—',
        nome: b.nome || b.nomedobeneficiario || b.nomebeneficiario || '—',
        plano: b.descplano || b.plano || this.$store.getters['beneficiarios/plano'] || '—',
        modalidade: b.modalidade || b.descmodalidade || '—',
        titularOuDependente: b.titular === 'S' || b.titulardependente === 'T' ? 'Titular' : (b.titular === 'N' || b.titulardependente === 'D' ? 'Dependente' : '—'),
        cpf: this.cpfFormatado || '—',
        dataNascimento: fmtDate(b.datanascimento || b.dtnasc),
        empresa: b.empresa || b.nomeempresa || b.razaosocial || '—',
        adesao: fmtDate(b.dataadesao || b.dtadesao),
        nomeTitular: b.nometitular || b.nomedotitular || b.nome || '—'
      }
    },
    clientPath() {
      const c = this.$route.params.client
      return c ? `/${c}` : '/'
    },
    logoUrl() {
      return this.$store.state.theme && this.$store.state.theme.logo
        ? this.$store.state.theme.logo
        : ''
    }
  },
  mounted() {
    if (!this.beneficiario && !this.$store.getters['beneficiarios/cpf']) {
      this.$router.replace(this.clientPath)
    }
  },
  watch: {
    'form.tipoAtendimento'(val, oldVal) {
      if (!this.form.procedimentos || this.form.procedimentos.length === 0) {
        this.adicionarProcedimento()
      }
      const primeiro = this.form.procedimentos[0]
      if (!primeiro) return

      const codigoPadrao = '101012'
      const descricaoPadrao = 'CONSULTA EM CONSULTORIO'

      if (val === 'consulta') {
        primeiro.codigoTuss = codigoPadrao
        primeiro.descricao = descricaoPadrao
      } else if (oldVal === 'consulta' &&
        primeiro.codigoTuss === codigoPadrao &&
        primeiro.descricao === descricaoPadrao
      ) {
        primeiro.codigoTuss = ''
        primeiro.descricao = ''
      }
    }
  },
  methods: {
    voltar() {
      this.$router.push(this.clientPath)
    },
    voltarStep() {
      if (this.stepIndex > 0) this.stepIndex--
    },
    adicionarProcedimento() {
      this.form.procedimentos = this.form.procedimentos || []

      // Para consulta só é permitido 1 procedimento
      if (this.form.tipoAtendimento === 'consulta' && this.form.procedimentos.length >= 1) {
        this.$toast && this.$toast.info('Para consultas só é permitido um procedimento.', { timeout: 3000 })
        return
      }

      this.form.procedimentos.push({
        id: this.proximoIdProcedimento++,
        codigoTuss: '',
        quantidade: 1,
        valor: '',
        descricao: '',
        cid: '',
        indicacaoMedica: ''
      })
    },
    removerProcedimento(idx) {
      if (this.form.procedimentos.length <= 1) return
      this.form.procedimentos.splice(idx, 1)
    },
    continuar() {
      if (this.stepIndex === 0) {
        this.stepIndex = 1
        return
      }
      if (this.stepIndex === 1) {
        this.stepIndex = 2
        return
      }
      if (this.stepIndex === 2) {
        this.stepIndex = 3
        return
      }
      if (this.stepIndex === 3) {
        this.stepIndex = 4
        return
      }
      if (this.stepIndex === 4) {
        this.stepIndex = 5
        return
      }
      if (this.stepIndex === 5) {
        this.stepIndex = 6
        return
      }
      this.$toast.info('Próximos passos em desenvolvimento.', { timeout: 3000 })
    },
    triggerFileInput() {
      this.$refs.fileInput && this.$refs.fileInput.click()
    },
    onFilesSelected(e) {
      const files = e.target.files
      if (!files || !files.length) return
      this.form.anexos = [...(this.form.anexos || []), ...Array.from(files)]
      e.target.value = ''
    },
    onDrop(e) {
      this.dragOver = false
      const files = e.dataTransfer && e.dataTransfer.files
      if (!files || !files.length) return
      this.form.anexos = [...(this.form.anexos || []), ...Array.from(files)]
    },
    removerAnexo(idx) {
      this.form.anexos.splice(idx, 1)
    },
    finalizar() {
      if (!this.todasDeclaracoesMarcadas) return
      const ano = new Date().getFullYear()
      const num = String(Math.floor(Math.random() * 90000) + 10000)
      this.protocoloGerado = `#${ano}-${num}`
      const now = new Date()
      const dd = String(now.getDate()).padStart(2, '0')
      const mm = String(now.getMonth() + 1).padStart(2, '0')
      const yyyy = now.getFullYear()
      const h = String(now.getHours()).padStart(2, '0')
      const min = String(now.getMinutes()).padStart(2, '0')
      this.dataSolicitacaoFormatada = `${dd}/${mm}/${yyyy} às ${h}:${min}`
      this.$refs.sucessoModal && this.$refs.sucessoModal.show()
    },
    onModalSucessoFechar() {
      this.$router.push(this.clientPath)
    }
  }
}
</script>

<style src="../css/pages/SolicitacaoReembolsoFormPage.css"></style>
