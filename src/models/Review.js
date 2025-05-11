export default class Review {
  score;
  song;
  user;
  songNormalScore;
  userNormalScore;

  constructor({ song, user, score }) {
    this.song = song;
    this.user = user;
    this.score = score;
  }
}