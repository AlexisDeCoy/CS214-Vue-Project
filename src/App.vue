<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
    <nav class="flex justify-around h-14">
      <RouterLink to="/">Home</RouterLink>
      <RouterLink to="/songs">Songs</RouterLink>
      <RouterLink to="/users">Users</RouterLink>
      <RouterLink to="/recommendations">Recommendations</RouterLink>
    </nav>
    <RouterView />
</template>

<style scoped>
nav {
  width: 100vw;
  position: fixed;
  top: 0;
  left: 0;
  font-size: 1rem;
  text-align: center;
  padding: 1rem 0;
}
</style>
