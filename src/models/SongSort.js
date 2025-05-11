import { inject, ref, watchEffect } from 'vue'

export function useSongSort(sort, songs = null) {
  const data = inject("data")
  songs == null ? songs = ref(Object.values(data.songs)) : ''
  const sortedSongs = ref({})

  const sortSongs = () => {
    switch (sort.value.type) {
      case "A-Z":
        sortedSongs.value = sort.value.reversed ?
          songs.value.sort((song1, song2) => song2.name.localeCompare(song1.name)) :
          songs.value.sort((song1, song2) => song1.name.localeCompare(song2.name))
        break;
      case "albumName":
        sortedSongs.value = sort.value.reversed ?
          songs.value.sort((song1, song2) => song2.album.name.localeCompare(song1.album.name)) :
          songs.value.sort((song1, song2) => song1.album.name.localeCompare(song2.album.name))
        break;
      case "artistName":
        sortedSongs.value = sort.value.reversed ?
          songs.value.sort((song1, song2) => song2.artist.name.localeCompare(song1.artist.name)) :
          songs.value.sort((song1, song2) => song1.artist.name.localeCompare(song2.artist.name))
        break;
      case "duration":
        sortedSongs.value = sort.value.reversed ?
          songs.value.sort((song1, song2) => song1.duration - song2.duration) :
          songs.value.sort((song1, song2) => song2.duration - song1.duration)
        break;
      case "release":
        sortedSongs.value = sort.value.reversed ?
          songs.value.sort((song1, song2) => song1.album.release_date.localeCompare(song2.album.release_date)) :
          songs.value.sort((song1, song2) => song2.album.release_date.localeCompare(song1.album.release_date))
        break;
      case "reviewMean":
        sortedSongs.value = sort.value.reversed ?
          songs.value.sort((song1, song2) => song1.reviewMetrics.mean - song2.reviewMetrics.mean) :
          songs.value.sort((song1, song2) => song2.reviewMetrics.mean - song1.reviewMetrics.mean)
        break;
      case "reviewCount":
        sortedSongs.value = sort.value.reversed ?
          songs.value.sort((song1, song2) => song1.reviewMetrics.reviewCount - song2.reviewMetrics.reviewCount) :
          songs.value.sort((song1, song2) => song2.reviewMetrics.reviewCount - song1.reviewMetrics.reviewCount)
        break;
      case "viewCount":
        sortedSongs.value = sort.value.reversed ?
          songs.value.sort((song1, song2) => song1.viewCount - song2.viewCount) :
          songs.value.sort((song1, song2) => song2.viewCount - song1.viewCount)
        break;
        case "reviewStdDev":
          sortedSongs.value = sort.value.reversed ?
            songs.value.sort((song1, song2) => song1.reviewMetrics.stdDev - song2.reviewMetrics.stdDev) :
            songs.value.sort((song1, song2) => song2.reviewMetrics.stdDev - song1.reviewMetrics.stdDev)
          break;

      default:
        sortedSongs.value = songs.value.sort((song1, song2) => song1.name - song2.name)
        break;
    }
  }

  watchEffect(() => {
    sortSongs()
  })


  return { sortedSongs }
}