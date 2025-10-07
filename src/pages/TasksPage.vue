<template>
  <main>
    <button @click="logout">Logout</button>

    <h1>Task Manager</h1>

    <TaskForm :initial="editingTask?.title" @add="addTask" />
    <button v-if="editingTask" @click="editingTask = null">Batal Edit</button>

    <hr />
    <SearchBar
      :keyword="keyword"
      :sortBy="sortBy"
      @update:keyword="keyword = $event"
      @update:sortBy="sortBy = $event"
    />
    <select v-model="localStatus">
      <option value="all">Semua</option>
      <option value="done">Selesai</option>
      <option value="pending">Belum selesai</option>
    </select>

    <hr />
    <p>
      Total: {{ stats.total }} | Selesai: {{ stats.done }} | Belum:
      {{ stats.pending }}
    </p>
    <button @click="page--" :disabled="page === 1">Sebelumnya</button>
    <button @click="page++" :disabled="page * pageSize >= filteredTasks.length">
      Berikutnya
    </button>
    <button @click="exportTasks">Export JSON</button>

    <TaskList
      :tasks="paginatedTasks"
      :editingId="editingTask?.id"
      @edit="editTask"
      @delete="deleteTask"
      @toggle="toggleDone"
    />
  </main>
</template>

<script setup>
import { ref } from 'vue'
import TaskForm from '../components/TaskForm.vue'
import TaskList from '../components/TaskList.vue'
import SearchBar from '../components/SearchBar.vue'
import { useTaskManager } from '../composables/useTaskManager'

import { useRouter } from 'vue-router'
const router = useRouter()

const localStatus = ref('all')

const {
  tasks, editingTask, keyword, sortBy, page, pageSize,
  stats, exportTasks,
  addTask, editTask, deleteTask, toggleDone
} = useTaskManager()

import { computed } from 'vue'

const filteredTasks = computed(() => {
  let result = tasks.value.filter((task) =>
    task.title.toLowerCase().includes(keyword.value.toLowerCase())
  )

  if (localStatus.value === 'done') {
    result = result.filter((task) => task.done)
  } else if (localStatus.value === 'pending') {
    result = result.filter((task) => !task.done)
  }

  if (sortBy.value === 'title') {
    result.sort((a, b) => a.title.localeCompare(b.title))
  } else {
    result.sort((a, b) => a.id - b.id)
  }

  return result
})

const paginatedTasks = computed(() => {
  const start = (page.value - 1) * pageSize
  return filteredTasks.value.slice(start, start + pageSize)
})


function logout() {
  localStorage.removeItem('token')
  router.push('/login')
}

</script>
