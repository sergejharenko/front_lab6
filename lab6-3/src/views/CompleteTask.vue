<template>
  <div class="message-box">
    <h2>Task status has been changed</h2>
    <p>Статус выполнения задачи успешно изменен.</p>
    <router-link to="/">Перейти к списку задач</router-link>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'

const props = defineProps(['id'])

onMounted(() => {
  const tasks = JSON.parse(localStorage.getItem('tasks') || '[]')
  const task = tasks.find(t => t.id === parseInt(props.id))
  
  if (task) {
    task.completed = !task.completed
    localStorage.setItem('tasks', JSON.stringify(tasks))
  }
})
</script>

<style scoped>
.message-box { text-align: center; color: #2ecc71; }
</style>