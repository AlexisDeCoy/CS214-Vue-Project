<script setup>
import { inject } from 'vue';
import { useRoute } from 'vue-router';
import SongSidebar from '@/components/SongSidebar.vue';
import ReviewGraphic from '@/components/ReviewGraphic.vue';

const route = useRoute()
const data = inject("data")
const song = data.songs[route.params.id];
const reviews = Object.values(song.reviews).sort((rev1, rev2) => rev1.user.username.localeCompare(rev2.user.username))
const scoreColor = ["#b91c1c", "#f97316", "#eab308", "#15803d", "#2563eb"]

song.viewCount++
</script>

<template>
  <div class="flex gap-12 justify-between ">
    <div class="flex-1 flex flex-col gap-4">
      <SongSidebar :song="song" />
    </div>
    <div class="flex-2 flex flex-col gap-4">
      <div class="w-full rounded-2xl flex flex-col overflow-hidden pr-4 pt-1 pb-3">
        <div class=" text-6xl font-header ">{{ song.name }}</div>
        <div class="text-4xl text-accent"> {{ song.artist.name }} </div>
      </div>
      <ReviewGraphic :item="song" />
      <div class="w-full">
        <div class="page-tabs text-4xl">
          <div class="tab active">Reviews</div>
        </div>
        <div class="w-full rounded-bl-2xl rounded-r-2xl bg-dark p-4 grid grid-cols-2 gap-4">
          <RouterLink :to="`/users/${review.user.username}`" v-for="review in reviews" :key="review"
            class="overflow-hidden h-24 grid grid-cols-[1fr_5fr] items-center gap-4 rounded-2xl p-4 hover:scale-125 origin-right transition duration-500"
            :style="{ background: scoreColor[review.score - 1] }">
            <div class="text-6xl font-bold"> {{ review.score }}</div>
            <div class="text-4xl text-right line-clamp-2 text-ellipsis"> {{ review.user.username }}</div>
          </RouterLink>
        </div>
      </div>
    </div>
  </div>
</template>