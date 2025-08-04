import { Howl } from "howler";
import { defineStore } from "pinia";
import gratefulSrc from "../assets/music/neffex-grateful.mp3";
import invincibleSrc from "../assets/music/deaf-kev-invincible.mp3";

export interface Song {
  title: string;
  artist: string;
  src: string;
}

interface MusicState {
  current: Song;
  index: number;
  isPlaying: boolean;
  songs: Song[];
  player: Howl | null;
}

export const useMusicStore = defineStore("music", {
  state: (): MusicState => ({
    current: { title: "", artist: "", src: "" },
    index: 0,
    isPlaying: false,
    songs: [
      { title: "Grateful", artist: "Neffex", src: gratefulSrc },
      { title: "Invincible", artist: "Deaf Kev", src: invincibleSrc },
    ],
    player: null,
  }),

  getters: {
    currentSong(state): Song {
      return state.current.src ? state.current : state.songs[state.index];
    },
  },

  actions: {
    init(): void {
      this.current = this.songs[this.index];
      this._createPlayer();
    },

    _createPlayer(): void {
      this.player?.unload();

      this.player = new Howl({
        src: [this.current.src],
        html5: true,
        onend: () => {
          this.next();
        },
      });
    },

    play(song?: Song): void {
      if (song && song.src) {
        this.current = song;
        this.index = this.songs.findIndex((s) => s.src === song.src);
        this._createPlayer();
      }
      this.player?.play();
      this.isPlaying = true;
    },

    pause(): void {
      this.player?.pause();
      this.isPlaying = false;
    },

    next(): void {
      this.index = (this.index + 1) % this.songs.length;
      this.current = this.songs[this.index];
      this._createPlayer();
      this.play();
    },

    prev(): void {
      this.index = (this.index - 1 + this.songs.length) % this.songs.length;
      this.current = this.songs[this.index];
      this._createPlayer();
      this.play();
    },
  },
});
