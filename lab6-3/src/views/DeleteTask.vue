<template>
  <div class="message-box">
    <h2>Task deleted</h2>
    <p>Задача успешно удалена из LocalStorage.</p>
    <router-link to="/">Перейти к списку задач</router-link>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'

const props = defineProps(['id'])

onMounted(() => {
  let tasks = JSON.parse(localStorage.getItem('tasks') || '[]')
  tasks = tasks.filter(t => t.id !== parseInt(props.id))
  localStorage.setItem('tasks', JSON.stringify(tasks))
})
</script>

<style scoped>
.message-box { text-align: center; color: #e74c3c; }
</style>