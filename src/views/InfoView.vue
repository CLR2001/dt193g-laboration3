<script setup lang="ts">
import ContentCard from '@/components/ContentCard.vue'
</script>

<template>
  <div class="bg-page-background-alt grid h-full w-full min-w-0 gap-10 px-4 pt-30 pb-10 sm:px-6 lg:px-8">
    <ContentCard class="m-auto grid max-w-[70ch] gap-[1ch]">
      <h1>Vue.js</h1>
      <p>
        Vue har varit mycket effektivt och smidigt att jobba med. Jag hade redan använt Vue innan den här laborationen.
        Arbetade tidigare med Angular som jag gillade, men tyckte strukturen blev lite väl maffig för mindre projekt, så
        jag letade efter ett alternativ och hittade Vue.
      </p>

      <p>
        Det gick väldigt enkelt att komma igång eftersom det påminner en del om Angular, fast med färre filer. Allt
        samlas smidigt i en och samma <code>.vue</code>-fil i stället för att delas upp på massa olika ställen.
      </p>

      <p>
        Jag installerade och startade Vue-projektet via <code>npm</code>, satte upp en grundläggande filstruktur och
        layout och la det i ett template-repository på GitHub så jag lätt kan kopiera det till nya projekt.
      </p>

      <p>
        Det som varit skönast är hur snabbt man kommer framåt utan onödigt krångel. Samtidigt får man ändå tänka till
        lite när man delar upp saker i komponenter och hur data mellan dem hanteras med props/emits.
      </p>

      <p>Jag kommer absolut att fortsätta jobba vidare med Vue och har just nu valt det som mitt huvudramverk.</p>
    </ContentCard>
  </div>
</template>

<style scoped></style>
