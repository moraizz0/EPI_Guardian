<template>
  <div class="layout-container">

    <!-- HEADER -->
    <header class="page-header">
      <h1>Relatórios</h1>
    </header>

    <main class="content">

      <!-- GRÁFICO -->
      <section class="card-report">

        <div class="report-header">
          <h2>EPIs com Saldo em Estoque Menor que 15</h2>

          <p>
            Distribuição dos códigos de EPI com saldo crítico
            (menor que 15 unidades)
          </p>
        </div>

        <div class="chart-wrapper">

          <!-- GRÁFICO -->
          <div class="chart-container">

            <Pie
              :data="chartData"
              :options="chartOptions"
            />

          </div>

          <!-- LEGENDA -->
          <div class="legend-container">

            <div
              v-for="(item, index) in estoqueCritico"
              :key="item.e5_idest"
              class="legend-item"
            >

              <div class="legend-left">

                <span
                  class="legend-color"
                  :style="{
                    background: colors[index % colors.length]
                  }"
                ></span>

                <span class="legend-text">
                  CA {{ item.e5_epi }} -
                  {{ buscarDescricao(item.e5_epi) }}
                </span>

              </div>

              <span class="legend-value">
                {{ item.e5_qtd }}
              </span>

            </div>

          </div>

        </div>

        <!-- RESUMO -->
        <div class="summary-container">

          <div class="summary-card alert">

            <div class="summary-title">
              Total de EPIs com saldo &lt;15
            </div>

            <div class="summary-value">
              {{ estoqueCritico.length }} códigos
            </div>

          </div>

          <div class="summary-card">

            <div class="summary-title">
              Total de unidades em estoque
            </div>

            <div class="summary-value">
              {{ totalEstoque }} unidades
            </div>

          </div>

        </div>

      </section>

      <!-- TABELA -->
      <section class="card-table">

        <div class="table-header">
          <h3>EPIs x Funcionários</h3>
        </div>

        <table class="styled-table">

          <thead>
            <tr>
              <th>Código do EPI</th>
              <th>Descrição</th>
              <th>Matrícula</th>
              <th>Funcionário</th>
              <th>Quantidade</th>
              <th>Data</th>
            </tr>
          </thead>

          <tbody>

            <tr
              v-for="item in entregas"
              :key="item.e3_id"
            >

              <td>{{ item.e3_codipi }}</td>

              <td>
                {{ buscarDescricao(item.e3_codipi) }}
              </td>

              <td>{{ item.e3_matfunc }}</td>

              <td>{{ item.e3_assinatura }}</td>

              <td>{{ item.e3_quant }}</td>

              <td>
                {{ formatarData(item.e3_dtentreg) }}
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
  name: 'Relatorios'
}
</script>

<script setup>
import {
  ref,
  computed,
  onMounted
} from 'vue'

import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  ArcElement
} from 'chart.js'

import { Pie } from 'vue-chartjs'

import { useSupabase }
from '../composable/useSupabase'

ChartJS.register(
  Title,
  Tooltip,
  Legend,
  ArcElement
)

const { supabase } = useSupabase()

const estoqueCritico = ref([])
const entregas = ref([])
const epis = ref([])

/* CORES */
const colors = [
  '#3b82f6',
  '#22c55e',
  '#facc15',
  '#f97316',
  '#ef4444',
  '#8b5cf6',
  '#14b8a6'
]

/* CARREGAR DADOS */
const carregar = async () => {

  /* ESTOQUE */
  const {
    data: estoqueData,
    error: estoqueError
  } = await supabase
    .from('se5')
    .select('*')
    .lt('e5_qtd', 15)
    .order('e5_qtd', { ascending: false })

  if (estoqueError) {
    console.error(estoqueError.message)
  }

  estoqueCritico.value = estoqueData || []

  /* EPIS */
  const {
    data: epiData,
    error: epiError
  } = await supabase
    .from('se2')
    .select('*')

  if (epiError) {
    console.error(epiError.message)
  }

  epis.value = epiData || []

  /* ENTREGAS */
  const {
    data: entregaData,
    error: entregaError
  } = await supabase
    .from('se3')
    .select('*')
    .order('e3_dtentreg', {
      ascending: false
    })

  if (entregaError) {
    console.error(entregaError.message)
  }

  entregas.value = entregaData || []
}

/* DESCRIÇÃO EPI */
const buscarDescricao = (codigo) => {

  const epi = epis.value.find(
    item => item.e2_codipi === codigo
  )

  return epi
    ? epi.e2_desc
    : 'Descrição não encontrada'
}

/* DATA FORMATADA */
const formatarData = (data) => {

  if (!data) return ''

  return new Date(data)
    .toLocaleDateString('pt-BR')
}

/* TOTAL ESTOQUE */
const totalEstoque = computed(() => {

  return estoqueCritico.value.reduce(
    (total, item) =>
      total + item.e5_qtd,
    0
  )
})

/* CHART DATA */
const chartData = computed(() => {

  return {

    labels: estoqueCritico.value.map(
      item =>
        `CA ${item.e5_epi}`
    ),

    datasets: [
      {
        data: estoqueCritico.value.map(
          item => item.e5_qtd
        ),

        backgroundColor: colors,

        borderWidth: 1
      }
    ]
  }
})

/* CHART OPTIONS */
const chartOptions = {

  responsive: true,

  maintainAspectRatio: false,

  plugins: {

    legend: {
      display: false
    }
  }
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
  gap: 18px;
}

/* CARD */

.card-report,
.card-table {
  background: #efefef;
  overflow: hidden;
}

/* REPORT */

.report-header {
  padding: 20px 24px 10px;
}

.report-header h2 {
  margin: 0;
  font-size: 24px;
  color: #1f2937;
}

.report-header p {
  margin-top: 6px;
  color: #6b7280;
  font-size: 14px;
}

/* CHART */

.chart-wrapper {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 40px;
  padding: 10px 24px 20px;
}

.chart-container {
  width: 320px;
  height: 320px;
}

/* LEGENDA */

.legend-container {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.legend-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.legend-left {
  display: flex;
  align-items: center;
  gap: 10px;
}

.legend-color {
  width: 14px;
  height: 14px;
  border-radius: 4px;
}

.legend-text {
  font-size: 14px;
  color: #374151;
}

.legend-value {
  font-weight: 700;
  color: #1f2937;
}

/* SUMMARY */

.summary-container {
  display: flex;
  gap: 16px;
  padding: 0 24px 24px;
}

.summary-card {
  flex: 1;
  background: white;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  padding: 18px;
}

.summary-title {
  font-size: 13px;
  color: #6b7280;
}

.summary-value {
  margin-top: 6px;
  font-size: 24px;
  font-weight: 700;
  color: #111827;
}

.alert .summary-value {
  color: #ef4444;
}

/* TABLE */

.table-header {
  background: #d8d8d8;
  padding: 12px 16px;
}

.table-header h3 {
  margin: 0;
  font-size: 18px;
  color: #222;
}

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

/* RESPONSIVO */

@media (max-width: 1100px) {

  .chart-wrapper {
    flex-direction: column;
  }

  .chart-container {
    width: 100%;
    max-width: 320px;
  }

}

@media (max-width: 768px) {

  .summary-container {
    flex-direction: column;
  }

  .styled-table {
    display: block;
    overflow-x: auto;
  }

}
</style>