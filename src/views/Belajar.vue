<script setup>
import { ref, computed } from 'vue'

const harga = ref(10000)
const jumlah = ref(1)

const total = computed(() => harga.value * jumlah.value)
</script>

<template>
  <div style="padding: 2rem">
    <h1>Kalkulator Belanja</h1>

    <p>
      Harga:
      <input type="number" v-model="harga" />
    </p>
    <p>
      Jumlah:
      <input type="number" v-model="jumlah" />
    </p>

    <h2>Total: {{ total }}</h2>
  </div>
</template>