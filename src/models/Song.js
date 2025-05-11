import Metrics from "./Metrics"

export default class Song {
  id
  name
  duration

  album = {
    id: "",
    name: "",
    release_date: "",
    cover_img: ""
  }

  artist = {
    id: "",
    name: ""
  }

  reviews = {}
  predictions = {}
  reviewMetrics = new Metrics()
  predictionMetrics = new Metrics()
  viewCount = 0

  constructor(song) {
    this.id = song.id
    this.name = song.name
    this.duration = song.duration
    this.album = song.album
    this.artist = song.artist
  }

  addReview(review) {
    this.reviews[review.user.username] = review
    this.predictions[review.user.username] = review
    this.reviewMetrics.updateWithReview(review)
    this.predictionMetrics.updateWithReview(review)
    this.viewCount++
  }

  addPrediction(prediction) {
    this.predictions[prediction.user.username] = prediction
    this.predictionMetrics.updateWithReview(prediction)
  }

  scoreCount(score) {
    return Object.values(this.reviews).filter(review => review.score == score).length
  }

  scorePercent(score) {
    const countOfScore = Object.values(this.reviews).filter(review => review.score == score).length
    return Math.round(countOfScore / this.reviewMetrics.reviewCount * 100)
  }

  normalizeSongPredictions() {
    Object.values(this.predictions).forEach(review => {
      review.songNormalScore = (review.score - this.predictionMetrics.mean) / this.predictionMetrics.stdDev
    })
  }

  getNormalScores() {
    return Object.values(this.predictions)
    .sort((review1, review2) => review1.user.username.localeCompare(review2.user.username))
      .map(review => review.songNormalScore)
  }

  hasDistinctRating() {
    for (const score of this.getNormalScores()) {
      if (Number.isNaN(score))
        return true;
    }
    return false;
  }

  formatDuration() {
    let minutes = Math.floor(this.duration / 60000)
    let seconds = Math.floor(this.duration / 1000) % 60
    return `${minutes}:${seconds / 10 < 1 ? '0' + seconds : seconds}`
  }

  formatDate() {
    const locale = { year: "numeric", month: "short", day: "numeric" }
    return new Date(this.album.release_date).toLocaleDateString("en-US", locale)
  }
}