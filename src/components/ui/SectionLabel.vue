<script setup>
defineProps({
  tone: { type: String, default: 'light' }, // light surface | dark surface
  as: { type: String, default: 'p' },
})
</script>

<template>
  <component :is="as" class="tag" :class="{ 'on-dark': tone === 'dark' }"><slot /></component>
</template>
