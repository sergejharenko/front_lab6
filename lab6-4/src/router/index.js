import { createRouter, createWebHistory } from 'vue-router'
import TodoList from '../views/TodoList.vue'
import AddTask from '../views/AddTask.vue'
import TaskDetail from '../views/TaskDetail.vue'
import DeleteTask from '../views/DeleteTask.vue'
import CompleteTask from '../views/CompleteTask.vue'
import About from '../views/About.vue'

const routes = [
  { path: '/', component: TodoList },
  { path: '/add', component: AddTask },
  { path: '/task/:id', component: TaskDetail, props: true },
  { path: '/task/:id/delete', component: DeleteTask, props: true },
  { path: '/task/:id/complete', component: CompleteTask, props: true },
  { path: '/about', component: About }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router