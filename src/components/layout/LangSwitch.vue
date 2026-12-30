<script setup>
import { RouterLink } from 'vue-router'
import { useLocale } from '@/composables/useLocale'

defineProps({ tone: { type: String, default: 'light' } }) // light surface | dark surface

const { locale, t, u, switchTo } = useLocale()

// The original offers "English" and "Arabic"; the codes keep the control compact.
const options = [
  { code: 'en', short: 'EN', index: 0 },
  { code: 'ar', short: 'AR', index: 1 },
]
</script>

<template>
  <div class="lang" :class="`is-${tone}`" role="group" :aria-label="u.language">
    <RouterLink
      v-for="option in options"
      :key="option.code"
      :to="switchTo(option.code)"
      :hreflang="option.code"
      :title="t.header.langOptions[option.index]"
      :aria-label="t.header.langOptions[option.index]"
      :aria-current="locale === option.code ? 'true' : null"
      class="lang-option"
      :class="{ 'is-current': locale === option.code }"
    >
      {{ option.short }}
    </RouterLink>
  </div>
</template>

<style scoped>
.lang {
  display: inline-flex;
  align-items: center;
  font-size: 0.8125rem;
  font-weight: 600;
  line-height: 1;
}
.lang-option {
  padding: 0.375rem 0.5rem;
  color: var(--color-pale);
  transition: color 0.3s;
}
.lang-option + .lang-option {
  border-inline-start: 1px solid var(--color-line);
}
.lang-option:hover,
.lang-option.is-current {
  color: var(--color-ink);
}
.is-dark .lang-option {
  color: rgb(255 255 255 / 0.55);
}
.is-dark .lang-option + .lang-option {
  border-inline-start-color: rgb(255 255 255 / 0.25);
}
.is-dark .lang-option:hover,
.is-dark .lang-option.is-current {
  color: #fff;
}
</style>
