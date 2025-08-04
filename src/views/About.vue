<template>
  <section
    class="min-h-screen flex flex-col items-center justify-center bg-gray-800 text-gray-100 p-6"
  >
    <div class="max-w-2xl text-center space-y-6">
      <h1 class="text-4xl font-bold">Sobre Nós</h1>
      <p class="text-lg leading-relaxed">
        Bem-vindo ao nosso aplicativo de música! Aqui, você pode descobrir,
        ouvir e curtir suas faixas favoritas. 🚀 Nosso objetivo é entregar uma
        experiência de áudio envolvente com controles simples e elegantes.
      </p>
      <p class="text-lg leading-relaxed">
        Desenvolvido com Vue 3, Pinia, Howler.js e Tailwind CSS no tema escuro
        para proporcionar um visual moderno e confortável aos olhos.
      </p>
      <div class="flex justify-center space-x-4">
        <a
          href="#"
          class="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-md transition"
          >Nos conheça</a
        >
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { onMounted } from "vue";
import { useMusicStore } from "../store/music";

const music = useMusicStore();

onMounted(() => {
  music.pause();
});
</script>
