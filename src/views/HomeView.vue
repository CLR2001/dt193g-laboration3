<script setup lang="ts">
import ContentCard from '@/components/ContentCard.vue'
</script>

<template>
  <div
    class="relative grid h-[min(70svh,800px)] w-dvw grid-rows-[50%] place-items-center overflow-hidden px-4 sm:px-6 lg:px-8"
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
    <ContentCard class="my-10 grid gap-[1ch]">
      <h2>Inledning</h2>
      <p>
        Har ett stort intresse för spel överlag så en databas där jag kan lagra spel som jag tycker är intressanta lät
        som något passande för denna uppgift.
      </p>
      <p>
        Spelen i databasen innehåller information med titel, utvecklare, utvecklingsår och vilka plattformar spelet
        finns tillgängligt på.
      </p>
    </ContentCard>
  </section>
</template>

<style></style>
