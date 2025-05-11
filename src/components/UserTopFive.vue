<script setup>
import { ref } from 'vue'
import { useUserSort } from '@/models/UserSort'
import { RouterLink } from 'vue-router'

const sort = ref({ type: "reviewMean", reversed: false })
const { sortedUsers } = useUserSort(sort)
</script>

<template>
  <div class="w-[45%] rounded-2xl">
    <!-- LABEL & SORT SELECT -->
    <div class="flex w-full mb-1">
      <div class="flex bg-dark justify-between items-center font-header px-4 rounded-tl-2xl">
        <label for="searchBy" class="text-2xl">Users</label>
      </div>
      <select id="searchBy" class="text-accent bg-white text-2xl font-header px-4 rounded-tr-2xl" v-model="sort">
        <option class="text-2xl" :value="{ type: 'reviewMean', reversed: false }">High Avg.</option>
        <option class="text-2xl" :value="{ type: 'reviewMean', reversed: true }">Low Avg.</option>
        <option class="text-2xl" :value="{ type: 'reviewCount', reversed: false }">Reviews</option>
        <option class="text-2xl" :value="{ type: 'viewCount', reversed: false }">Views</option>
      </select>
    </div>
    <!-- CONTAINER -->
    <div class="w-full rounded-b-2xl rounded-tr-2xl">
      <!-- HEADER -->
      <div class="two-row header has-label">
        <div>Username</div>
        <div v-if="sort.type.includes('Mean')" class="text-right">Score</div>
        <div v-if="sort.type == 'reviewCount'" class="text-right">Reviews</div>
        <div v-if="sort.type == 'viewCount'" class="text-right">Views</div>
      </div>
      <!-- ROW -->
      <div v-for="user in sortedUsers.slice(0, 5)" :key="user" class="two-row even:!bg-dark-alt last:rounded-b-2xl">
        <RouterLink :to="`/users/${user.username}`" class="hover-item text-2xl">{{ user.username }}</RouterLink>
        <div v-if="sort.type.includes('Mean')" class="text-right">{{ user.reviewMetrics.mean.toFixed(1) }}</div>
        <div v-if="sort.type == 'reviewCount'" class="text-right">{{ user.reviewMetrics.reviewCount }}</div>
        <div v-if="sort.type == 'viewCount'" class="text-right">{{ user.viewCount }}</div>
      </div>
    </div>
  </div>
</template>