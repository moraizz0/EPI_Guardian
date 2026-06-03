<template>
  <div class="layout-container">

    <header class="page-header">
      <h1>Cadastro de Funcionários</h1>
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
              <label for="nome">Nome completo</label>

              <input
                v-model="form.nome"
                type="text"
                id="nome"
                required
              />
            </div>

            <div class="form-group">
              <label for="cpf">CPF</label>

              <input
                v-model="form.cpf"
                type="text"
                id="cpf"
                required
              />
            </div>

          </div>

          <!-- LINHA 2 -->
          <div class="form-row two-columns">

            <div class="form-group">
              <label for="dataDeNascimento">
                Data de Nascimento
              </label>

              <input
                v-model="form.dataDeNascimento"
                type="date"
                id="dataDeNascimento"
              />
            </div>

            <div class="form-group">
              <label for="telefone">Telefone</label>

              <input
                v-model="form.telefone"
                type="text"
                id="telefone"
              />
            </div>

          </div>

          <!-- LINHA 3 -->
          <div class="form-row one-column">

            <div class="form-group">
              <label for="email">E-mail</label>

              <input
                v-model="form.email"
                type="email"
                id="email"
                required
              />
            </div>

          </div>

          <!-- LINHA 4 -->
          <div class="form-row two-columns">

            <div class="form-group">
              <label for="setor">Setor</label>

              <input
                v-model="form.setor"
                type="text"
                id="setor"
              />
            </div>

            <div class="form-group">
              <label for="cargo">Cargo</label>

              <input
                v-model="form.cargo"
                type="text"
                id="cargo"
              />
            </div>

          </div>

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
              <th>E-mail</th>
              <th>Setor</th>
              <th>Cargo</th>
              <th>Ações</th>
            </tr>
          </thead>

          <tbody>

            <tr
              v-for="f in se1"
              :key="f.e1_mat"
            >
              <td>{{ f.e1_mat }}</td>
              <td>{{ f.e1_nome }}</td>
              <td>{{ f.e1_email }}</td>
              <td>{{ f.e1_setor }}</td>
              <td>{{ f.e1_cargo }}</td>

              <td class="actions">

                <button
                  @click="prepararEdicao(f)"
                  class="btn-action edit"
                >
                  Editar
                </button>

                <button
                  @click="excluir(f.e1_mat)"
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
  name: 'SE1'
}
</script>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useSupabase } from '../composable/useSupabase'

const { supabase } = useSupabase()

const se1 = ref([])
const editandoId = ref(null)

const form = reactive({
  matricula: '',
  nome: '',
  cpf: '',
  dataDeNascimento: '',
  telefone: '',
  email: '',
  setor: '',
  cargo: ''
})

const carregar = async () => {
  const { data, error } = await supabase
    .from('se1')
    .select('*')
    .order('e1_mat', { ascending: true })

  if (error) {
    console.error(error.message)
    return
  }

  se1.value = data || []
}

const salvar = async () => {

  if (editandoId.value) {

    await supabase
      .from('se1')
      .update({
        e1_nome: form.nome,
        e1_cpf: form.cpf,
        e1_dtnasc: form.dataDeNascimento,
        e1_tel: form.telefone,
        e1_email: form.email,
        e1_setor: form.setor,
        e1_cargo: form.cargo
      })
      .eq('e1_mat', editandoId.value)

  } else {

    await supabase
      .from('se1')
      .insert([{
        e1_nome: form.nome,
        e1_cpf: form.cpf,
        e1_dtnasc: form.dataDeNascimento,
        e1_tel: form.telefone,
        e1_email: form.email,
        e1_setor: form.setor,
        e1_cargo: form.cargo
      }])

  }

  cancelarEdicao()
  carregar()
}

const prepararEdicao = (f) => {

  editandoId.value = f.e1_mat

  Object.assign(form, {
    nome: f.e1_nome,
    matricula: f.e1_mat,
    cpf: f.e1_cpf,
    dataDeNascimento: f.e1_dtnasc,
    telefone: f.e1_tel,
    email: f.e1_email,
    setor: f.e1_setor,
    cargo: f.e1_cargo
  })
}

const excluir = async (e1_mat) => {

  const confirmar = confirm(
    'Deseja realmente excluir o funcionário?'
  )

  if (!confirmar) return

  await supabase
    .from('se1')
    .delete()
    .eq('e1_mat', e1_mat)

  carregar()
}

const cancelarEdicao = () => {

  editandoId.value = null

  Object.assign(form, {
    matricula: '',
    nome: '',
    cpf: '',
    dataDeNascimento: '',
    telefone: '',
    email: '',
    setor: '',
    cargo: ''
  })
}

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
  border-radius: 2px 2px 0 0;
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
  border-radius: 0 0 4px 4px;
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
  transition: 0.2s;
}

.btn-save:hover {
  opacity: 0.9;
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