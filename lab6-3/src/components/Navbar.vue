<template>
  <nav class="navbar">
    <router-link to="/">Список задач</router-link> | 
    <router-link to="/add">Добавить задачу</router-link> | 
    <router-link to="/about">О нас</router-link>
  </nav>
</template>

<style scoped>
.navbar {
  background: #35495e;
  padding: 15px;
  text-align: center;
  color: white;
}
.navbar a {
  color: #42b883;
  text-decoration: none;
  font-weight: bold;
  margin: 0 10px;
}
.navbar a.router-link-exact-active {
  color: white;
  text-decoration: underline;
}
</style>