<script setup>
import { inject, ref } from 'vue';
import { useRoute } from 'vue-router';
import UserSidebar from '@/components/UserSidebar.vue';
import ReviewGraphic from '@/components/ReviewGraphic.vue';

const route = useRoute()
const data = inject("data")
const user = data.users[route.params.id]
const reviews = Object.values(user.reviews)
const predictions = Object.values(user.predictions)
const scoreColor = ["#b91c1c", "#f97316", "#eab308", "#15803d", "#2563eb"]
const view = ref('reviews')

user.viewCount++
</script>

<template>
  <div class="flex gap-12 justify-between ">
    <div class="flex-1 flex flex-col gap-4">
      <UserSidebar :user="user" />
    </div>
    <div class="flex-2 flex flex-col gap-4">
      <div class="w-full rounded-2xl flex flex-col gap-2 pr-4 pt-1 pb-2">
        <div class=" text-6xl font-header ">{{ user.username }}</div>
        <div class="flex flex-col">
          <div class="text-2xl text-accent"> Favorite Song: </div>
          <RouterLink :to="`/songs/${user.favSong.id}`" class="hover-item text-2xl">{{
            user.favSong.name }}</RouterLink>
        </div>
      </div>
      <ReviewGraphic :item="user" />
      <div class="w-full">
        <div class="page-tabs">
          <div class="text-4xl relative">
            <div :class="{ active: view == 'reviews', tab: true }" @click="view = 'reviews'">Reviews</div>
            <div :class="{ active: view == 'predictions', tab: true, second: true }" @click="view = 'predictions'">Predictions
            </div>
          </div>
        </div>
        <div class="w-full rounded-bl-2xl rounded-r-2xl bg-dark p-4 grid grid-cols-2 gap-4">
          <template v-if="view == 'reviews'">
            <RouterLink :to="`/songs/${review.song.id}`" v-for="review in reviews" :key="review"
              class="overflow-hidden h-24 grid grid-cols-[1fr_5fr] items-center gap-4 rounded-2xl p-4 hover:scale-125 origin-right transition duration-500"
              :style="{ background: scoreColor[review.score - 1] }">
              <div class="text-6xl font-bold"> {{ review.score }}</div>
              <div class="text-2xl text-right line-clamp-2 overflow-hidden text-ellipsis"> {{ review.song.name }}</div>
            </RouterLink>
          </template>
          <template v-if="view == 'predictions'">
            <RouterLink :to="`/songs/${prediction.song.id}`" v-for="prediction in predictions" :key="prediction"
              class="overflow-hidden h-24 grid grid-cols-[1fr_5fr] items-center gap-4 rounded-2xl p-4 hover:scale-125 origin-right transition duration-500"
              :style="{ background: scoreColor[prediction.score - 1] }">
              <div class="text-6xl font-bold"> {{ prediction.score }}</div>
              <div class="text-2xl text-right line-clamp-2 text-ellipsis"> {{ prediction.song.name }}</div>
            </RouterLink>
          </template>
        </div>
      </div>
    </div>
  </div>
</template>