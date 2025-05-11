<script setup>
import { ref } from 'vue'

import { useSongSearch } from '@/models/SongSearch'
import SongTopFive from '@/components/SongTopFive.vue'
import SongSearch from '@/components/SongSearch.vue'

import { useUserSearch } from '@/models/UserSearch'
import UserTopFive from '@/components/UserTopFive.vue'
import UserSearch from '@/components/UserSearch.vue'

const searchType = ref("songs")
const searchInput = ref("")

const { searchedSongs } = useSongSearch(searchInput)
const { searchedUsers } = useUserSearch(searchInput)
</script>

<template>
  <!-- SEARCH -->
  <div class="w-full">
    <div class="flex mb-1">
      <div class="flex justify-between bg-dark items-center h-16 pl-4 py-3 rounded-tl-2xl">
        <label for="search" class="font-header text-4xl ">Search</label>
      </div>
      <div class="flex bg-dark justify-between items-center h-16 py-3 pr-4">
        <label for="searchBy" class="font-header text-4xl">:</label>
      </div>
      <select id="searchBy" v-model="searchType"
        class="font-header text-accent bg-white h-16 text-4xl px-4 rounded-tr-2xl">
        <option class="text-4xl" value="songs">Songs</option>
        <option class="text-4xl" value="users">Users</option>
      </select>
    </div>
    <input type="text" class="search"
      :placeholder="searchType == 'songs' ? 'title, album, artist' : 'username, favorite song'" v-model="searchInput">
  </div>
  <!-- TOP FIVE / SEARCH-->
  <div class="relative">
    <Transition class=" overflow-x-clip">
      <div v-if="searchInput == ''" class="absolute top-0 left-0 w-full">
        <div class="text-6xl text-center text-accent my-8">Top Five</div>
        <div class="flex w-full justify-between">
          <SongTopFive />
          <UserTopFive />
        </div>
      </div>
      <SongSearch v-else-if="searchInput != '' && searchType == 'songs'" :songs="searchedSongs" />
      <UserSearch v-else-if="searchInput != '' && searchType == 'users'" :users="searchedUsers" />
    </Transition>
  </div>
</template>

<style scoped>
.v-enter-active,
.v-leave-active {
  transition: all 0.25s ease-out;
}

.v-enter-from {
  opacity: 0;
  transform: translateX(100%);
}

.v-leave-to {
  opacity: 0;
  transform: translateX(-100%);
}
</style>