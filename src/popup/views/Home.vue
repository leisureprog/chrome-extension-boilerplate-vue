<script setup lang="ts">
const message = ref('Hello, world')
const counter = ref(0)
const bgPing = ref<string>('—')

function increment() {
  counter.value++
}

onMounted(async () => {
  try {
    const res = await chrome.runtime.sendMessage({ type: 'PING' })
    bgPing.value = res?.reply ?? 'no reply'
  } catch (e) {
    bgPing.value = 'background unavailable'
  }
})
</script>

<template>
  <section class="space-y-4">
    <div class="text-center">
      <h2 class="text-xl font-bold text-brand-700">{{ message }} 👋</h2>
      <p class="text-xs text-gray-500 mt-1">Vue 3 · Composition API · TS · Tailwind</p>
    </div>

    <div class="bg-gray-50 rounded-lg p-3 flex items-center justify-between">
      <span class="text-sm">Counter:</span>
      <div class="flex items-center gap-2">
        <span class="font-mono text-brand-600 font-semibold">{{ counter }}</span>
        <button
          @click="increment"
          class="px-3 py-1 bg-brand-500 text-white text-xs rounded hover:bg-brand-600 transition">
          +1
        </button>
      </div>
    </div>

    <div class="text-xs text-gray-600 bg-gray-50 rounded-lg p-3">
      <div class="font-medium mb-1">Background ping:</div>
      <code class="text-brand-700">{{ bgPing }}</code>
    </div>
  </section>
</template>
