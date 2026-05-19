<template>
  <div>
    <h1>Добавить новую задачу</h1>
    <form @submit.prevent="addTask">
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

const title = ref('')
const router = useRouter()

const addTask = () => {
  const tasks = JSON.parse(localStorage.getItem('tasks') || '[]')
  
  const nextId = tasks.length > 0 ? Math.max(...tasks.map(t => t.id)) + 1 : 1

  const newTask = {
    id: nextId,
    title: title.value,
    completed: false
  }

  tasks.push(newTask)
  localStorage.setItem('tasks', JSON.stringify(tasks))
  
  router.push('/')
}
</script>

<style scoped>
input {
  width: 70%;
  padding: 10px;
  font-size: 16px;
  margin-right: 10px;
}
button {
  padding: 10px 15px;
  font-size: 16px;
  background: #42b883;
  color: white;
  border: none;
  cursor: pointer;
}
</style>