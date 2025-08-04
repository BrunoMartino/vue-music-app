<template>
  <header id="header">
    <nav>
      <div class="nav-wrapper">
        <div class="header-logo">
          <router-link to="/">
            <h1>Filótfy Music</h1>
          </router-link>
        </div>
        <div class="nav-links-list">
          <ul>
            <li><router-link to="/">Home</router-link></li>
            <li><router-link to="/about">About</router-link></li>
          </ul>
        </div>
      </div>
    </nav>
  </header>
</template>
<script setup lang="ts"></script>
