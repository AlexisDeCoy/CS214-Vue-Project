<script setup>
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { useSongSearch } from '@/models/SongSearch'
import { useSongSort } from '@/models/SongSort'
import ListTabs from '@/components/ListTabs.vue'

const searchInput = ref("")
const sort = ref({ type: "A-Z", reversed: false })

const { searchedSongs } = useSongSearch(searchInput)
const { sortedSongs } = useSongSort(sort, searchedSongs)

const songTabs = ref({
  "Song Info": {
    'albumName': { active: true, text: "Album Title", source: (song) => song.album.name },
    'artistName': { active: true, text: "Artist", source: (song) => song.artist.name },
    'duration': { active: true, text: "Duration", source: (song) => song.formatDuration() },
    'release': { active: false, text: "Release Date", source: (song) => song.formatDate() },
  },
  "Song Stats": {
    'viewCount': { active: false, text: "Views", source: (song) => song.viewCount },
    'reviewCount': { active: false, text: "Reviews", source: (song) => song.reviewMetrics.reviewCount },
    'reviewMean': { active: false, text: "Average", source: (song) => song.reviewMetrics.mean.toFixed(2) },
    'reviewStdDev': { active: false, text: "Std. Deviation", source: (song) => song.reviewMetrics.stdDev.toFixed(2) }
  },
})

const gridColumns = computed(() => {
  return (
    Object.values(songTabs.value["Song Info"]).filter(tab => tab.active == true).length +
    Object.values(songTabs.value["Song Stats"]).filter(tab => tab.active == true).length
  )
})

const setSort = (tabKey) => {
  if (sort.value.type == tabKey)
    sort.value = { type: tabKey, reversed: !sort.value.reversed }
  else
    sort.value = { type: tabKey, reversed: false }
}
</script>

<template>
  <div class="flex mb-1">
    <div class="flex bg-dark justify-between items-center h-16 px-4 py-3 rounded-t-2xl">
      <div class="font-header text-white text-4xl">Songs</div>
    </div>
  </div>

  <input type="text" class="search mb-8" placeholder="title, album, artist" v-model="searchInput">

  <ListTabs v-model="songTabs" />

  <div class="w-full my-8">
    <!-- HEADER -->
    <div class="grid grid-col w-full bg-dark justify-between px-4 h-16 items-center gap-4 rounded-t-2xl"
      :style="{ 'grid-template-columns': '2fr repeat(' + gridColumns + ', minmax(0, 1fr))' }">
      <div class="cursor-pointer flex justify-start" @click="() => setSort('A-Z')">
        <div class="text-2xl font-bold">
          Song Title
        </div>
        <div v-if="'A-Z' == sort.type" :class="{ sort: true, rev: sort.reversed == true, for: sort.reversed == false }">
        </div>
      </div>
      <template v-for="group in songTabs" :key="group">
        <template v-for="(tab, tabKey) in group" :key="tab">
          <div v-if="tab.active" @click="() => setSort(tabKey)"
            class="cursor-pointer flex justify-center text-center last:justify-end items-center last:text-right">
            <div class="text-2xl font-bold">
              {{ tab.text }}
            </div>
            <div v-if="tabKey == sort.type"
              :class="{ sort: true, rev: sort.reversed == true, for: sort.reversed == false }">
            </div>
          </div>
        </template>
      </template>
    </div>
    <!-- ROW -->
    <div v-for="song in sortedSongs" :key="song"
      class="w-full grid bg-dark even:bg-dark-alt px-4 h-16 items-center gap-4 text-lg last:rounded-b-2xl"
      :style="{ 'grid-template-columns': '2fr repeat(' + gridColumns + ', minmax(0, 1fr))' }">
      <RouterLink :to="`/songs/${song.id}`" class="hover-item text-2xl">{{ song.name }}</RouterLink>
      <!-- SONG INFO TABS -->
      <template v-for="tab in songTabs['Song Info']" :key="tab">
        <div v-if="tab.active"
          class="text-ellipsis line-clamp-2 text-center only:text-left last:text-right first:text-left">{{
            tab.source(song) }}</div>
      </template>
      <!-- SONG STATS TABS -->
      <template v-for="tab in songTabs['Song Stats']" :key="tab">
        <div v-if="tab.active"
          class="text-ellipsis line-clamp-2 text-center only:text-left last:text-right first:text-left">{{
            tab.source(song) }}</div>
      </template>
    </div>
  </div>
</template>

<style scoped>
.sort {
  width: 2rem;
  height: 2rem;
}

.for {
  background: var(--color-accent);
  clip-path: shape(from 30% 50%, line to 70% 50%, line to 50% 80%, close);
}

.rev {
  background: var(--color-accent);
  clip-path: shape(from 30% 50%, line to 70% 50%, line to 50% 20%, close);
}
</style>