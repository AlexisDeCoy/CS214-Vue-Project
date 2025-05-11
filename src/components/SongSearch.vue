<script setup>
const props = defineProps({ songs: Object })
</script>

<template>
  <div class="absolute top-0 left-0 mt-8 w-full rounded-b-2xl rounded-tr-2xl">
    <!-- HEADER -->
    <div class="three-row header">
      <div>Song Title</div>
      <div class="text-center">Album</div>
      <div class="text-right">Artist</div>
    </div>
    <!-- ROW -->
    <div v-for="song in props.songs" :key="song" class="three-row even:!bg-dark-alt last:rounded-b-2xl">
      <RouterLink :to="`/songs/${song.id}`" class="hover-item text-2xl">{{ song.name }}</RouterLink>
      <div class="text-center line-clamp-2">{{ song.album.name }}</div>
      <div class="text-right line-clamp-2">{{ song.artist.name }}</div>
    </div>
  </div>
</template>