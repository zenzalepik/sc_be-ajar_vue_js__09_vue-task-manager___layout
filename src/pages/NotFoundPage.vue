<template>
  <div class="not-found">
    <h2>404 - Halaman tidak ditemukan</h2>
    <p>Maaf, halaman yang kamu cari tidak tersedia.</p>
    <router-link to="/tasks">Kembali ke halaman tugas</router-link>
  </div>
</template>

<script setup>
// Tidak perlu script tambahan
</script>

<style scoped>
.not-found {
  text-align: center;
  margin-top: 100px;
}
</style>
