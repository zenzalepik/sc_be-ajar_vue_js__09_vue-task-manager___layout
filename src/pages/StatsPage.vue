<template>
  <div class="stats-page">
    <h2>Statistik Tugas</h2>

    <div class="stats-summary">
      <p>Total tugas: {{ stats.total }}</p>
      <p>Selesai: {{ stats.done }}</p>
      <p>Belum selesai: {{ stats.pending }}</p>
      <p>Persentase selesai: {{ percentDone }}%</p>
    </div>

    <div class="stats-bar">
      <div class="bar done" :style="{ width: percentDone + '%' }">Selesai</div>
      <div class="bar pending" :style="{ width: percentPending + '%' }">Belum</div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useTaskManager } from '../composables/useTaskManager'

const { tasks } = useTaskManager()

const stats = computed(() => {
  const total = tasks.value.length
  const done = tasks.value.filter((t) => t.done).length
  const pending = total - done
  return { total, done, pending }
})

const percentDone = computed(() =>
  stats.value.total ? Math.round((stats.value.done / stats.value.total) * 100) : 0
)

const percentPending = computed(() =>
  stats.value.total ? 100 - percentDone.value : 0
)
</script>

<style scoped>
.stats-page {
  max-width: 600px;
  margin: 0 auto;
  padding: 2rem;
}
.stats-summary p {
  margin: 0.5rem 0;
}
.stats-bar {
  display: flex;
  height: 30px;
  margin-top: 1rem;
  background-color: #eee;
  border-radius: 4px;
  overflow: hidden;
}
.bar {
  height: 100%;
  text-align: center;
  line-height: 30px;
  color: white;
  font-weight: bold;
}
.bar.done {
  background-color: #4caf50;
}
.bar.pending {
  background-color: #f44336;
}
</style>
