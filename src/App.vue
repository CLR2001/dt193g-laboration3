<script setup lang="ts">
import { RouterView } from 'vue-router'
import HeaderComponent from './components/HeaderComponent.vue'
import FooterComponent from './components/FooterComponent.vue'
</script>

<template>
  <HeaderComponent />

  <main class="min-w-0">
    <RouterView />
  </main>

  <FooterComponent />
</template>

<style scoped></style>
