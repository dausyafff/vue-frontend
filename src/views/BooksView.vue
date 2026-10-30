<script setup>
import { ref, onMounted } from "vue";
import api from "../api";

const books = ref([]);
const loading = ref(true);
const error = ref(null);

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

onMounted(fetchBooks);
</script>

<template>
  <div style="padding: 2rem">
    <h1>Daftar Buku</h1>

    <p v-if="loading">Memuat...</p>
    <p v-else-if="error">{{ error }}</p>
    <p v-else-if="books.length === 0">Belum ada data buku.</p>

    <table v-else border="1" cellpadding="8">
      <thead>
        <tr>
          <th>No</th>
          <th>Judul</th>
          <th>Penulis</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(book, index) in books" :key="book.id">
          <td>{{ index + 1 }}</td>
          <td>{{ book.title }}</td>
          <td>{{ book.author }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
