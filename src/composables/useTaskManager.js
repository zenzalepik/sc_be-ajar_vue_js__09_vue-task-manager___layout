import { ref, computed, watch, onMounted } from 'vue'
import { isDuplicate } from '../helpers/taskUtils'

export function useTaskManager() {
  const tasks = ref([])
  const editingTask = ref(null)
  const keyword = ref('')
  const sortBy = ref('created')
  const page = ref(1)
  const pageSize = 5

  const filteredTasks = computed(() => {
    let result = tasks.value.filter((task) =>
      task.title.toLowerCase().includes(keyword.value.toLowerCase())
    )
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

  const stats = computed(() => {
    const total = tasks.value.length
    const done = tasks.value.filter((t) => t.done).length
    return { total, done, pending: total - done }
  })

  function addTask(title) {
    if (isDuplicate(tasks.value, title, editingTask.value?.id)) {
      alert("Judul tugas sudah ada.")
      return
    }
    if (editingTask.value) {
      const index = tasks.value.findIndex((t) => t.id === editingTask.value.id)
      tasks.value[index].title = title
      editingTask.value = null
    } else {
      tasks.value.push({ id: Date.now(), title, done: false })
    }
  }

  function editTask(task) {
    editingTask.value = task
  }

  function deleteTask(id) {
    tasks.value = tasks.value.filter((t) => t.id !== id)
  }

  function toggleDone(id) {
    const task = tasks.value.find((t) => t.id === id)
    if (task) task.done = !task.done
  }

  function exportTasks() {
    const dataStr = JSON.stringify(tasks.value, null, 2)
    const blob = new Blob([dataStr], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'tasks.json'
    link.click()
    URL.revokeObjectURL(url)
  }

  watch(tasks, (val) => {
    localStorage.setItem("tasks", JSON.stringify(val))
  }, { deep: true })

  onMounted(() => {
    const saved = localStorage.getItem("tasks")
    if (saved) {
      tasks.value = JSON.parse(saved)
    }
  })

  return {
    tasks, editingTask, keyword, sortBy, page, pageSize,
    filteredTasks, paginatedTasks, stats,
    addTask, editTask, deleteTask, toggleDone, exportTasks
  }
}
