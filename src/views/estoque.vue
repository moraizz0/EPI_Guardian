<template>
  <div class="layout-container">

    <!-- HEADER -->
    <header class="page-header">
      <h1>Controle de Estoque</h1>
    </header>

    <main class="content">

      <!-- FORMULÁRIO -->
      <section class="card-form">

        <div class="card-header">
          <h3>
            {{ editandoId ? 'Alterar saldo' : 'Ajuste de saldo' }}
          </h3>
        </div>

        <form @submit.prevent="salvar" class="main-form">

          <!-- LINHA -->
          <div class="form-row stock-grid">

            <div class="form-group">
              <label for="epi">
                Código do EPI
              </label>

              <input
                v-model="form.epi"
                type="number"
                id="epi"
                required
              />
            </div>

            <div class="form-group">
              <label for="quantidade">
                Quantidade
              </label>

              <input
                v-model="form.quantidade"
                type="number"
                id="quantidade"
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
              <th>Código do EPI</th>
              <th>Descrição</th>
              <th>Quantidade</th>
              <th>Ações</th>
            </tr>
          </thead>

          <tbody>

            <tr
              v-for="e in se5"
              :key="e.e5_idest"
            >
              <td>{{ e.e5_epi }}</td>

              <td>
                {{ buscarDescricao(e.e5_epi) }}
              </td>

              <td>{{ e.e5_qtd }}</td>

              <td class="actions">

                <button
                  @click="prepararEdicao(e)"
                  class="btn-action edit"
                >
                  Editar
                </button>

                <button
                  @click="excluir(e.e5_idest)"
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
  name: 'SE5'
}
</script>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useSupabase } from '../composable/useSupabase'

const { supabase } = useSupabase()

const se5 = ref([])
const epis = ref([])
const editandoId = ref(null)

/* FORM */
const form = reactive({
  epi: '',
  quantidade: ''
})

/* CARREGAR DADOS */
const carregar = async () => {

  /* ESTOQUE */
  const { data, error } = await supabase
    .from('se5')
    .select('*')
    .order('e5_epi', { ascending: true })

  if (error) {
    console.error(error.message)
    return
  }

  se5.value = data || []

  /* EPIS */
  const { data: dataEpi } = await supabase
    .from('se2')
    .select('*')

  epis.value = dataEpi || []
}

/* SALVAR */
const salvar = async () => {

  const payload = {
    e5_epi: Number(form.epi),
    e5_qtd: Number(form.quantidade)
  }

  let error = null

  /* UPDATE */
  if (editandoId.value) {

    const response = await supabase
      .from('se5')
      .update(payload)
      .eq('e5_idest', editandoId.value)

    error = response.error

  } else {

    /* INSERT */
    const response = await supabase
      .from('se5')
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

  editandoId.value = e.e5_idest

  Object.assign(form, {
    epi: e.e5_epi,
    quantidade: e.e5_qtd
  })
}

/* EXCLUIR */
const excluir = async (e5_idest) => {

  const confirmar = confirm(
    'Deseja realmente excluir este registro?'
  )

  if (!confirmar) return

  const { error } = await supabase
    .from('se5')
    .delete()
    .eq('e5_idest', e5_idest)

  if (error) {
    console.error(error.message)
    alert(error.message)
    return
  }

  carregar()
}

/* LIMPAR */
const cancelarEdicao = () => {

  editandoId.value = null

  Object.assign(form, {
    epi: '',
    quantidade: ''
  })
}

/* BUSCAR DESCRIÇÃO DO EPI */
const buscarDescricao = (codigo) => {

  const epi = epis.value.find(
    item => item.e2_codipi === codigo
  )

  return epi
    ? epi.e2_desc
    : 'EPI não encontrado'
}

/* INIT */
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

.stock-grid {
  grid-template-columns: 200px 200px;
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

  .stock-grid {
    grid-template-columns: 1fr;
  }

  .styled-table {
    display: block;
    overflow-x: auto;
  }

}
</style>