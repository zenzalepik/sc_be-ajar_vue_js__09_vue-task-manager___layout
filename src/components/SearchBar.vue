<!-- D:\Github\vue-task-manager\src\components\SearchBar.vue -->
 
<!-- SearchBar.vue -->
<template>
  <div class="search-bar">
    <!-- <<<<<<<<<====== GANTI BAGIAN INI -->
    <!-- Salah: binding langsung ke props (readonly) -->
    <!-- <input :value="keyword" @input="syncKeyword" placeholder="Cari tugas..." /> -->
    <!-- <select :value="sortBy" @change="syncSort"> -->

    <!-- Benar: gunakan computed untuk v-model -->
    <input v-model="localKeyword" placeholder="Cari tugas..." />
    <select v-model="localSortBy">
      <option value="created">Urutkan: Waktu dibuat</option>
      <option value="title">Urutkan: Judul</option>
    </select>
  </div>
</template>

<script setup>
const props = defineProps({
  keyword: String,
  sortBy: String,
})

const emit = defineEmits(['update:keyword', 'update:sortBy'])

/* <<<<<<<<<====== TAMBAHKAN BAGIAN INI */
import { computed } from 'vue'

const localKeyword = computed({
  get: () => props.keyword,
  set: (val) => emit('update:keyword', val)
})

const localSortBy = computed({
  get: () => props.sortBy,
  set: (val) => emit('update:sortBy', val)
})
</script>
