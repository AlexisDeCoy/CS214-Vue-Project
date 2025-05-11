import { createRouter, createWebHistory } from 'vue-router'

import HomeView from '@/views/HomeView.vue'
import SongListView from '@/views/SongListView.vue'
import SongView from '@/views/SongView.vue'
import UserListView from '@/views/UserListView.vue'
import UserView from '@/views/UserView.vue'
import RecView from '@/views/RecView.vue'

const router = createRouter({
  scrollBehavior() {
    // always scroll to top
    return { top: 0 }
  },
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    
    { path: '/songs', component: SongListView },
    { path: '/songs/:id', component: SongView },

    { path: '/users', component: UserListView },
    { path: '/users/:id', component: UserView },

    { path: '/recommendations', component: RecView },
  ]
})

export default router
