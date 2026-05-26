<template>
  <div class="layout-container">

    <!-- HEADER -->
    <header class="page-header">
      <h1>Entregas de EPI</h1>
    </header>

    <main class="content">

      <!-- FORMULÁRIO -->
      <section class="card-form">

        <div class="card-header">
          <h3>
            {{ editandoId ? 'Alterar entrega' : 'Nova entrega' }}
          </h3>
        </div>

        <form @submit.prevent="salvar" class="main-form">

          <!-- LINHA 1 -->
          <div class="form-row two-columns">

            <div class="form-group">
              <label for="matricula">
                Matrícula do Funcionário
              </label>

              <input
                v-model="form.matricula"
                type="number"
                id="matricula"
                required
              />
            </div>

            <div class="form-group">
              <label for="assinatura">
                Nome
              </label>

              <input
                v-model="form.assinatura"
                type="text"
                id="assinatura"
                required
              />
            </div>

          </div>

          <!-- LINHA 2 -->
          <div class="form-row two-columns">

            <div class="form-group">
              <label for="codEpi">
                Código do EPI
              </label>

              <input
                v-model="form.codEpi"
                type="number"
                id="codEpi"
                required
              />
            </div>

            <div class="form-group">
              <label for="descricao">
                Descrição
              </label>

              <input
                v-model="form.descricao"
                type="text"
                id="descricao"
              />
            </div>

          </div>

          <!-- LINHA 3 -->
          <div class="form-row two-columns">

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

            <div class="form-group">
              <label for="dataEntrega">
                Data
              </label>

              <input
                v-model="form.dataEntrega"
                type="date"
                id="dataEntrega"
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
              <th>Matrícula</th>
              <th>Colaborador</th>
              <th>Cod EPI</th>
              <th>Qtd</th>
              <th>Data</th>
              <th>Ações</th>
            </tr>
          </thead>

          <tbody>

            <tr
              v-for="e in se3"
              :key="e.e3_id"
            >
              <td>{{ e.e3_matfunc }}</td>
              <td>{{ e.e3_assinatura }}</td>
              <td>{{ e.e3_codipi }}</td>
              <td>{{ e.e3_quant }}</td>
              <td>{{ formatarData(e.e3_dtentreg) }}</td>

              <td class="actions">

                <button
                  @click="prepararEdicao(e)"
                  class="btn-action edit"
                >
                  Editar
                </button>

                <button
                  @click="excluir(e.e3_id)"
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
  name: 'SE3'
}
</script>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useSupabase } from '../composable/useSupabase'

const { supabase } = useSupabase()

const se3 = ref([])
const editandoId = ref(null)

/* FORM */
const form = reactive({
  matricula: '',
  assinatura: '',
  codEpi: '',
  descricao: '',
  quantidade: '',
  dataEntrega: ''
})

/* CARREGAR */
const carregar = async () => {

  const { data, error } = await supabase
    .from('se3')
    .select('*')
    .order('e3_dtentreg', { ascending: false })

  if (error) {
    console.error(error.message)
    return
  }

  se3.value = data || []
}

/* SALVAR */
const salvar = async () => {

  const payload = {
    e3_matfunc: Number(form.matricula),
    e3_assinatura: form.assinatura,
    e3_codipi: Number(form.codEpi),
    e3_quant: Number(form.quantidade),
    e3_dtentreg: form.dataEntrega
  }

  let error = null

  /* UPDATE */
  if (editandoId.value) {

    const response = await supabase
      .from('se3')
      .update(payload)
      .eq('e3_id', editandoId.value)

    error = response.error

  } else {

    /* INSERT */
    const response = await supabase
      .from('se3')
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

  editandoId.value = e.e3_id

  Object.assign(form, {
    matricula: e.e3_matfunc,
    assinatura: e.e3_assinatura,
    codEpi: e.e3_codipi,
    quantidade: e.e3_quant,
    dataEntrega: e.e3_dtentreg
      ? e.e3_dtentreg.substring(0, 10)
      : '',
    descricao: ''
  })
}

/* EXCLUIR */
const excluir = async (e3_id) => {

  const confirmar = confirm(
    'Deseja realmente excluir esta entrega?'
  )

  if (!confirmar) return

  const { error } = await supabase
    .from('se3')
    .delete()
    .eq('e3_id', e3_id)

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
    matricula: '',
    assinatura: '',
    codEpi: '',
    descricao: '',
    quantidade: '',
    dataEntrega: ''
  })
}

/* FORMATAR DATA */
const formatarData = (data) => {

  if (!data) return ''

  return new Date(data).toLocaleDateString('pt-BR')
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

.two-columns {
  grid-template-columns: 1fr 1fr;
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