import Review from "./Review";

export default class Prediction extends Review {
  similarReview
  isAvg = false;

  constructor({ user, song, review }) {
    super({ song: song, user: user, score: 0 })

    if (review) {
      this.similarReview = review
      this.predictBySimilarity()
    }
    else
      this.predictByAverage()

    user.addPrediction(this);
    song.addPrediction(this);
  }

  predictBySimilarity() {
    this.score = Math.round(this.similarReview.userNormalScore * this.user.reviewMetrics.stdDev + this.user.reviewMetrics.mean);
    if (this.score > 5)
      this.score = 5;
    if (this.score < 1)
      this.score = 1;
  }

  predictByAverage() {
    const songReviewMean = this.song.reviewMetrics.mean;
    const userReviewMean = this.user.reviewMetrics.mean;
    const songReviewCount = this.song.reviewMetrics.reviewCount;
    const userReviewCount = this.user.reviewMetrics.reviewCount;
    this.isAvg = true;

    this.score = Math.round((songReviewMean * songReviewCount +
      userReviewMean * userReviewCount) /
      (songReviewCount + userReviewCount));
  }
}