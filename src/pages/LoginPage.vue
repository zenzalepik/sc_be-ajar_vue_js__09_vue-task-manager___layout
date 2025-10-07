<template>
  <div class="flex flex-col gap-3">
    <h2>Login</h2>
    <input v-model="username" placeholder="Username" />
    <input v-model="password" type="password" placeholder="Password" />
    <button @click="login">Masuk</button>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const username = ref('')
const password = ref('')
const router = useRouter()

function login() {
  if (username.value && password.value) {
    localStorage.setItem('token', 'dummy-token')
    router.push('/tasks')
  } else {
    alert('Username dan password wajib diisi')
  }
}
</script>
