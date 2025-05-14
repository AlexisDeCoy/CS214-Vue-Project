<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
    <nav class="flex justify-around h-14 bg-gray-950/90">
      <RouterLink to="/">Home</RouterLink>
      <RouterLink to="/songs">Songs</RouterLink>
      <RouterLink to="/users">Users</RouterLink>
      <RouterLink to="/recommendations">Recommendations</RouterLink>
    </nav>
    <RouterView />
</template>

<style scoped>
nav {
  width: 100%;
  position: fixed;
  top: 0;
  left: 0;
  font-size: 1rem;
  text-align: center;
  padding-top: 1rem;
  z-index: 10;
}
a:hover {
  text-decoration: underline;
}
</style>
