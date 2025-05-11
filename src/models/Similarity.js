export default class Similarity {
  user1;
  user2;
  distance = 0;
  sharedSongKeys;

  constructor(user1, user2) {
    this.user1 = user1;
    this.user2 = user2;
    user1.addSimilarity(user2.username, this);
    user2.addSimilarity(user1.username, this);
    this.getSharedSongKeys();
    this.setDistance();
  }

  setDistance() {
    if (this.sharedSongKeys.length > 0) {
      for (const songKey of this.sharedSongKeys) {
        const user1Review = this.user1.reviews[songKey]
        const user2Review = this.user2.reviews[songKey]
        this.distance += Math.pow(user1Review.userNormalScore - user2Review.userNormalScore, 2);
      }
      this.distance = Math.sqrt(this.distance);
    }
    else this.distance = NaN;
  }

  getSharedSongKeys() {
    this.sharedSongKeys = Object.keys(this.user1.reviews)
      .filter(reviewKey => this.user2.reviews[reviewKey])
  }
}
