<template>
  <div class="app-container">
    <RegisterForm />
  </div>
</template>

<script setup>
import RegisterForm from './components/RegisterForm.vue'
</script>

<style>
body {
  font-family: Arial, sans-serif;
  background-color: #f4f7f6;
  margin: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
}

.app-container {
  width: 100%;
  max-width: 500px;
  padding: 20px;
}
</style>