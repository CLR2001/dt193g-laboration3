<script setup lang="ts">
import { ref } from 'vue'
import type { NewGameInput } from '../services/gamesService'

const emit = defineEmits<{
  (e: 'submit-game', payload: NewGameInput): void
}>()

const form = ref<NewGameInput>({
  title: '',
  developer: '',
  release_year: new Date().getFullYear(),
  available_pc: false,
  available_xbox: false,
  available_ps: false,
  available_nintendo: false,
})

function handleSubmit() {
  emit('submit-game', {
    title: form.value.title.trim(),
    developer: form.value.developer.trim(),
    release_year: Number(form.value.release_year),
    available_pc: Boolean(form.value.available_pc),
    available_xbox: Boolean(form.value.available_xbox),
    available_ps: Boolean(form.value.available_ps),
    available_nintendo: Boolean(form.value.available_nintendo),
  })

  form.value = {
    title: '',
    developer: '',
    release_year: new Date().getFullYear(),
    available_pc: false,
    available_xbox: false,
    available_ps: false,
    available_nintendo: false,
  }
}
</script>

<template>
  <form @submit.prevent="handleSubmit" class="grid gap-4">
    <!-- ---------------------------------- Title --------------------------------- -->
    <div>
      <label for="title" class="text-text-primary mb-1.5 block text-sm font-medium"> Titel </label>
      <input
        v-model="form.title"
        required
        id="title"
        name="title"
        type="text"
        placeholder="T.ex. Hades II"
        class="border-border-line bg-page-background text-text-primary focus:border-accent w-full rounded-lg border px-3.5 py-2 text-sm focus:outline-none"
      />
    </div>

    <!-- -------------------------------- Developer ------------------------------- -->
    <div>
      <label for="developer" class="text-text-primary mb-1.5 block text-sm font-medium"> Utvecklare </label>
      <input
        v-model="form.developer"
        required
        id="developer"
        name="developer"
        type="text"
        placeholder="T.ex. Supergiant Games"
        class="border-border-line bg-page-background text-text-primary focus:border-accent w-full rounded-lg border px-3.5 py-2 text-sm focus:outline-none"
      />
    </div>

    <!-- ------------------------------ Release year ------------------------------ -->
    <div>
      <label for="release_year" class="text-text-primary mb-1.5 block text-sm font-medium"> År </label>
      <input
        v-model.number="form.release_year"
        required
        id="release_year"
        name="release_year"
        type="number"
        min="1950"
        max="2100"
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
          <input
            v-model="form.available_pc"
            type="checkbox"
            name="available"
            value="pc"
            class="accent-accent h-4 w-4 rounded"
          />
          <span>PC</span>
        </label>
        <label
          class="border-border-line bg-page-background hover:border-accent flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm"
        >
          <input
            v-model="form.available_xbox"
            type="checkbox"
            name="available"
            value="xbox"
            class="accent-accent h-4 w-4 rounded"
          />
          <span>Xbox</span>
        </label>
        <label
          class="border-border-line bg-page-background hover:border-accent flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm"
        >
          <input
            v-model="form.available_ps"
            type="checkbox"
            name="available"
            value="ps"
            class="accent-accent h-4 w-4 rounded"
          />
          <span>PlayStation</span>
        </label>
        <label
          class="border-border-line bg-page-background hover:border-accent flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm"
        >
          <input
            v-model="form.available_nintendo"
            type="checkbox"
            name="available"
            value="nintendo"
            class="accent-accent h-4 w-4 rounded"
          />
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
</template>
