<script setup lang="ts">
const stack = [
  { name: 'Vue 3', desc: 'Composition API + <script setup>' },
  { name: 'vue-router', desc: 'Memory history routing' },
  { name: 'TypeScript', desc: 'Strict mode' },
  { name: 'TailwindCSS', desc: 'Utility-first styling' },
  { name: 'Webpack 5', desc: 'Modular bundling' },
]
</script>

<template>
  <section>
    <h2 class="text-lg font-semibold mb-3">About</h2>
    <ul class="space-y-2">
      <li
        v-for="item in stack"
        :key="item.name"
        class="flex justify-between items-center text-sm border-b border-gray-100 pb-2">
        <span class="font-medium text-gray-800">{{ item.name }}</span>
        <span class="text-xs text-gray-500">{{ item.desc }}</span>
      </li>
    </ul>
  </section>
</template>
