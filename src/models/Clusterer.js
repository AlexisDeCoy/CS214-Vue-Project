export default class Clusterer {
  songsList = []
  selectedSongs = []
  clusters = []
  iteration = 0

  constructor(songs, selectedSongs) {
    this.songsList = Object.values(songs)
      .filter(song => !song.hasDistinctRating())
      .sort((song1, song2) => song1.name.localeCompare(song2.name))
    this.selectedSongs = selectedSongs
    this.kMeansCluster();
  }

  kMeansCluster() {
    this.selectedSongs.value.forEach(song => this.clusters.push(new Cluster(song)));

    while (this.iteration <= 10) {
      this.iterateClusters();
      this.iteration++;
    }
  }

  iterateClusters() {
    this.songsList.forEach(song => this.addToClosestCluster(song));
    this.clusters.forEach(cluster =>
      cluster.recalculateCentroid(this.iteration == 10 ? true : false));
  }

  addToClosestCluster(song) {
    let closestCluster = this.clusters[0]
    let closestDistance = Number.POSITIVE_INFINITY;

    for (const cluster of this.clusters) {
      const distance = cluster.getDistance(song);
      if (distance < closestDistance) {
        closestCluster = cluster;
        closestDistance = distance;
      }
    }
    closestCluster.addNewSong(song);
  }

  getClusters() {
    const selectedIDs = Object.values(this.selectedSongs.value).map(song => song.id)

    return this.clusters.map((cluster) => {
      return {
        starterSong: cluster.starterSong,
        songs: cluster.songs.filter(song => !selectedIDs.includes(song.id))
      }
    })
  }
}

class Cluster {
  starterSong
  songs = []
  newSongs = []
  centroid = []
  reviewCount

  constructor(starterSong) {
    this.starterSong = starterSong;
    this.songs.push(starterSong);
    this.generateCentroid();
  }

  addNewSong(song) {
    this.newSongs.push(song);
  }

  recalculateCentroid(last) {
    this.songs = this.newSongs
    this.newSongs = []
    if (this.songs.length > 0 && !last)
      this.generateCentroid();
  }

  generateCentroid() {
    const normVectors = this.songs.map(song => song.getNormalScores())
    this.reviewCount = normVectors[0].length;
    this.centroid = []

    for (let reviewIndex = 0; reviewIndex < this.reviewCount; reviewIndex++) {
      let sum = 0;

      for (let songIndex = 0; songIndex < normVectors.length; songIndex++) {
        sum += normVectors[songIndex][reviewIndex]
      }

      this.centroid.push(sum / normVectors.length);
    }
  }

  getDistance(song) {
    const songScores = song.getNormalScores();
    let distance = 0;

    for (let reviewIndex = 0; reviewIndex < this.reviewCount; reviewIndex++) {
      const centroidScore = this.centroid[reviewIndex]
      const songScore = songScores[reviewIndex]
      distance += Math.pow(centroidScore - songScore, 2);
    }

    return Math.sqrt(distance);
  }
}