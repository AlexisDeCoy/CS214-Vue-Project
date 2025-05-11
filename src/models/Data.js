import Song from "./Song";
import User from "./User";
import Review from "./Review";
import Similarity from "./Similarity";
import Prediction from "./Prediction";
import Clusterer from "./Clusterer";


export default class Data {
  songs = {};
  users = {};

  initData(songData, userData) {
    this.initSongs(songData)
    this.initUsers(userData)
    this.generateSimilarities()
    this.generatePredictions()
  }

  initSongs(songData) {
    for (const song of songData) {
      const newSong = {
        id: song.id,
        name: song.name,
        duration: song.duration_ms,

        album: {
          id: song.album.id,
          name: song.album.name,
          release_date: song.album.release_date,
          cover_img: song.album.images[1].url
        },

        artist: {
          id: song.artists[0].id,
          name: song.artists[0].name
        }
      }
      this.songs[song.id] = new Song(newSong);
    }
  }

  initUsers(userData) {
    for (const user of userData) {
      const newUser = new User(user.username, this.songs[user.favSong])

      for (const song_id in user.reviews) {
        const newReview = new Review({
          song: this.songs[song_id],
          user: newUser,
          score: user.reviews[song_id]
        })

        this.users[user.username] = newUser
        this.songs[song_id].addReview(newReview)
        newUser.addReview(newReview)
      }
    }
  }

  generateSimilarities() {
    Object.values(this.users).forEach(user => user.normalizeUserReviews())
    const userList = Object.values(this.users).filter(user => user.reviewMetrics.stdDev != 0);

    for (let user1Index = 0; user1Index < userList.length; user1Index++) {
      for (let user2Index = user1Index + 1; user2Index < userList.length; user2Index++) {
        new Similarity(userList[user1Index], userList[user2Index]);
      }
    }
  }

  generatePredictions() {
    Object.values(this.songs).forEach(song => {
      Object.values(this.users)
        .filter(user => !user.reviews[song.id])
        .forEach(user => new Prediction({
          song: song,
          user: user,
          review: user.mostSimilarReview(song.id)
        }))
    })
  }

  getRecommendations(selectedSongs) {
    Object.values(this.songs).forEach(song => song.normalizeSongPredictions())
    const clusterer = new Clusterer(this.songs, selectedSongs)
    return clusterer.getClusters()
  }
}

// Song Data:
// ALBUM COVER (300x300): album.images[1].url
// ALBUM NAME: album.name
// ALBUM ID: album.id
// ALBUM DATE: album.release_date

// SONG NAME: name
// SONG ID: id
// SONG DURATION (ms): duration

// ARTIST NAME: artists[0].name
// ARTIST ID: artists[0].id