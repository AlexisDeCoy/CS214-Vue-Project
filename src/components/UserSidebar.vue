<script setup>
import { ref } from 'vue'
import IconPlus from './IconPlus.vue'
const { user } = defineProps({ user: Object })
const infoOpen = ref(true)
const statsOpen = ref(false)
</script>

<template>
  <div>
    <div class="w-full rounded-2xl bg-dark p-4 aspect-square">
      <img class="rounded-sm w-full" :src="user.favSong.album.cover_img" alt="Album Cover">
    </div>
    <div class="rounded-2xl overflow-hidden my-2">
      <div class="accordion-header transition w-full" @click="infoOpen = !infoOpen" :open="infoOpen ? '' : null">
        <div class="transition text-4xl font-header"> Favorite Song </div>
        <div class="aspect-square h-4/5 flex justify-center items-center">
          <IconPlus :open="infoOpen" />
        </div>
      </div>
      <div class="accordion-content transition-max-height px-0" :open="infoOpen ? '' : null">
        <div class="py-4 not-last:border-bottom flex flex-col gap-4">
          <div class="detail-row m-0!">
            <div class="item">
              <div class="label">Title</div>
              <div class="content">{{ user.favSong.name }}</div>
            </div>
          </div>
          <div class="detail-row m-0!">
            <div class="item">
              <div class="label">Artist</div>
              <div class="content">{{ user.favSong.artist.name }}</div>
            </div>
          </div>
          <div class="detail-row m-0!">
            <div class="item">
              <div class="label">Album</div>
              <div class="content">{{ user.favSong.album.name }}</div>
            </div>
          </div>
          <div class="detail-row m-0!">
            <div class="item flex-1">
              <div class="label">Duration</div>
              <div class="content">{{ user.favSong.formatDuration() }}</div>
            </div>
            <div class="item flex-1">
              <div class="label">Release</div>
              <div class="content">
                {{ user.favSong.formatDate() }}
              </div>
            </div>
          </div>
          <div class="detail-row m-0! items-center">
            <div class="item flex-none! min-h-16">
              <img src="/src/assets/SpotifyLogoWhite.svg" alt="Spotify Logo" class="h-16">
            </div>
            <div class="item flex-none!">
              <a :href="`http://open.spotify.com/track/${user.favSong.id}`" target="_blank" rel="noopener noreferrer">
                <div class="text-2xl text-wrap overflow-visible">Listen On Spotify</div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="rounded-2xl overflow-hidden my-2">
      <div class="accordion-header transition w-full" @click="statsOpen = !statsOpen" :open="statsOpen ? '' : null">
        <div class="transition text-4xl font-header">Review Stats</div>
        <div class="aspect-square h-4/5 flex justify-center items-center">
          <IconPlus :open="statsOpen" />
        </div>
      </div>
      <div class="accordion-content transition-max-height px-0" :open="statsOpen ? '' : null">
        <div class="py-4 not-last:border-bottom flex flex-col gap-4">
          <div class="detail-row m-0!">
            <div class="item">
              <div class="label">Average</div>
              <div class="content">{{ user.reviewMetrics.mean.toFixed(2) }}</div>
            </div>
            <div class="item">
              <div class="label">Std. Dev.</div>
              <div class="content">{{ user.reviewMetrics.stdDev.toFixed(2) }}</div>
            </div>
          </div>
          <div class="detail-row m-0!">
            <div class="item">
              <div class="label">Views</div>
              <div class="content">{{ user.viewCount }}</div>
            </div>
            <div class="item">
              <div class="label">Reviews</div>
              <div class="content">{{ user.reviewMetrics.reviewCount }}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>