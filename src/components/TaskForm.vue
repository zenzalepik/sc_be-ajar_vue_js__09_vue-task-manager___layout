<!-- src/components/TaskForm.vue -->
<template>
  <p v-if="props.initial">Sedang mengedit: {{ props.initial }}</p>

  <form @submit.prevent="handleSubmit">
    <input  ref="inputRef" v-model="newTask" placeholder="Tulis tugas baru..." />
    <button type="submit" :disabled="!newTask.trim()">
      {{ props.initial ? "Simpan" : "Tambah" }}
    </button>

    <p v-if="error" class="error">{{ error }}</p>
  </form>
</template>

<script setup>
import { ref, watch,nextTick  } from "vue";

const props = defineProps({ initial: String });

const newTask = ref("");
const error = ref("");
const inputRef = ref(null)

const emit = defineEmits(["add"]);

watch(() => props.initial, async (val) => {
  newTask.value = val || ''
  await nextTick()
  inputRef.value?.focus()
})

function handleSubmit() {
  if (!newTask.value.trim()) {
    error.value = "Tugas tidak boleh kosong";
    return;
  }
  emit("add", newTask.value.trim());
  newTask.value = "";
  error.value = "";
}
</script>

<style scoped>
.error {
  color: red;
  font-size: 0.9em;
}
</style>
