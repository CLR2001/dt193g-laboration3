<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { gamesService, type Game, type NewGameInput } from '@/services/gamesService'
import ContentCard from '@/components/ContentCard.vue'
import GameForm from '@/components/GameForm.vue'

const games = ref<Game[]>([])
const isLoading = ref(false)
const errorMessage = ref<string | null>(null)

const form = ref<NewGameInput>({
  title: '',
  developer: '',
  release_year: new Date().getFullYear(),
  available_pc: false,
  available_xbox: false,
  available_ps: false,
  available_nintendo: false,
})

function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: 'smooth',
  })
}

async function loadGames() {
  isLoading.value = true
  errorMessage.value = null
  try {
    const response = await gamesService.getAll()
    games.value = response.data ?? []
  } catch (error) {
    errorMessage.value = error instanceof Error ? error.message : 'Kunde inte hämta spelen'
    scrollToTop()
  } finally {
    isLoading.value = false
  }
}

async function createGame(payload: NewGameInput) {
  errorMessage.value = null

  if (!payload.title || !payload.developer) {
    errorMessage.value = 'Titel och utvecklare måste fyllas i.'
    scrollToTop()
    return
  }

  try {
    await gamesService.create(payload)
    scrollToTop()
    await loadGames()
  } catch (error) {
    errorMessage.value = 'Kunde inte spara spelet'
    scrollToTop()
  }
}

async function deleteGame(id: string) {
  errorMessage.value = null
  try {
    await gamesService.delete(id)
    await loadGames()
  } catch (error) {
    errorMessage.value = error instanceof Error ? error.message : 'Kunde inte radera spelet'
    scrollToTop()
  }
}

onMounted(loadGames)
</script>

<template>
  <div class="bg-page-background-alt grid h-full w-full min-w-0 gap-10 px-4 pt-30 pb-10 sm:px-6 lg:px-8">
    <h1 class="text-center text-white">Spelkatalog</h1>

    <div v-if="isLoading" class="my-16 flex flex-col items-center justify-center gap-3" role="status">
      <div class="border-accent h-10 w-10 animate-spin rounded-full border-4 border-t-transparent"></div>
      <span class="text-sm text-white/80">Laddar spel...</span>
    </div>

    <div
      v-else-if="errorMessage"
      class="my-2 rounded-xl border border-rose-500/30 bg-rose-500/10 p-4 text-center text-sm text-rose-200"
    >
      {{ errorMessage }}
    </div>
    <div
      v-if="!isLoading"
      class="border-border-line bg-card-surface shadow-card w-full min-w-0 flex-1 overflow-x-auto rounded-xl border"
    >
      <table class="text-text-primary w-full border-collapse text-left text-sm">
        <colgroup>
          <col />
          <col />
          <col />
          <col class="w-24 sm:w-28" />
          <col class="w-24 sm:w-28" />
          <col class="w-24 sm:w-28" />
          <col class="w-24 sm:w-28" />
          <col class="w-24 sm:w-28" />
        </colgroup>
        <thead
          class="border-border-line bg-brand-primary border-b text-xs font-semibold tracking-wider text-white uppercase [&_th]:px-4 [&_th]:py-3.5 [&_th]:whitespace-nowrap"
        >
          <tr>
            <th scope="col">Titel</th>
            <th scope="col">Utvecklare</th>
            <th scope="col">År</th>
            <th scope="col" class="text-center">PC</th>
            <th scope="col" class="text-center">Xbox</th>
            <th scope="col" class="text-center">PlayStation</th>
            <th scope="col" class="text-center">Nintendo</th>
            <th scope="col" class="text-center">Åtgärd</th>
          </tr>
        </thead>
        <tbody class="divide-border-line divide-y [&_td]:px-4 [&_td]:py-3.5 [&_td]:whitespace-nowrap">
          <tr v-for="game in games" :key="game._id" class="even:bg-table-row-alt hover:bg-table-row-hover">
            <td class="text-text-primary font-medium">{{ game.title }}</td>
            <td class="text-text-secondary">{{ game.developer }}</td>
            <td class="text-text-secondary tabular-nums">{{ game.release_year }}</td>
            <td class="text-center font-semibold">
              <span v-if="game.available_pc" class="text-accent" aria-label="Ja">✓</span>
              <span v-else class="text-rose-500" aria-label="Nej">✕</span>
            </td>
            <td class="text-center font-semibold">
              <span v-if="game.available_xbox" class="text-accent" aria-label="Ja">✓</span>
              <span v-else class="text-rose-500" aria-label="Nej">✕</span>
            </td>
            <td class="text-center font-semibold">
              <span v-if="game.available_ps" class="text-accent" aria-label="Ja">✓</span>
              <span v-else class="text-rose-500" aria-label="Nej">✕</span>
            </td>
            <td class="text-center font-semibold">
              <span v-if="game.available_nintendo" class="text-accent" aria-label="Ja">✓</span>
              <span v-else class="text-rose-500" aria-label="Nej">✕</span>
            </td>
            <td class="text-center">
              <button
                type="button"
                @click="deleteGame(game._id)"
                class="cursor-pointer rounded-lg px-2.5 py-1 text-xs font-medium text-rose-500 hover:bg-rose-500/10"
              >
                Ta bort
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <ContentCard>
      <h2 class="mb-6">Lägg till spel</h2>
      <GameForm @submit-game="createGame" />
    </ContentCard>
  </div>
</template>

<style scoped></style>
