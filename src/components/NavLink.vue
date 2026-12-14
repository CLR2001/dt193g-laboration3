<script setup lang="ts">
import type { RouteLocationRaw } from 'vue-router'

defineProps<{
  to: RouteLocationRaw
}>()
</script>

<template>
  <RouterLink
    :to="to"
    class="rounded-full px-3.5 py-1.5 text-sm font-medium text-white/80 transition hover:bg-white/10 hover:text-white"
    exact-active-class="!bg-accent !text-slate-950 font-semibold"
  >
    <slot />
  </RouterLink>
</template>

<style scoped></style>
