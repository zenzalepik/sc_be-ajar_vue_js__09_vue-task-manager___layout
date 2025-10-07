<template>
  <div class="layout">
    <header class="layout-header">
      <h2>Task Manager</h2>
      <nav>
        <router-link to="/tasks">Tugas</router-link>
        <router-link to="/stats">Statistik</router-link>
        <button @click="logout">Logout</button>
      </nav>
    </header>
    <main class="layout-content">
      <router-view />
    </main>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()

function logout() {
  localStorage.removeItem('token')
  router.push('/login')
}
</script>

<style scoped>
.layout {
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem;
}
.layout-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
}
.layout-header nav {
  display: flex;
  gap: 1rem;
}
.layout-content {
  min-height: 400px;
}
</style>
