<template>
  <div class="todo-item" :class="{ completed: todo.completed }">
    <div class="todo-left">
      <input 
        type="checkbox" 
        :checked="todo.completed" 
        @change="$emit('toggle', todo.id)" 
      />
      <span>{{ todo.title }}</span>
    </div>
    <button class="delete-btn" @click="$emit('request-delete', todo.id)">
      🗑️
    </button>
  </div>
</template>

<script setup>
defineProps({
  todo: {
    type: Object,
    required: true
  }
});

defineEmits(['toggle', 'request-delete']);
</script>

<style scoped>
.todo-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  border-bottom: 1px solid #eee;
  background: #fff;
}
.todo-left {
  display: flex;
  align-items: center;
  gap: 12px;
}
.completed span {
  text-decoration: line-through;
  color: #888;
}
.delete-btn {
  background: none;
  border: none;
  cursor: pointer;
  font-size: 1.2rem;
  color: #ff4d4f;
  transition: opacity 0.2s;
}
.delete-btn:hover {
  opacity: 0.7;
}
</style>