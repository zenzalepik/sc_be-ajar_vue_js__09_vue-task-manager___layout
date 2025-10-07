<!-- src/components/TaskList.vue -->
<template>
  <div
    v-for="task in tasks"
    :key="task.id"
    :class="['task-item', task.id === editingId ? 'editing' : '']"
  >
    <label>
      <input
        type="checkbox"
        :checked="task.done"
        @change="emit('toggle', task.id)"
      />
      <span :style="{ textDecoration: task.done ? 'line-through' : 'none' }">
        {{ task.title }}
      </span>
    </label>

    <!-- <label>
    <input type="checkbox" :checked="task.done" @change="emit('toggle', task.id)" />
    <span :style="{ textDecoration: task.done ? 'line-through' : 'none' }">
      {{ task.title }}
    </span>
  </label> -->
    <button @click="emit('edit', task)">Edit</button>
    <button @click="emit('delete', task.id)">Hapus</button>
  </div>
</template>

<script setup>
defineProps({
  tasks: Array,
  editingId: Number,
});
const emit = defineEmits(["edit", "delete"]);
</script>

<style scoped>
.task-item {
  padding: 8px;
  border-bottom: 1px solid #ccc;
}
button {
  margin-right: 8px;
}
.editing {
  background-color: #f0f8ff;
  border-left: 4px solid #42b883;
  color: black;
}

.editing button {
  display: none;
}
</style>
