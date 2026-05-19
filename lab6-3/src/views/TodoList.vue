<template>
  <div>
    <h1>Список задач</h1>
    <div v-if="tasks.length === 0">Задач пока нет.</div>
    <ul class="task-list" v-else>
      <li v-for="task in tasks" :key="task.id" class="task-item">
        <span :class="{ completed: task.completed }">
          <strong>[{{ task.id }}]</strong> 
          <router-link :to="'/task/' + task.id">{{ task.title }}</router-link>
        </span>
        <div class="actions">
          <router-link :to="`/task/${task.id}/complete`" class="btn-status">
            {{ task.completed ? '❌ Деактивировать' : '✅ Выполнить' }}
          </router-link>
          <router-link :to="`/task/${task.id}/delete`" class="btn-delete">Удалить</router-link>
        </div>
      </li>
    </ul>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const tasks = ref([])

onMounted(() => {
  tasks.value = JSON.parse(localStorage.getItem('tasks') || '[]')
})
</script>

<style scoped>
.task-list {
  list-style: none;
  padding: 0;
}
.task-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px;
  border-bottom: 1px solid #eee;
}
.completed {
  text-decoration: line-through;
  color: #888;
}
.actions a {
  margin-left: 10px;
  text-decoration: none;
  font-size: 14px;
}
.btn-delete { color: #e74c3c; }
.btn-status { color: #3498db; }
</style>