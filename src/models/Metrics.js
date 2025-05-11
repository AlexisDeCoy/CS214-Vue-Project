export default class Metrics {
  reviewCount = 0
  newestScore = 0
  mean = 0.0
  stdDev = 0.0
  m2 = 0.0

  updateWithReview(review) {
    this.reviewCount += 1
    this.newestScore = review.score
    this.incrementMeanAndStdDev()
  }

  incrementMeanAndStdDev() {
    let delta = this.newestScore - this.mean
    this.mean = this.mean + delta / this.reviewCount
    let delta2 = this.newestScore - this.mean
    this.m2 += delta * delta2
    if (this.reviewCount > 1) {
      this.stdDev = Math.sqrt(this.m2 / this.reviewCount)
    }
  }
}
