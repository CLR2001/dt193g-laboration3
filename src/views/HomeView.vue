<script setup lang="ts">
import ContentCard from '@/components/ContentCard.vue'
import { gamesService } from '@/services/gamesService'
</script>

<template>
  <div
    class="relative grid h-[min(70svh,1000px)] w-dvw grid-rows-[50%] place-items-center overflow-hidden px-4 sm:px-6 lg:px-8"
  >
    <section class="row-2 h-full text-center">
      <h1 class="text-white">Spelkatalog</h1>
      <p class="mt-4 max-w-[50ch] text-base text-white/80 sm:text-lg">
        Visa och hantera spel från ett REST-API – med titel, utvecklare, år och plattformar.
      </p>
    </section>
    <picture>
      <source srcset="/images/hero.avif" type="image/avif" />
      <source srcset="/images/hero.webp" type="image/webp" />
      <img
        src="/images/hero.jpg"
        alt="Playstation controller"
        class="absolute inset-0 -z-10 h-full w-full object-cover object-top"
      />
    </picture>
  </div>
  <section class="m-auto max-w-[70ch] px-4 sm:px-6 lg:px-8">
    <ContentCard>
      <h2>Intro</h2>
      <p>
        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Atque, esse aliquid? Aliquid, ut porro quisquam
        cupiditate corrupti, magni aspernatur doloremque laboriosam, quasi excepturi cum suscipit. Qui facilis est
        ratione fugiat! Lorem ipsum dolor sit amet consectetur adipisicing elit.
      </p>
      <button @click="">dfdsf</button>
    </ContentCard>
  </section>
</template>

<style></style>
