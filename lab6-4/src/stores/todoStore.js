import { defineStore } from 'pinia'

export const useTodoStore = defineStore('todo', {
  state: () => ({
    tasks: []
  }),

  actions: {
    loadTasks() {
      this.tasks = JSON.parse(localStorage.getItem('tasks') || '[]')
    },

    saveToLocalStorage() {
      localStorage.setItem('tasks', JSON.stringify(this.tasks))
    },

    addTask(title) {
      const nextId = this.tasks.length > 0 ? Math.max(...this.tasks.map(t => t.id)) + 1 : 1
      const newTask = {
        id: nextId,
        title,
        completed: false
      }
      this.tasks.push(newTask)
      this.saveToLocalStorage()
    },

    toggleTaskStatus(id) {
      const task = this.tasks.find(t => t.id === parseInt(id))
      if (task) {
        task.completed = !task.completed
        this.saveToLocalStorage()
      }
    },

    deleteTask(id) {
      this.tasks = this.tasks.filter(t => t.id !== parseInt(id))
      this.saveToLocalStorage()
    }
  }
})