import { createRouter, createWebHistory } from 'vue-router'

import Landing from '../components/landing.vue'
import Login from '../components/login.vue'
import Register from '../components/Register.vue'
import ProductDetails from '../components/ProductDetails.vue'

const routes = [
  { path: '/', component: Landing },
  { path: '/login', component: Login },
  { path: '/register', component: Register },
  { path: '/product/:id', component: ProductDetails,props: true, name: 'product'  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
