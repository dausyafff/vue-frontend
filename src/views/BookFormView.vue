<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import api from '../api'

const route = useRoute()
const router = useRouter()

// Ada id di URL = mode edit
const bookId = route.params.id
const isEdit = computed(() => !!bookId)

const form = reactive({
  title: '',
  author: '',
  year: ''
})

const errors = ref({})
const loading = ref(false)
const generalError = ref('')

// Mode edit: isi form dengan data lama
onMounted(async () => {
  if (!isEdit.value) return

  try {
    const response = await api.get(`/books/${bookId}`)
    form.title = response.data.title
    form.author = response.data.author
    form.year = response.data.year
  } catch (e) {
    generalError.value = 'Gagal mengambil data buku'
  }
})

async function handleSubmit() {
  loading.value = true
  errors.value = {}
  generalError.value = ''

  try {
    if (isEdit.value) {
      await api.put(`/books/${bookId}`, form)
    } else {
      await api.post('/books', form)
    }
    router.push({ name: 'books' })
  } catch (e) {
    if (e.response?.status === 422) {
      errors.value = e.response.data.errors
    } else {
      generalError.value = e.response?.data?.message || e.message
    }
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div style="padding: 2rem; max-width: 420px">
    <h1>{{ isEdit ? 'Edit Buku' : 'Tambah Buku' }}</h1>

    <p v-if="generalError" style="color: red">{{ generalError }}</p>

    <form @submit.prevent="handleSubmit">
      <p>
        <label>Judul</label><br />
        <input v-model="form.title" type="text" style="width: 100%" />
        <small v-if="errors.title" style="color: red">{{ errors.title[0] }}</small>
      </p>

      <p>
        <label>Penulis</label><br />
        <input v-model="form.author" type="text" style="width: 100%" />
        <small v-if="errors.author" style="color: red">{{ errors.author[0] }}</small>
      </p>
      <p>
        <label>Tahun</label><br />
        <input v-model="form.year" type="number" style="width: 100%" />
        <small v-if="errors.year" style="color: red">{{ errors.year[0] }}</small>
      </p>

      <button type="submit" :disabled="loading">
        {{ loading ? 'Menyimpan...' : 'Simpan' }}
      </button>
      <RouterLink :to="{ name: 'books' }" style="margin-left: 1rem">Batal</RouterLink>
    </form>
  </div>
</template>