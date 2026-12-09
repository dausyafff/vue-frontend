import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import BooksView from '../views/BooksView.vue'
import LoginView from '../views/LoginView.vue'
import BelajarView from '../views/BelajarView.vue'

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
    { path: '/belajar', name: 'belajar', component: BelajarView },
  ],
})

router.beforeEach((to) => {
  const auth = useAuthStore()

  // Halaman butuh login, tapi belum login → ke /login
  if (to.meta.requiresAuth && !auth.isLoggedIn) {
    return { name: 'login' }
  }

  // Sudah login tapi buka /login → ke /books
  if (to.name === 'login' && auth.isLoggedIn) {
    return { name: 'books' }
  }
})

export default router