<script setup lang="ts">
import { onMounted, ref } from 'vue'
import ContentCard from '@/components/ContentCard.vue'
import { gamesService, type Game } from '@/services/gamesService'

const games = ref<Game[]>([])
const isLoading = ref(false)
const errorMessage = ref<string | null>(null)

async function loadGames() {
  isLoading.value = true
  try {
    const response = await gamesService.getAll()
    games.value = response.data ?? []
  } catch (error) {
    errorMessage.value = error instanceof Error ? error.message : 'Could not fetch game'
  } finally {
    isLoading.value = false
  }
}

async function deleteGame(id: string) {
  try {
    await gamesService.delete(id)
    await loadGames()
  } catch (error) {
    errorMessage.value = error instanceof Error ? error.message : 'Could not delete game'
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
      class="my-10 rounded-xl border border-rose-500/30 bg-rose-500/10 p-4 text-center text-sm text-rose-200"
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
      <form class="grid gap-4">
        <!-- ---------------------------------- Title --------------------------------- -->
        <div>
          <label for="title" class="text-text-primary mb-1.5 block text-sm font-medium"> Titel </label>
          <input
            id="title"
            name="title"
            type="text"
            required
            placeholder="T.ex. Hades II"
            class="border-border-line bg-page-background text-text-primary focus:border-accent w-full rounded-lg border px-3.5 py-2 text-sm focus:outline-none"
          />
        </div>

        <!-- -------------------------------- Developer ------------------------------- -->
        <div>
          <label for="developer" class="text-text-primary mb-1.5 block text-sm font-medium"> Utvecklare </label>
          <input
            id="developer"
            name="developer"
            type="text"
            required
            placeholder="T.ex. Supergiant Games"
            class="border-border-line bg-page-background text-text-primary focus:border-accent w-full rounded-lg border px-3.5 py-2 text-sm focus:outline-none"
          />
        </div>

        <!-- ------------------------------ Release year ------------------------------ -->
        <div>
          <label for="release_year" class="text-text-primary mb-1.5 block text-sm font-medium"> År </label>
          <input
            id="release_year"
            name="release_year"
            type="number"
            min="1950"
            max="2100"
            required
            placeholder="2024"
            class="border-border-line bg-page-background text-text-primary focus:border-accent w-full rounded-lg border px-3.5 py-2 text-sm tabular-nums focus:outline-none"
          />
        </div>

        <!-- -------------------------------- Available ------------------------------- -->
        <fieldset>
          <legend class="text-text-primary mb-1.5 block text-sm font-medium">Tillgängliga plattformar</legend>
          <div class="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            <label
              class="border-border-line bg-page-background hover:border-accent flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm"
            >
              <input type="checkbox" name="available" value="pc" class="accent-accent h-4 w-4 rounded" />
              <span>PC</span>
            </label>
            <label
              class="border-border-line bg-page-background hover:border-accent flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm"
            >
              <input type="checkbox" name="available" value="xbox" class="accent-accent h-4 w-4 rounded" />
              <span>Xbox</span>
            </label>
            <label
              class="border-border-line bg-page-background hover:border-accent flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm"
            >
              <input type="checkbox" name="available" value="ps" class="accent-accent h-4 w-4 rounded" />
              <span>PlayStation</span>
            </label>
            <label
              class="border-border-line bg-page-background hover:border-accent flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm"
            >
              <input type="checkbox" name="available" value="nintendo" class="accent-accent h-4 w-4 rounded" />
              <span>Nintendo</span>
            </label>
          </div>
        </fieldset>

        <div class="flex justify-end gap-3 pt-2">
          <button
            type="submit"
            class="bg-accent hover:bg-accent-hover cursor-pointer rounded-lg px-4 py-2 text-sm font-semibold text-slate-950"
          >
            Spara spel
          </button>
        </div>
      </form>
    </ContentCard>
  </div>
</template>

<style scoped></style>
