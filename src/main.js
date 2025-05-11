import './assets/main.css'

import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

import Fetch from './api/Fetch'
import userData from './api/data/userData'
// import placeHolderSongs from './api/data/placeHolderSongs'
// import placeHolderUsers from './api/data/placeHolderUsers'

import Data from './models/Data'

const data = new Data()
const app = createApp(App)

app.provide('data', data)

async function mount() {
  await Fetch.fetchToken()
  const spotify = await Fetch.fetchSongs()
  data.initData(spotify, userData)

  // data.initData(placeHolderSongs, placeHolderUsers)

  app.use(router)
  app.mount('#app')
}

mount();