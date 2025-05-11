<script setup>
import { ref } from 'vue'
import { useSongSort } from '@/models/SongSort'
import { RouterLink } from 'vue-router'

const sort = ref({ type: "reviewMean", reversed: false })
const { sortedSongs } = useSongSort(sort)
</script>

<template>
  <div class="w-[45%] rounded-2xl">
    <!-- LABEL & SORT SELECT -->
    <div class="flex w-full mb-1">
      <div class="flex bg-dark justify-between items-center font-header px-4 rounded-tl-2xl">
        <label for="searchBy" class="text-2xl">Songs</label>
      </div>
      <select id="searchBy" class="text-accent bg-white text-2xl font-header px-4 rounded-tr-2xl" v-model="sort">
        <option class="text-2xl" :value="{ type: 'reviewMean', reversed: false }">High Avg.</option>
        <option class="text-2xl" :value="{ type: 'reviewMean', reversed: true }">Low Avg.</option>
        <option class="text-2xl" :value="{ type: 'reviewCount', reversed: false }">Reviews</option>
        <option class="text-2xl" :value="{ type: 'viewCount', reversed: false }">Views</option>
        <option class="text-2xl" :value="{ type: 'release', reversed: false }">Newest</option>
        <option class="text-2xl" :value="{ type: 'release', reversed: true }">Oldest</option>
      </select>
    </div>
    <!-- CONTAINER -->
    <div>
      <!-- HEADER -->
      <div class="two-row header has-label">
        <div>Name</div>
        <div v-if="sort.type.includes('Mean')" class="text-right">Score</div>
        <div v-if="sort.type == 'reviewCount'" class="text-right">Reviews</div>
        <div v-if="sort.type == 'viewCount'" class="text-right">Views</div>
        <div v-if="sort.type.includes('release')" class="text-right">Release Date</div>
      </div>
      <!-- ROW -->
      <div v-for="song in sortedSongs.slice(0, 5)" :key="song"
        class="two-row even:!bg-dark-alt last:rounded-b-2xl">
        <RouterLink :to="`/songs/${song.id}`" class="hover-item text-2xl">{{ song.name }}</RouterLink>
        <div v-if="sort.type.includes('Mean')" class="text-right">{{ song.reviewMetrics.mean.toFixed(1) }}</div>
        <div v-if="sort.type == 'reviewCount'" class="text-right">{{ song.reviewMetrics.reviewCount }}</div>
        <div v-if="sort.type == 'viewCount'" class="text-right">{{ song.viewCount }}</div>
        <div v-if="sort.type.includes('release')" class="text-right">
          {{ song.formatDate() }}
        </div>
      </div>
    </div>
  </div>
</template>