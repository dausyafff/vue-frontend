<script setup>

import { ref } from 'vue';
import { useRouter } from 'vue-router';
import {useAuthStore} from '@/stores/auth';

const auth = useAuthStore();
const router = useRouter();

const email = ref('');
const password = ref('');
const loading = ref(false);
const errorMessage = ref('');

async function handleLogin() {
  loading.value = true
  errorMessage.value = ''

  try {
    await auth.login(email.value, password.value)
    console.log('isLoggedIn:', auth.isLoggedIn)
    const result = await router.push({ name: 'books' })
    console.log('hasil navigasi:', result)
  } catch (e) {
    console.error('ERROR LOGIN:', e)
    errorMessage.value = e.response?.data?.message || e.message
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div style="padding: 2rem; max-width: 360px">
    <h1>Login</h1>

    <form @submit.prevent="handleLogin">
      <p>
        <label>Email</label><br />
        <input v-model="email" type="email" required style="width: 100%" />
      </p>
      <p>
        <label>Password</label><br />
        <input v-model="password" type="password" required style="width: 100%" />
      </p>

      <p v-if="errorMessage" style="color: red">{{ errorMessage }}</p>

      <button type="submit" :disabled="loading">
        {{ loading ? 'Memproses...' : 'Masuk' }}
      </button>
    </form>
  </div>
</template>