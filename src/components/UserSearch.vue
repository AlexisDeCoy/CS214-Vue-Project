<script setup>
const props = defineProps({ users: Object })
</script>

<template>
  <div class="absolute top-0 left-0 mt-8 w-full rounded-b-2xl rounded-tr-2xl">
    <!-- HEADER -->
    <div class="two-row !grid-cols-2 header">
      <div>User</div>
      <div class="text-right">Favorite Song</div>
    </div>
    <!-- ROW -->
    <div v-for="user in props.users" :key="user" class="two-row !grid-cols-2 even:!bg-dark-alt last:rounded-b-2xl">
      <RouterLink :to="`/users/${user.username}`" class="hover-item text-2xl">{{ user.username }}</RouterLink>
      <RouterLink :to="`/songs/${user.favSong.id}`" class="hover-item text-2xl justify-self-end !origin-right !mr-[calc(calc(var(--spacing)*2)*-1)]">{{ user.favSong.name }}</RouterLink>
      <!-- <div class="text-right line-clamp-2">{{ user.favSong.name }}</div> -->
    </div>
  </div>
</template>