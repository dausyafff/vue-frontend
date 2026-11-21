<script setup>
import { ref, computed } from 'vue'

const harga = ref(10000)
const jumlah = ref(1)
const diskon = ref(0)

const total = computed(() => {
  const subtotal = harga.value * jumlah.value
  return subtotal - (subtotal * diskon.value) / 100
})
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
    <p>
      Diskon:
      <input type="number" v-model="diskon" />
    </p>

    <h2>Total: {{ total }}</h2>
    <h2>Total Setelah Diskon: {{ total / jumlah.value || 0 }}</h2>
  </div>
</template>