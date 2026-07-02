<script setup lang="ts"></script>

<template>
  <div class="flex flex-col h-full bg-white text-gray-900">
    <header class="bg-brand-600 text-white px-4 py-3 flex items-center justify-between">
      <h1 class="text-sm font-semibold">Extension Boilerplate</h1>
      <nav class="flex gap-2 text-xs">
        <RouterLink to="/" class="px-2 py-1 rounded hover:bg-brand-700" active-class="bg-brand-700"> Home </RouterLink>
        <RouterLink to="/about" class="px-2 py-1 rounded hover:bg-brand-700" active-class="bg-brand-700">
          About
        </RouterLink>
      </nav>
    </header>

    <main class="flex-1 p-4">
      <RouterView />
    </main>
  </div>
</template>
