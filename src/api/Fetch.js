import { Buffer } from "node:buffer";
import songs from "./data/songData";

export default class Fetch {
  static token;

  static tokenRequest = new Request("https://accounts.spotify.com/api/token", {
    method: "POST",
    headers: {
      "content-type": "application/x-www-form-urlencoded",
      "Authorization": 'Basic ' + (new Buffer.from(import.meta.env.VITE_CLIENT_ID + ':' + import.meta.env.VITE_CLIENT_SECRET).toString('base64'))
    },
    body: "grant_type=client_credentials"
  })

  static async fetchToken() {
    try {
      const response = await fetch(Fetch.tokenRequest);
      const json = await response.json();
      Fetch.token = json.access_token;
    } catch (error) {
      console.error(error);
    }
  };

  static async fetchSongByID(id) {
    try {
      const response = await fetch(`https://api.spotify.com/v1/tracks/${id}`, {
        method: "GET",
        headers: {
          "Authorization": `Bearer ${Fetch.token}`
        }
      });
      const json = await response.json()
      console.log(json)
    } catch (error) {
      console.error(error);
    }
  };

  static async fetchSongs() {
    try {
      const response = await fetch(`https://api.spotify.com/v1/tracks?ids=${songs.toString()}`, {
        method: "GET",
        headers: {
          "Authorization": `Bearer ${Fetch.token}`
        }
      });
      const json = await response.json()
      return Object.values(json.tracks)
    } catch (error) {
      console.error(error);
    }
  }
}