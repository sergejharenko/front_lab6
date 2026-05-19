<template>
  <div>
    <h1>Добавить новую задачу</h1>
    <form @submit.prevent="handleAddTask">
      <input 
        v-model="title" 
        type="text" 
        placeholder="Введите название задачи..." 
        required 
      />
      <button type="submit">Сохранить</button>
    </form>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useTodoStore } from '../stores/todoStore'

const title = ref('')
const router = useRouter()
const store = useTodoStore()

const handleAddTask = () => {
  store.addTask(title.value)
  router.push('/')
}
</script>

<style scoped>
input { width: 70%; padding: 10px; font-size: 16px; margin-right: 10px; }
button { padding: 10px 15px; font-size: 16px; background: #42b883; color: white; border: none; cursor: pointer; }
</style>