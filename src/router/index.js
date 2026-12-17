import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import BooksView from '../views/BooksView.vue'
import BookFormView from '../views/BookFormView.vue'
import LoginView from '../views/LoginView.vue'
import Belajar from '../views/Belajar.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', redirect: '/books' },
    { path: '/login', name: 'login', component: LoginView },
    {
      path: '/books',
      name: 'books',
      component: BooksView,
      meta: { requiresAuth: true },
    },
    {
      path: '/books/create',
      name: 'books.create',
      component: BookFormView,
      meta: { requiresAuth: true },
    },
    {
      path: '/books/:id/edit',
      name: 'books.edit',
      component: BookFormView,
      meta: { requiresAuth: true },
    },
    { path: '/belajar', name: 'belajar', component: Belajar },
  ],
})

router.beforeEach((to) => {
  const auth = useAuthStore()

  if (to.meta.requiresAuth && !auth.isLoggedIn) {
    return { name: 'login' }
  }

  if (to.name === 'login' && auth.isLoggedIn) {
    return { name: 'books' }
  }
})

export default router