<template>
  <div class="layout-container">

    <!-- HEADER -->
    <header class="page-header">
      <h1>Cadastro de EPIs</h1>
    </header>

    <main class="content">

      <!-- FORMULÁRIO -->
      <section class="card-form">

        <div class="card-header">
          <h3>
            {{ editandoId ? 'Alterar Registro' : 'Novo cadastro' }}
          </h3>
        </div>

        <form @submit.prevent="salvar" class="main-form">

          <!-- LINHA 1 -->
          <div class="form-row two-columns">

            <div class="form-group">
              <label for="nome">Nome do EPI</label>

              <input
                v-model="form.nome"
                type="text"
                id="nome"
                required
              />
            </div>

            <div class="form-group">
              <label for="modelo">Modelo</label>

              <input
                v-model="form.modelo"
                type="text"
                id="modelo"
                required
              />
            </div>

          </div>

          <!-- LINHA 2 -->
          <div class="form-row one-column">

            <div class="form-group">
              <label for="descricao">Descrição</label>

              <input
                v-model="form.descricao"
                type="text"
                id="descricao"
                required
              />
            </div>

          </div>

          <!-- BOTÕES -->
          <div class="action-bar">

            <button
              type="submit"
              class="btn-save"
            >
              {{ editandoId ? 'Atualizar' : 'Salvar' }}
            </button>

            <button
              v-if="editandoId"
              type="button"
              @click="cancelarEdicao"
              class="btn-cancel"
            >
              Cancelar
            </button>

          </div>

        </form>

      </section>

      <!-- TABELA -->
      <section class="card-table">

        <table class="styled-table">

          <thead>
            <tr>
              <th>Código</th>
              <th>Nome</th>
              <th>Modelo</th>
              <th>Descrição</th>
              <th>Ações</th>
            </tr>
          </thead>

          <tbody>

            <tr
              v-for="e in se2"
              :key="e.e2_codipi"
            >
              <td>{{ e.e2_codipi }}</td>
              <td>{{ e.e2_nome }}</td>
              <td>{{ e.e2_modelo }}</td>
              <td>{{ e.e2_desc }}</td>

              <td class="actions">

                <button
                  @click="prepararEdicao(e)"
                  class="btn-action edit"
                >
                  Editar
                </button>

                <button
                  @click="excluir(e.e2_codipi)"
                  class="btn-action delete"
                >
                  Excluir
                </button>

              </td>
            </tr>

          </tbody>

        </table>

      </section>

    </main>

  </div>
</template>

<script>
export default {
  name: 'SE2'
}
</script>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useSupabase } from '../composable/useSupabase'

const { supabase } = useSupabase()

const se2 = ref([])
const editandoId = ref(null)

/* FORMULÁRIO */
const form = reactive({
  codigo: '',
  nome: '',
  modelo: '',
  descricao: ''
})

/* CARREGAR DADOS */
const carregar = async () => {

  const { data, error } = await supabase
    .from('se2')
    .select('*')
    .order('e2_codipi', { ascending: true })

  if (error) {
    console.error('Erro ao carregar:', error.message)
    return
  }

  se2.value = data || []
}

/* SALVAR */
const salvar = async () => {

  const payload = {
    e2_nome: form.nome,
    e2_modelo: form.modelo,
    e2_desc: form.descricao
  }

  let error = null

  /* UPDATE */
  if (editandoId.value) {

    const response = await supabase
      .from('se2')
      .update(payload)
      .eq('e2_codipi', Number(editandoId.value))

    error = response.error

  } else {

    /* INSERT */
    const response = await supabase
      .from('se2')
      .insert([payload])

    error = response.error
  }

  if (error) {
    console.error(error.message)
    alert(error.message)
    return
  }

  cancelarEdicao()
  carregar()
}

/* EDITAR */
const prepararEdicao = (e) => {

  editandoId.value = e.e2_codipi

  Object.assign(form, {
    codigo: e.e2_codipi,
    nome: e.e2_nome,
    modelo: e.e2_modelo,
    descricao: e.e2_desc
  })
}

/* EXCLUIR */
const excluir = async (e2_codipi) => {

  const confirmar = confirm(
    'Deseja realmente excluir este EPI?'
  )

  if (!confirmar) return

  const { error } = await supabase
    .from('se2')
    .delete()
    .eq('e2_codipi', Number(e2_codipi))

  if (error) {
    console.error(error.message)
    alert(error.message)
    return
  }

  carregar()
}

/* CANCELAR EDIÇÃO */
const cancelarEdicao = () => {

  editandoId.value = null

  Object.assign(form, {
    codigo: '',
    nome: '',
    modelo: '',
    descricao: ''
  })
}

/* INICIALIZAÇÃO */
onMounted(carregar)
</script>

<style scoped>

.layout-container {
  width: 100%;
  min-height: 100vh;
  background: #dfe3e8;
  padding: 18px;
  box-sizing: border-box;
}

/* HEADER */

.page-header {
  background: #cfd4d9;
  padding: 10px 16px;
  margin-bottom: 12px;
}

.page-header h1 {
  margin: 0;
  font-size: 30px;
  color: #2b2f33;
  font-weight: 700;
}

/* CONTENT */

.content {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

/* CARDS */

.card-form,
.card-table {
  background: #efefef;
  overflow: hidden;
}

/* HEADER CARD */

.card-header {
  background: #e5e5e5;
  padding: 10px 14px;
  border-bottom: 1px solid #d5d5d5;
}

.card-header h3 {
  margin: 0;
  font-size: 18px;
  color: #222;
  font-weight: 600;
}

/* FORM */

.main-form {
  padding: 16px;
}

.form-row {
  display: grid;
  gap: 28px;
  margin-bottom: 16px;
}

.two-columns {
  grid-template-columns: 1fr 1fr;
}

.one-column {
  grid-template-columns: 1fr;
}

.form-group {
  display: flex;
  flex-direction: column;
}

.form-group label {
  margin-bottom: 6px;
  font-size: 14px;
  color: #222;
  font-weight: 600;
}

.form-group input {
  height: 38px;
  border: 1px solid #9a9a9a;
  border-radius: 6px;
  padding: 0 12px;
  background: #f7f7f7;
  font-size: 14px;
  color: #222;
}

.form-group input:focus {
  outline: none;
  border-color: #5f6b7a;
  background: white;
}

/* BOTÕES */

.action-bar {
  margin-top: 10px;
  display: flex;
  gap: 10px;
}

.btn-save {
  width: 110px;
  height: 40px;
  border: none;
  border-radius: 6px;
  background: #1f242a;
  color: white;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
}

.btn-cancel {
  width: 110px;
  height: 40px;
  border: 1px solid #8f8f8f;
  border-radius: 6px;
  background: white;
  color: #333;
  cursor: pointer;
}

/* TABELA */

.styled-table {
  width: 100%;
  border-collapse: collapse;
}

.styled-table thead {
  background: #d8d8d8;
}

.styled-table th {
  padding: 14px;
  text-align: left;
  font-size: 14px;
  color: #3a3a3a;
  font-weight: 700;
}

.styled-table td {
  padding: 16px 14px;
  background: #efefef;
  border-top: 1px solid #d5d5d5;
  font-size: 14px;
  color: #2c2c2c;
}

.styled-table tbody tr:nth-child(even) td {
  background: #e3e3e3;
}

/* AÇÕES */

.actions {
  display: flex;
  gap: 8px;
}

.btn-action {
  border: none;
  background: none;
  cursor: pointer;
  font-weight: 600;
}

.edit {
  color: #2563eb;
}

.delete {
  color: #dc2626;
}

/* RESPONSIVO */

@media (max-width: 768px) {

  .two-columns {
    grid-template-columns: 1fr;
  }

  .styled-table {
    display: block;
    overflow-x: auto;
  }

}
</style>