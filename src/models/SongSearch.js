import { inject, ref, watchEffect } from 'vue'

export function useSongSearch(searchInput, songs = null) {
  const data = inject("data")
  songs == null ? songs = ref(Object.values(data.songs)) : ''
  const searchedSongs = ref()

  const searchSongs = () => {
    searchedSongs.value = songs.value
    .filter(song => 
      song.name.toLowerCase().includes(searchInput.value.toLowerCase()) ||
      song.album.name.toLowerCase().includes(searchInput.value.toLowerCase()) ||
      song.artist.name.toLowerCase().includes(searchInput.value.toLowerCase())
    )
  }

  watchEffect(() => {
    searchSongs()
  })

  return { searchedSongs }
}