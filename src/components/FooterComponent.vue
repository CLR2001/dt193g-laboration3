<script setup>
import ToggleThemeButton from './ToggleThemeButton.vue'
</script>

<template>
  <footer class="bg-footer-background">
    <ul
      class="m-auto flex w-full max-w-300 flex-col items-center gap-8 py-8 text-white sm:flex-row sm:justify-around sm:gap-0"
    >
      <li>Ludvig Rosenqvist</li>
      <li>2026</li>
      <li>Laboration 1</li>
      <li>
        <ToggleThemeButton></ToggleThemeButton>
      </li>
    </ul>
  </footer>
</template>

<style scoped></style>
