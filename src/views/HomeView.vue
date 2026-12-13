<script setup>
import { ref } from 'vue'
</script>

<template>
  <section
    class="relative flex h-[min(70svh,700px)] w-dvw flex-col items-center justify-center overflow-hidden px-4 pb-12 sm:px-6 sm:pb-16 lg:px-8"
  >
    <h1 class="text-white">Spelkatalog</h1>
    <p class="mt-4 max-w-[50ch] text-center text-base text-white/80 sm:text-lg">
      Visa och hantera spel från ett REST-API – med titel, utvecklare, år och plattformar.
    </p>
    <picture>
      <source srcset="/images/hero.avif" type="image/avif" />
      <source srcset="/images/hero.webp" type="image/webp" />
      <img
        src="/images/hero.jpg"
        alt="Playstation controller"
        class="absolute inset-0 -z-10 h-full w-full object-cover object-top"
      />
    </picture>
  </section>
</template>

<style></style>
