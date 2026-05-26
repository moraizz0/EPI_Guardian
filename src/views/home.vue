<template>
  <div class="home">

    <!-- HEADER -->
    <header class="header">

      <div class="logo">
        <img src="../assets/armor.png" alt="Logo" class="logo-image" />

        <h1 class="logo-title">
          EPI GUARDIAN
        </h1>
      </div>

      <RouterLink to="/login">
        <button class="login-btn">LOGIN</button>
      </RouterLink>

    </header>

    <!-- MAIN -->
    <main class="title">

      <h1 class="main-title">
        EPI GUARDIAN
      </h1>

      <p class="subtitle">
        Sistema de gestão de EPIs
      </p>

      <p class="description">
        O EPI Guardian é a solução definitiva para o gerenciamento
        eficiente dos equipamentos de proteção individual.
      </p>

      <!-- CARDS -->
      <section class="cards">

        <div class="card">
          <h2>
            Gestão de Controle
          </h2>

          <p>
            Cadastro, controle e acompanhe a retirada,
            devolução e validade dos EPIs.
          </p>
        </div>

        <div class="card">
          <h2>
            Monitoramento e <br />
            Relatórios
          </h2>

          <p>
            Relatórios detalhados sobre o uso dos EPIs,
            inspeções e conformidade.
          </p>
        </div>

      </section>

    </main>

  </div>
</template>

<style scoped>

@import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;500;600;700&display=swap');

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box
}

.home {
  min-height: 100vh;
  background: #d7dbe0;
  font-family: 'Orbitron', sans-serif;
}

/* HEADER */

.header {
  width: 100%;
  height: 90px;
  background: #2f363d;

  display: flex;
  align-items: center;
  justify-content: space-between;

  padding: 0 24px;
}

.logo {
  display: flex;
  align-items: center;
  gap: 14px;
}

.logo-image {
  width: 80px;
  height: 80px;
  object-fit: contain;
}

.logo-title {
  color: white;
  font-size: 24px;
  font-weight: 600;
  letter-spacing: 2px;
}

.login-btn {
  width: 90px;
  height: 30px;

  border: none;
  border-radius: 20px;

  background: #f5f5f5;
  color: black;

  font-size: 13px;
  cursor: pointer;

  transition: 0.2s;
}

.login-btn:hover {
  background: #dddddd;
}

.title {
  display: flex;
  flex-direction: column;
  align-items: center;

  padding-top: 50px;
}

.main-title {
  color: black;
  font-size: 34px;
  font-weight: 700;
  letter-spacing: 2px;

  margin-bottom: 8px;
}

.subtitle {
  color: #2c2c2c;
  font-size: 13px;

  margin-bottom: 40px;
}

.description {
  width: 500px;

  text-align: center;

  color: #2f2f2f;
  font-size: 15px;
  line-height: 30px;

  margin-bottom: 55px;
}

/* CARDS */

.cards {
  display: flex;
  gap: 45px;
  flex-wrap: wrap;
  justify-content: center;
}

.card {
  width: 260px;
  height: 200px;

  background: #727b84;

  border-radius: 10px;

  padding: 22px;

  text-align: center;

  display: flex;
  flex-direction: column;
  align-items: center;
}

.card h2 {
  color: white;
  font-size: 18px;
  font-weight: 600;

  line-height: 28px;

  margin-bottom: 22px;
}

.card p {
  color: white;
  font-size: 13px;
  line-height: 19px;
}

</style>