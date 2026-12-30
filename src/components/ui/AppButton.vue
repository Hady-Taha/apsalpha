<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { ArrowUpRight } from 'lucide-vue-next'

const props = defineProps({
  to: { type: [String, Object], default: null },
  href: { type: String, default: null },
  type: { type: String, default: 'button' },
  variant: { type: String, default: 'orange' }, // orange | navy | white | outline | glass
  compact: { type: Boolean, default: false },
  icon: { type: Boolean, default: false },
})

const tag = computed(() => (props.to ? RouterLink : props.href ? 'a' : 'button'))
const bindings = computed(() => {
  if (props.to) return { to: props.to }
  if (props.href) return { href: props.href }
  return { type: props.type }
})
</script>

<template>
  <component :is="tag" v-bind="bindings" class="btn" :class="[`btn-${variant}`, { 'btn-compact': compact, 'has-icon': icon }]">
    <span><slot /></span>
    <span v-if="icon" class="btn-icon" aria-hidden="true"><ArrowUpRight class="size-[1.125rem]" :stroke-width="2.25" /></span>
  </component>
</template>
