<script setup lang="ts">
import type { RouteLocationRaw } from 'vue-router'

defineProps<{
  to: RouteLocationRaw
}>()
</script>

<template>
  <RouterLink
    :to="to"
    class="text-text-secondary hover:text-text-primary rounded-full px-3.5 py-1.5 text-sm font-medium transition hover:bg-white/10"
    exact-active-class="!bg-accent !text-slate-950 font-semibold"
  >
    <slot />
  </RouterLink>
</template>

<style scoped></style>
