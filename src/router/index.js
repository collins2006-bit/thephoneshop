import { createRouter, createWebHistory } from 'vue-router'

import Admin from '@/components/Admin.vue'
import Home from '@/components/Home.vue'
import Login from '@/components/Login.vue'
import Orders from '@/components/Orders.vue'
import Products from '@/components/Products.vue'
import ProductDetails from '@/components/ProductDetails.vue'
import Profile from '@/components/Profile.vue'
import SignUp from '@/components/SignUp.vue'
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
  {
    name:'Home',
    path: '/',
    component:Home,
  },

  {
    name:'Login',
    path: '/Login',
    component:Login,
  },

  {
    name:'Admin',
    path: '/Admin',
    component:Admin,
  },

  {
    name:'Orders',
    path: '/Orders',
    component:Orders,
  },

  {
    name:'Products',
    path: '/Products',
    component:Products,
  },

  {
    name:'ProductDetails',
    path: '/ProductDetails',
    component:ProductDetails,
  },

  {
    name:'Profile',
    path: '/Profile',
    component:Profile,
  },

  {
    name:'SignUp ',
    path: '/signup ',
    component:SignUp ,
  },
  ],
})

export default router
