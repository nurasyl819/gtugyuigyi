import { createRouter, createWebHistory } from 'vue-router'
import Register from './pages/Register.vue'              // 👈 добавил
import Login from './pages/Login.vue'
import CreateItinerary from './pages/CreateItinerary.vue'
import Itineraries from './pages/Itineraries.vue'
import TouristMap from './pages/TouristMap.vue'          // 👈 добавил карту

const routes = [
  { path: '/', redirect: '/login' },
  { path: '/register', component: Register },
  { path: '/login', component: Login },
  { path: '/create', component: CreateItinerary },
  { path: '/itineraries', component: Itineraries },
  { path: '/map', component: TouristMap }                // 👈 маршрут для карты
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
