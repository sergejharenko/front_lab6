<template>
  <div class="message-box">
    <h2>Task status has been changed</h2>
    <p>Статус выполнения задачи успешно изменен через Pinia Action.</p>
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
  store.toggleTaskStatus(props.id)
})
</script>

<style scoped>
.message-box { text-align: center; color: #2ecc71; }
</style>