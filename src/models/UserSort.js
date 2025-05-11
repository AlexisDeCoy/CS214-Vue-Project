import { inject, ref, watchEffect } from 'vue'

export function useUserSort(sort, users = null) {
  const data = inject("data")
  users == null ? users = ref(Object.values(data.users)) : ''
  const sortedUsers = ref({})

  const sortUsers = () => {
    switch (sort.value.type) {
      case "A-Z":
        sortedUsers.value = sort.value.reversed ?
          users.value.sort((user1, user2) => user2.username.localeCompare(user1.username)) :
          users.value.sort((user1, user2) => user1.username.localeCompare(user2.username))
        break;
      case "favSong":
        sortedUsers.value = sort.value.reversed ?
          users.value.sort((user1, user2) => user2.favSong.name.localeCompare(user1.favSong.name)) :
          users.value.sort((user1, user2) => user1.favSong.name.localeCompare(user2.favSong.name))
        break;
      case "reviewMean":
        sortedUsers.value = sort.value.reversed ?
          users.value.sort((user1, user2) => user1.reviewMetrics.mean - user2.reviewMetrics.mean) :
          users.value.sort((user1, user2) => user2.reviewMetrics.mean - user1.reviewMetrics.mean)
        break;
      case "reviewCount":
        sortedUsers.value = sort.value.reversed ?
          users.value.sort((user1, user2) => user1.reviewMetrics.reviewCount - user2.reviewMetrics.reviewCount) :
          users.value.sort((user1, user2) => user2.reviewMetrics.reviewCount - user1.reviewMetrics.reviewCount)
        break;
      case "viewCount":
        sortedUsers.value = sort.value.reversed ?
          users.value.sort((user1, user2) => user1.viewCount - user2.viewCount) :
          users.value.sort((user1, user2) => user2.viewCount - user1.viewCount)
        break;
      case "reviewStdDev":
        sortedUsers.value = sort.value.reversed ?
          users.value.sort((user1, user2) => user1.reviewMetrics.stdDev - user2.reviewMetrics.stdDev) :
          users.value.sort((user1, user2) => user2.reviewMetrics.stdDev - user1.reviewMetrics.stdDev)
        break;

      default:
        sortedUsers.value = users.value.sort((user1, user2) => user1.username - user2.username)
        break;
    }
  }

  watchEffect(() => {
    sortUsers()
  })


  return { sortedUsers }
}