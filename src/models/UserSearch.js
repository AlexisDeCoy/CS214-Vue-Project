import { inject, ref, watchEffect } from 'vue'

export function useUserSearch(searchInput, users = null) {
  const data = inject("data")
  users == null ? users = ref(Object.values(data.users)) : ''
  const searchedUsers = ref()

  const searchUsers = () => {
    searchedUsers.value = users.value
    .filter(user => 
      user.username.toLowerCase().includes(searchInput.value.toLowerCase()) ||
      user.favSong.name.toLowerCase().includes(searchInput.value.toLowerCase())
    )
  }

  watchEffect(() => {
    searchUsers()
  })

  return { searchedUsers }
}