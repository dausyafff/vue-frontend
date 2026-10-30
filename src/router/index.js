import { createRouter, createWebHistory } from 'vue-router'
import BooksView from '../views/BooksView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', redirect: '/books' },
    { path: '/books', name: 'books', component: BooksView },
  ],
})

export default router