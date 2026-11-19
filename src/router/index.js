import { createRouter, createWebHistory } from 'vue-router'
import BooksView from '../views/BooksView.vue'
import Belajar from '@/views/Belajar.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', redirect: '/books' },
    { path: '/belajar', name: 'belajar', component: Belajar },
    { path: '/books', name: 'books', component: BooksView },
  ],
})

export default router