<template>
  <div class="todo-container">
    <h2>ToDo List</h2>
    
    <form @submit.prevent="addTodo" class="todo-form">
      <input 
        v-model="newTodoTitle" 
        type="text" 
        placeholder="New Task" 
        required 
      />
      <button type="submit" :disabled="isLoading">Add</button>
    </form>

    <div v-if="isLoading" class="loader">Синхронизация с API...</div>

    <div class="todo-list">
      <TodoItem 
        v-for="todo in todos" 
        :key="todo.id" 
        :todo="todo"
        @toggle="toggleTodoStatus"
        @request-delete="openDeleteConfirmation"
      />
      <p v-if="todos.length === 0" class="empty-msg">Список задач пуст</p>
    </div>

    <Popup :is-open="isPopupOpen" @close="closePopup">
      <div class="confirm-popup">
        <div class="warning-icon">!</div>
        <h3>Delete?</h3>
        <p>Please ensure and then confirm!</p>
        <div class="popup-actions">
          <button class="btn-cancel" @click="closePopup">No, cancel!</button>
          <button class="btn-confirm" @click="confirmDelete">Yes, delete it!</button>
        </div>
      </div>
    </Popup>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue';
import axios from 'axios';
import TodoItem from './TodoItem.vue';
import Popup from './Popup.vue';

const API_URL = 'https://jsonplaceholder.typicode.com/todos';
const USER_ID = 1;

const todos = ref([]);
const newTodoTitle = ref('');
const isLoading = ref(false);

const isPopupOpen = ref(false);
const todoIdToDelete = ref(null);

onMounted(async () => {
  const localData = localStorage.getItem('vue_todos');
  if (localData) {
    todos.value = JSON.parse(localData);
  } else {
    try {
      isLoading.value = true;
      const response = await axios.get(`${API_URL}?userId=${USER_ID}&_limit=5`);
      todos.value = response.data;
    } catch (error) {
      console.error('Ошибка при первоначальной загрузке с API:', error);
    } finally {
      isLoading.value = false;
    }
  }
});

watch(todos, (newTodos) => {
  localStorage.setItem('vue_todos', JSON.stringify(newTodos));
}, { deep: true });

const addTodo = async () => {
  if (!newTodoTitle.value.trim()) return;

  const newTodoPayload = {
    title: newTodoTitle.value,
    completed: false,
    userId: USER_ID
  };

  try {
    isLoading.value = true;
    const response = await axios.post(API_URL, newTodoPayload);
    
    const finalTodo = { ...response.data, id: Date.now() };
    
    todos.value.unshift(finalTodo);
    newTodoTitle.value = '';
  } catch (error) {
    alert('Не удалось добавить задачу через API');
  } finally {
    isLoading.value = false;
  }
};

const toggleTodoStatus = async (id) => {
  const todo = todos.value.find(t => t.id === id);
  if (!todo) return;

  const originalStatus = todo.completed;
  try {
    isLoading.value = true;
    if (id < 200) {
      await axios.patch(`${API_URL}/${id}`, { completed: !originalStatus });
    }
    
    todo.completed = !originalStatus;
  } catch (error) {
    alert('Ошибка обновления статуса на сервере');
  } finally {
    isLoading.value = false;
  }
};

const openDeleteConfirmation = (id) => {
  todoIdToDelete.value = id;
  isPopupOpen.value = true;
};

const closePopup = () => {
  isPopupOpen.value = false;
  todoIdToDelete.value = null;
};

const confirmDelete = async () => {
  const id = todoIdToDelete.value;
  try {
    isLoading.value = true;
    
    if (id < 200) {
      await axios.delete(`${API_URL}/${id}`);
    }

    todos.value = todos.value.filter(t => t.id !== id);
    closePopup();
  } catch (error) {
    alert('Ошибка удаления на сервере');
  } finally {
    isLoading.value = false;
  }
};
</script>

<style scoped>
.todo-container {
  max-width: 500px;
  margin: 40px auto;
  padding: 20px;
  background: #f9f9f9;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.06);
  font-family: Arial, sans-serif;
}
h2 { text-align: center; color: #333; }
.todo-form { display: flex; gap: 10px; margin-bottom: 20px; }
.todo-form input {
  flex: 1; padding: 10px; border: 1px solid #ccc; border-radius: 4px;
}
.todo-form button {
  padding: 10px 20px; background: #1890ff; color: white; border: none; border-radius: 4px; cursor: pointer;
}
.todo-form button:disabled { background: #bfbfbf; }
.loader { text-align: center; color: #1890ff; font-size: 0.9rem; margin-bottom: 10px; }
.todo-list { border: 1px solid #e8e8e8; border-radius: 4px; overflow: hidden; }
.empty-msg { text-align: center; padding: 20px; color: #999; }

.warning-icon {
  width: 50px; height: 50px; border: 3px solid #faad14; border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  font-size: 24px; color: #faad14; margin: 0 auto 16px; font-weight: bold;
}
.confirm-popup h3 { margin: 0 0 8px 0; font-size: 22px; color: #333; }
.confirm-popup p { color: #666; margin-bottom: 24px; }
.popup-actions { display: flex; justify-content: center; gap: 12px; }
.btn-cancel {
  background: #bfbfbf; color: white; border: none; padding: 10px 16px; border-radius: 4px; cursor: pointer;
}
.btn-confirm {
  background: #1890ff; color: white; border: none; padding: 10px 16px; border-radius: 4px; cursor: pointer;
}
</style>