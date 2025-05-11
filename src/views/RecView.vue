<script setup>
import { inject, ref } from 'vue';
import IconPlus from '@/components/IconPlus.vue';
import { useSongSearch } from '@/models/SongSearch'
import { useSongSort } from '@/models/SongSort'

const data = inject("data")
const selectionsOpen = ref(true)
const selected = ref([])
const recClusters = ref([])

const searchInput = ref("")
const sort = ref({ type: "A-Z", reversed: false })

const { searchedSongs } = useSongSearch(searchInput)
const { sortedSongs } = useSongSort(sort, searchedSongs)

const setSort = (tabKey) => {
  if (sort.value.type == tabKey)
    sort.value = { type: tabKey, reversed: !sort.value.reversed }
  else
    sort.value = { type: tabKey, reversed: false }
}

const getClusters = () => {
  recClusters.value = data.getRecommendations(selected)
}

const resetClusters = () => {
  recClusters.value = []
}
</script>

<template>
  <div class="text-6xl text-center text-accent my-8">Recommendations</div>
  <div class="flex gap-8 justify-between">
    <!-- SIDEBAR -->
    <div class="flex-1">
      <div class="relative h-16 mb-8">
        <Transition>
          <input v-if="recClusters.length == 0" type="button" value="Find Songs" @click="getClusters"
            :disabled="selected.length == 0" class="rec-button text-4xl">
          <input v-else type="button" value="Pick Again" @click="resetClusters" class="rec-button text-4xl">
        </Transition>
      </div>
      <div class="rounded-2xl overflow-hidden mb-2">
        <div class="accordion-header transition w-full" @click="selectionsOpen = !selectionsOpen"
          :open="selectionsOpen ? '' : null">
          <div class="transition text-4xl font-header">Song Selections</div>
          <div class="aspect-square h-4/5 flex justify-center items-center">
            <IconPlus :open="selectionsOpen" />
          </div>
        </div>
        <div class="accordion-content transition-max-height !px-0" :open="selectionsOpen ? '' : null">
          <div class="flex flex-col gap-4">
            <div v-if="selected.length == 0" class="text-2xl p-4">
              Select songs to get recommendations
            </div>
            <div v-else>
              <div v-for="song in selected" :key="song" class="bg-dark odd:!bg-dark-alt last:rounded-b-2xl p-4">
                <div>{{ song.name }}</div>
                <div><span class="text-accent">-</span>{{ song.album.name }}</div>
                <div><span class="text-accent">-</span>{{ song.artist.name }}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <!-- SONG SELECT -->
    <div v-if="recClusters.length == 0" class="flex-2">
      <input type="text" class="search mb-8 !rounded-tl-2xl" placeholder="title, album, artist" v-model="searchInput">

      <div class="three-row check header">
        <div></div>
        <div class="cursor-pointer flex justify-start" @click="() => setSort('A-Z')">
          <div class="text-2xl font-bold"> Song Title </div>
          <div v-if="'A-Z' == sort.type"
            :class="{ sort: true, rev: sort.reversed == true, for: sort.reversed == false }">
          </div>
        </div>
        <div class="cursor-pointer flex justify-center" @click="() => setSort('albumName')">
          <div class="text-2xl font-bold"> Album </div>
          <div v-if="'albumName' == sort.type"
            :class="{ sort: true, rev: sort.reversed == true, for: sort.reversed == false }">
          </div>
        </div>
        <div class="cursor-pointer flex justify-end" @click="() => setSort('artistName')">
          <div class="text-2xl font-bold"> Artist </div>
          <div v-if="'artistName' == sort.type"
            :class="{ sort: true, rev: sort.reversed == true, for: sort.reversed == false }">
          </div>
        </div>
      </div>
      <!-- ROW -->
      <label v-for="song in sortedSongs" :key="song" :for="`select-${song.id}`"
        class="three-row check odd:!bg-dark-alt last:rounded-b-2xl">
        <input type="checkbox" :id="`select-${song.id}`" :value="song" v-model="selected"
          class="w-full aspect-square checked:accent-accent">
        <div class="hover-item text-2xl">{{ song.name }}</div>
        <div class="text-center line-clamp-2">{{ song.album.name }}</div>
        <div class="text-right line-clamp-2">{{ song.artist.name }}</div>
      </label>
    </div>
    <!-- REC CLUSTERS -->
    <div v-else class="flex-2">
      <div v-for="cluster in recClusters" :key="cluster" class="mb-8">
        <div class="w-fit mb-1 bg-light justify-between items-center font-header px-4 py-3 rounded-t-2xl text-4xl">
          {{ cluster.starterSong.name }}
        </div>
        <!-- CONTAINER -->
        <div class="w-full rounded-b-2xl rounded-tr-2xl">
          <!-- HEADER -->
          <!-- <div class="two-row header has-label">
            <div>Username</div>
            <div v-if="sort.type.includes('Mean')" class="text-right">Score</div>
            <div v-if="sort.type == 'reviewCount'" class="text-right">Reviews</div>
            <div v-if="sort.type == 'viewCount'" class="text-right">Views</div>
          </div> -->
          <!-- ROW -->
          <div v-for="song in cluster.songs" :key="song"
            class="two-row odd:!bg-dark-alt first:rounded-tr-2xl last:rounded-b-2xl">
            <RouterLink :to="`/songs/${song.id}`" class="hover-item text-2xl">{{ song.name }}</RouterLink>
            <div class="text-right">{{ song.artist.name }}</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.v-enter-active,
.v-leave-active {
  transition: all 0.25s ease-out;
}

.v-enter-from {
  opacity: 0;
  transform: translateY(50%);
}

.v-leave-to {
  opacity: 0;
  transform: translateY(-50%);
}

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