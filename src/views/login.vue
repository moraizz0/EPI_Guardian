<template>
  <div class="login-page">

    <!-- LOGO -->
    <div class="logo-area">

      <img
        src="../assets/armor.png"
        alt="Logo"
        class="logo-image"
      />

      <h1 class="logo-title">
        EPI GUARDIAN
      </h1>

    </div>

    <!-- FORMULÁRIO -->
    <div class="form-container">

      <form
        @submit.prevent="fazerLogin"
        class="formulario"
      >

        <!-- EMAIL -->
        <div class="form-group">

          <label
            for="email"
            class="label"
          >
            E-MAIL
          </label>

          <input
            id="email"
            v-model="email"
            type="email"
            placeholder=""
            class="input"
            required
          />

        </div>

        <!-- SENHA -->
        <div class="form-group">

          <label
            for="senha"
            class="label"
          >
            SENHA
          </label>

          <input
            id="senha"
            v-model="senha"
            type="password"
            placeholder=""
            class="input"
            required
          />

        </div>

        <!-- ERRO -->
        <div
          v-if="erro"
          class="mensagem-erro"
        >
          <i class="fas fa-exclamation-circle"></i>

          {{ erro }}
        </div>

        <!-- BOTÃO -->
        <button
          type="submit"
          class="botao-entrar"
          :disabled="carregando"
        >

          <span v-if="carregando">
            Carregando...
          </span>

          <span v-else>
            Entrar
          </span>

        </button>

      </form>

    </div>

  </div>
</template>

<script setup>

import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useSupabase } from '../composable/useSupabase'

const { supabase } = useSupabase()
const router = useRouter()

const email = ref('')
const senha = ref('')
const erro = ref('')
const carregando = ref(false)

async function fazerLogin() {

  erro.value = ''

  if (!email.value || !senha.value) {
    erro.value = 'Por favor, preencha todos os campos'
    return
  }

  carregando.value = true

  try {

    const { error } = await supabase.auth.signInWithPassword({
      email: email.value,
      password: senha.value
    })

    if (error) {
      erro.value = 'E-mail ou senha incorretos'
      carregando.value = false
      return
    }

    router.push('/dashboard')

  } catch (err) {

    console.error(err)

    erro.value = 'Erro ao fazer login'

  } finally {

    carregando.value = false

  }

}

</script>

<style scoped>

@import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;500;600;700&display=swap');

/* PAGE */

.login-page {
  width: 100%;
  min-height: 100vh;

  background: #d7dbe0;

  font-family: 'Orbitron', sans-serif;
}

/* LOGO */

.logo-area {
  display: flex;
  align-items: center;
  gap: 14px;

  padding: 14px 18px;
}

.logo-image {
  width: 80px;
  height: 80px;

  object-fit: contain;
}

.logo-title {
  color: black;

  font-size: 22px;
  font-weight: 600;

  letter-spacing: 2px;
}

/* FORM CONTAINER */

.form-container {
  width: 100%;

  display: flex;
  justify-content: center;

  margin-top: 70px;
}

/* FORM */

.formulario {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

/* INPUT GROUP */

.form-group {
  display: flex;
  flex-direction: column;

  margin-bottom: 26px;
}

/* LABEL */

.label {
  color: black;

  font-size: 15px;
  font-weight: 700;

  margin-bottom: 6px;
}

/* INPUT */

.input {
  width: 260px;
  height: 34px;

  background: #ececec;

  border: 1px solid #8a8a8a;
  outline: none;

  padding: 0 10px;

  color: black;

  font-size: 14px;
  font-family: Arial, Helvetica, sans-serif;

  transition: 0.2s;
}

.input:focus {
  border-color: #2f363d;
  background: #ffffff;
}

/* BOTÃO */

.botao-entrar {
  width: 260px;
  height: 36px;

  margin-top: 8px;

  border: none;
  border-radius: 4px;

  background: #2f363d;
  color: white;

  font-family: 'Orbitron', sans-serif;
  font-size: 14px;

  cursor: pointer;

  transition: 0.2s;
}

.botao-entrar:hover {
  background: #23292e;
}

.botao-entrar:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

/* ERRO */

.mensagem-erro {
  width: 260px;

  color: #b00020;

  font-size: 12px;
  line-height: 18px;

  margin-top: -10px;
  margin-bottom: 14px;
}

/* RESPONSIVO */

@media (max-width: 768px) {

  .logo-title {
    font-size: 18px;
  }

  .form-container {
    margin-top: 50px;
  }

  .input,
  .botao-entrar,
  .mensagem-erro {
    width: 90vw;
    max-width: 260px;
  }

}

</style>