<template>
  <div>
    <h1>Просмотр задачи #{{ id }}</h1>
    <div v-if="task">
      <h2>{{ task.title }}</h2>
      <p>Статус: <strong>{{ task.completed ? 'Выполнена' : 'В процессе' }}</strong></p>
    </div>
    <div v-else>
      <p>Задача с таким ID не найдена.</p>
    </div>
    <router-link to="/">← Вернуться к списку</router-link>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useTodoStore } from '../stores/todoStore'

const props = defineProps(['id'])
const store = useTodoStore()
const task = ref(null)

onMounted(() => {
  store.loadTasks()
  task.value = store.tasks.find(t => t.id === parseInt(props.id))
})
</script>