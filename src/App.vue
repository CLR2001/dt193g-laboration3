<script setup lang="ts">
import { RouterView } from 'vue-router'
import HeaderComponent from './components/HeaderComponent.vue'
import FooterComponent from './components/FooterComponent.vue'
</script>

<template>
  <HeaderComponent />

  <main class="mb-10 flex flex-col gap-10">
    <RouterView />
  </main>

  <FooterComponent />
</template>

<style scoped></style>
