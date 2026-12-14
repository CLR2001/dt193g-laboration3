<script setup>
import NavLink from './NavLink.vue'

const navItems = [
  { label: 'Start', to: '/' },
  { label: 'Katalog', to: '/games' },
  { label: 'Info', to: '/info' },
]
</script>

<template>
  <header class="fixed inset-x-0 top-4 z-50 px-4">
    <div
      class="bg-header-glass border-border-line mx-auto flex max-w-4xl items-center justify-between rounded-full border px-6 py-3 shadow-lg backdrop-blur-md"
    >
      <RouterLink
        to="/"
        class="hidden items-center gap-2 text-sm font-bold tracking-wider text-white uppercase min-[401px]:flex"
      >
        <span class="bg-accent h-2.5 w-2.5 rounded-full shadow-[0_0_8px_var(--color-accent)]"></span>
        Games API
      </RouterLink>

      <nav class="flex w-full items-center justify-between gap-2 min-[401px]:w-auto sm:gap-4">
        <NavLink v-for="item in navItems" :key="item.label" :to="item.to">{{ item.label }}</NavLink>
      </nav>
    </div>
  </header>
</template>

<style scoped></style>
