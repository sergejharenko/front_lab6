<template>
  <div class="message-box">
    <h2>Task deleted</h2>
    <p>Задача успешно удалена через Pinia Action.</p>
    <router-link to="/">Перейти к списку задач</router-link>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useTodoStore } from '../stores/todoStore'

const props = defineProps(['id'])
const store = useTodoStore()

onMounted(() => {
  store.loadTasks()
  store.deleteTask(props.id)
})
</script>

<style scoped>
.message-box { text-align: center; color: #e74c3c; }
</style>