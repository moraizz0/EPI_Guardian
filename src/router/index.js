import { createRouter, createWebHistory } from 'vue-router'
import home from '../views/home.vue'
import login from '../views/login.vue'
import epi from '../views/epi.vue'
import entrega from '../views/entrega.vue'
import funcionarios from '../views/funcionarios.vue' 
import estoque from '../views/estoque.vue' 
import menu from '../components/menu.vue'
import relatorios from '../views/relatorios.vue'
import { useSupabase } from '../composable/useSupabase'

const routes = [
  { path: '/', component: home},
  { path: '/login', name: 'login',component: login},

{
    path: '/dashboard',
    component: menu,
    meta: { requiresAuth: true },
    children: [
      { path: 'epi', component: epi },
      { path: 'entrega', component: entrega },
      { path: 'relatorios', component: relatorios },
      { path: 'funcionarios', component: funcionarios },
      { path: 'estoque', component: estoque }
      ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router