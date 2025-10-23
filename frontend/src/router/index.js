import { createRouter, createWebHistory } from 'vue-router'
import Login from '../pages/Login.vue'
import Register from '../pages/Register.vue'
import Itineraries from '../pages/Itineraries.vue'
import CreateItinerary from '../pages/CreateItinerary.vue'

const routes = [
  {
    path: '/login',
    name: 'Login',
    component: Login
  },
  {
    path: '/register',
    name: 'Register',
    component: Register
  },
  {
    path: '/itineraries',
    name: 'Itineraries',
    component: Itineraries
  },
  {
    path: '/create',
    name: 'CreateItinerary',
    component: CreateItinerary
  },
  {
    path: '/',
    redirect: '/login'
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
