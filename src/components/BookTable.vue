<script setup>
defineProps({
  books: { type: Array, required: true },
})

const emit = defineEmits(['delete'])
</script>

<template>
  <table border="1" cellpadding="8">
    <thead>
      <tr>
        <th>No</th>
        <th>Judul</th>
        <th>Penulis</th>
        <th>Aksi</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="(book, index) in books" :key="book.id">
        <td>{{ index + 1 }}</td>
        <td>{{ book.title }}</td>
        <td>{{ book.author }}</td>
        <td>
          <RouterLink :to="{ name: 'books.edit', params: { id: book.id } }">Edit</RouterLink>
          <button @click="emit('delete', book)" style="margin-left: 0.5rem">Hapus</button>
        </td>
      </tr>
    </tbody>
  </table>
</template>