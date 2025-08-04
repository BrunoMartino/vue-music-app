<template>
  <div class="player-wrapper">
    <div class="music-title">
      <h3>{{ music.currentSong.title }}</h3>
      <p>{{ music.currentSong.artist }}</p>
    </div>

    <div class="progress-bar-wrapper">
      <div class="progress-bar">
        <div class="progress-fill" :style="{ width: progress + '%' }"></div>
      </div>
      <div class="duration-info">
        <span class="current-time">{{ formatTime(currentTime) }}</span>
        <span class="duration">{{ formatTime(duration) }}</span>
      </div>
    </div>

    <div class="audio-controls">
      <button @click="music.prev" class="prev-btn">
        <svg
          class="w-6 h-6 text-gray-300"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M15 19l-7-7 7-7"
          />
        </svg>
      </button>
      <button @click="togglePlay" class="toogle-play">
        <svg
          v-if="!music.isPlaying"
          class="w-8 h-8"
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M6 4l12 6-12 6z" />
        </svg>
        <svg v-else class="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
          <path
            fill-rule="evenodd"
            d="M6 4h4v12H6V4zm4 0h4v12h-4V4z"
            clip-rule="evenodd"
          />
        </svg>
      </button>
      <button @click="music.next" class="next-btn">
        <svg
          class="w-6 h-6 text-gray-300"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M9 5l7 7-7 7"
          />
        </svg>
      </button>

      <div class="volume-control">
        <svg
          class="w-10 h-10 text-gray-300"
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9 4.5v11l-4-4H2v-3h3l4-4.5z" />
          <path
            v-if="volume > 0.5"
            d="M15.536 4.464a1 1 0 010 1.414A7.963 7.963 0 0117 10a7.963 7.963 0 01-1.464 4.122 1 1 0 01-1.414-1.415A5.978 5.978 0 0015 10c0-1.657-.672-3.157-1.879-4.242a1 1 0 011.415-1.414z"
          />
          <path
            v-else-if="volume > 0"
            d="M13.02 6.98a1 1 0 010 1.414A3.978 3.978 0 0113 10a3.978 3.978 0 01-.02 1.606 1 1 0 01-1.98-.245A1.998 1.998 0 0011 10c0-.552.224-1.053.58-1.414a1 1 0 011.414 0z"
          />
          <path v-else d="M18 8v4H14l-4 4V4l4 4h4z" fill-opacity="0" />
        </svg>
        <input
          class="volume-input"
          type="range"
          min="0"
          max="1"
          step="0.01"
          v-model.number="volume"
          @input="updateVolume"
        />
        <span class="text-xs text-gray-500"
          >{{ Math.round(volume * 100) }}%</span
        >
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import { onMounted, ref } from "vue";
import { useMusicStore } from "../store/music";

const music = useMusicStore();
const current = music.currentSong;

const duration = ref(0);
const currentTime = ref(0);
const progress = ref(0);
const volume = ref(1);

const formatTime = (sec: number) => {
  const minutes = Math.floor(sec / 60);
  const seconds = Math.floor(sec % 60);
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(
    2,
    "0"
  )}`;
};

const updateProgress = () => {
  duration.value = music.player?.duration() || 0;
  currentTime.value = (music.player?.seek() as number) || 0;
  progress.value = duration.value
    ? (currentTime.value / duration.value) * 100
    : 0;
};

const togglePlay = () => {
  if (music.isPlaying) music.pause();
  else music.play();
};

const updateVolume = () => {
  music.player?.volume(volume.value);
};

onMounted(() => {
  music.init();
  music.player?.volume(volume.value);
  setInterval(updateProgress, 500);
});
</script>
