import Metrics from "./Metrics";

export default class User {
  username;
  favSong;
  reviews = {};
  predictions = {};
  similarities = {};
  reviewMetrics = new Metrics();
  viewCount = 0

  constructor(username, favSong) {
    this.username = username
    this.favSong = favSong
  }

  scoreCount(score) {
    return Object.values(this.reviews).filter(review => review.score == score).length
  }

  scorePercent(score) {
    const countOfScore = Object.values(this.reviews).filter(review => review.score == score).length
    return Math.round(countOfScore / this.reviewMetrics.reviewCount * 100)
  }

  addReview(review) {
    this.viewCount++
    this.reviews[review.song.id] = review
    this.reviewMetrics.updateWithReview(review)
  }

  addSimilarity(simKey, similarity) {
    this.similarities[simKey] = similarity
  }

  addPrediction(prediction) {
    this.predictions[prediction.song.id] = prediction
  }

  normalizeUserReviews() {
    Object.values(this.reviews).forEach(review => {
      review.userNormalScore = (review.score - this.reviewMetrics.mean) / this.reviewMetrics.stdDev
    })
  }

  mostSimilarReview(songID) {
    const similarReviews = Object.values(this.similarities)
      .filter(similarity => !isNaN(similarity.distance))
      ?.sort((similarity1, similarity2) => similarity1.distance - similarity2.distance)
      .map(similarity => similarity.user1 == this ? similarity.user2 : similarity.user1)
      .filter(user => user.reviews[songID])
      ?.map(user => user.reviews[songID])

    return similarReviews.length > 0 ? similarReviews[0] : null
  }
}