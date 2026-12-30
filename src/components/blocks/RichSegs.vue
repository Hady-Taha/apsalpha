<script setup>
// Inline runs of an article paragraph, exactly as authored: text, bold, links, line breaks.
defineProps({ segs: { type: Array, required: true } })
</script>

<template>
  <template v-for="(seg, index) in segs" :key="index">
    <br v-if="seg.br" />
    <a v-else-if="seg.href" :href="seg.href" target="_blank" rel="noopener noreferrer">{{ seg.text }}</a>
    <strong v-else-if="seg.strong">{{ seg.text }}</strong>
    <template v-else>{{ seg.text }}</template>
  </template>
</template>
