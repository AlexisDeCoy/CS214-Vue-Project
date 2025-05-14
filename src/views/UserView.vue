<script setup>
import { inject, ref, watchEffect } from 'vue';
import { useRoute } from 'vue-router';
import UserSidebar from '@/components/UserSidebar.vue';
import ReviewGraphic from '@/components/ReviewGraphic.vue';

const route = useRoute()
const data = inject("data")
let user, reviews, predictions, similarities

const scoreColor = ["#b91c1c", "#f97316", "#eab308", "#15803d", "#2563eb"]
const view = ref('reviews')

watchEffect(() => {
  user = ref(data.users[route.params.id])
  reviews = Object.values(user.value.reviews).sort((rev1, rev2) => rev1.song.name.localeCompare(rev2.song.name))
  predictions = Object.values(user.value.predictions).sort((rev1, rev2) => rev1.song.name.localeCompare(rev2.song.name))
  similarities = Object.values(user.value.similarities).sort((sim1, sim2) => sim1.distance - sim2.distance)

  user.viewCount++
})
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
        <div class="page-tabs text-4xl">
          <div :class="{ active: view == 'reviews', tab: true }" @click="view = 'reviews'">Reviews</div>
          <div :class="{ active: view == 'predictions', tab: true }" @click="view = 'predictions'">Predictions
          </div>
          <div :class="{ active: view == 'similar', tab: true }" @click="view = 'similar'">Similar Users</div>
        </div>
        <div class="w-full rounded-bl-2xl rounded-r-2xl bg-dark">
          <template v-if="view == 'reviews'">
            <div class="w-full rounded-bl-2xl rounded-r-2xl bg-dark p-4 grid grid-cols-2 gap-4">
              <RouterLink :to="`/songs/${review.song.id}`" v-for="review in reviews" :key="review"
                class="overflow-hidden h-24 grid grid-cols-[1fr_5fr] items-center gap-4 rounded-2xl p-4 hover:scale-125 origin-right transition duration-500"
                :style="{ background: scoreColor[review.score - 1] }">
                <div class="text-6xl font-bold"> {{ review.score }}</div>
                <div class="text-2xl text-right line-clamp-2 overflow-hidden text-ellipsis"> {{ review.song.name }}
                </div>
              </RouterLink>
            </div>
          </template>
          <template v-if="view == 'predictions'">
            <div class="w-full rounded-bl-2xl rounded-r-2xl bg-dark p-4 grid grid-cols-2 gap-4">
              <RouterLink :to="`/songs/${prediction.song.id}`" v-for="prediction in predictions" :key="prediction"
                class="overflow-hidden h-24 grid grid-cols-[1fr_5fr] items-center gap-4 rounded-2xl p-4 hover:scale-125 origin-right transition duration-500"
                :style="{ background: scoreColor[prediction.score - 1] }">
                <div class="text-6xl font-bold"> {{ prediction.score }}</div>
                <div class="text-2xl text-right line-clamp-2 text-ellipsis"> {{ prediction.song.name }}</div>
              </RouterLink>
            </div>
          </template>
          <template v-if="view == 'similar'">
            <div class="three-row header">
              <div class="text-4xl">Username</div>
              <div class="text-4xl text-center">Shared Songs</div>
              <div class="text-4xl text-right">Distance</div>
            </div>
            <div v-for="sim in similarities" :key="sim" class="three-row last:rounded-b-2xl even:!bg-dark-alt">
              <template v-if="user == sim.user1">
                <RouterLink :to="`/users/${sim.user2.username}`" class="hover-item text-2xl">
                  {{ sim.user2.username }}
                </RouterLink>
              </template>
              <template v-if="user == sim.user2">
                <RouterLink :to="`/users/${sim.user1.username}`" class="hover-item text-2xl">
                  {{ sim.user1.username }}
                </RouterLink>
              </template>
              <div class="text-6xl font-bold text-center"> {{ sim.sharedSongKeys.length }}</div>
              <div class="text-6xl font-bold text-right"> {{ sim.distance.toFixed(2) }}</div>
            </div>
          </template>
        </div>
      </div>
    </div>
  </div>
</template>