<script setup>
import { ref, onMounted, computed } from "vue";
import { useRouter } from "vue-router";
import { useAuthStore } from "../stores/auth";
import BookTable from "../components/BookTable.vue";
import api from "../api";

const books = ref([]);
const loading = ref(true);
const error = ref(null);
const keyword = ref("");

const auth = useAuthStore();
const router = useRouter();

async function handleLogout(){
  await auth.logout()
  router.push({name: "login"
  })
}

async function fetchBooks() {
  try {
    const response = await api.get("/books");
    books.value = response.data;
  } catch (e) {
    error.value = "Gagal mengambil data buku";
  } finally {
    loading.value = false;
  }
}
async function deleteBook(book) {
  if (!confirm(`Hapus buku "${book.title}"?`)) return

  try {
    await api.delete(`/books/${book.id}`)
    // Buang dari daftar lokal, tanpa request ulang
    books.value = books.value.filter((b) => b.id !== book.id)
  } catch (e) {
    alert('Gagal menghapus buku')
  }
}
const filteredBooks = computed(() => {
  const q = keyword.value.trim().toLowerCase()
  if (q === '') return books.value

  return books.value.filter(
    (book) =>
      (book.title ?? '').toLowerCase().includes(q) ||
      (book.author ?? '').toLowerCase().includes(q)
  )
})

onMounted(fetchBooks);
</script>

<template>
  <div style="padding: 2rem">
    <h1>Daftar Buku</h1>
    <p>
      Login sebagai <strong>{{ auth.user?.name }}</strong>
      <button @click="handleLogout" style="margin-left: 1rem">Logout</button>
    </p>

    <input type="text"
      v-model="keyword"
      placeholder="Cari buku berdasarkan judul atau penulis"
    />
    <p>
      <RouterLink :to="{ name: 'books.create' }">+ Tambah Buku</RouterLink>
    </p>

    <p>Menampilkan {{ filteredBooks.length }} buku</p>

    <p v-if="loading">Memuat...</p>
    <p v-else-if="error">{{ error }}</p>
    <p v-else-if="filteredBooks.length === 0">Belum ada data buku.</p>

    <BookTable v-else :books="filteredBooks" @delete="deleteBook" />

  </div>
</template>
