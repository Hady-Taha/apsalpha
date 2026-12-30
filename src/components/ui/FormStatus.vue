<script setup>
import { computed } from 'vue'
import { useLocale } from '@/composables/useLocale'

const props = defineProps({ status: { type: String, default: 'idle' } })
const { u } = useLocale()

const message = computed(
  () => ({ invalid: u.value.formError, sent: u.value.formSent, mail: u.value.formMail, failed: u.value.formFailed })[props.status] || '',
)
const isError = computed(() => props.status === 'invalid' || props.status === 'failed')
</script>

<template>
  <p
    role="status"
    aria-live="polite"
    class="text-sm font-medium"
    :class="[isError ? 'text-[#b23a26]' : 'text-cobalt', message ? 'border-s-2 ps-3' : '', isError ? 'border-[#b23a26]' : 'border-cobalt']"
  >
    {{ message }}
  </p>
</template>
