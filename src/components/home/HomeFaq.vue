<script setup>
import { computed, ref } from 'vue'
import { useReveals } from '@/composables/useMotion'
import { useLocale } from '@/composables/useLocale'
import { sentence } from '@/lib/text'
import SectionLabel from '@/components/ui/SectionLabel.vue'
import FaqAccordion from '@/components/blocks/FaqAccordion.vue'

const { t } = useLocale()
const root = ref(null)
useReveals(root)

const faq = computed(() => t.value.home.faq)
</script>

<template>
  <section ref="root" class="bg-steel">
    <div class="shell section grid gap-y-10 lg:grid-cols-12 lg:gap-x-10">
      <div class="lg:col-span-5">
        <div class="lg:sticky lg:top-32">
          <SectionLabel v-if="faq.label">{{ sentence(faq.label) }}</SectionLabel>
          <h2 class="display display-xl" :class="faq.label ? 'mt-5' : ''" data-reveal="lines">{{ sentence(faq.title) }}</h2>
        </div>
      </div>
      <div class="lg:col-span-6 lg:col-start-7">
        <FaqAccordion :items="faq.items" />
      </div>
    </div>
  </section>
</template>
