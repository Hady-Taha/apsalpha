<script setup>
import { computed, ref } from 'vue'
import { useReveals } from '@/composables/useMotion'
import { useLocale } from '@/composables/useLocale'
import { sentence } from '@/lib/text'
import SectionLabel from '@/components/ui/SectionLabel.vue'
import FramedImage from '@/components/ui/FramedImage.vue'

const { t } = useLocale()
const root = ref(null)
useReveals(root)

const about = computed(() => t.value.home.about)
</script>

<template>
  <!-- id kept from the original site so "#about" links still land here -->
  <section id="about" ref="root" class="section scroll-mt-16">
    <div class="shell grid gap-y-12 lg:grid-cols-12 lg:gap-x-10">
      <div class="lg:col-span-5">
        <div class="stack lg:sticky lg:top-28">
          <span class="stack-block ribs" aria-hidden="true" />
          <FramedImage name="contact-header" alt="" ratio="aspect-[5/4] lg:aspect-square" focus="50% 100%" sizes="(min-width: 1024px) 38vw, 90vw" />
        </div>
      </div>

      <div class="lg:col-span-6 lg:col-start-7 lg:pt-4">
        <SectionLabel>{{ about.label }}</SectionLabel>
        <h2 class="display display-xl mt-5" data-reveal="lines">{{ sentence(about.title) }}</h2>
        <p class="statement mt-8" data-reveal="fade">{{ about.paragraphs[0] }}</p>

        <div class="mt-8 grid gap-x-8 gap-y-5 sm:grid-cols-2" data-reveal="fade">
          <p v-for="(paragraph, index) in about.paragraphs.slice(1)" :key="index">{{ paragraph }}</p>
        </div>

        <p class="mt-10 flex flex-wrap items-baseline gap-x-4 gap-y-1 border-t border-line pt-6">
          <span class="display display-sm">{{ about.person.name }}</span>
          <span class="text-[0.9375rem]">{{ about.person.role }}</span>
        </p>
      </div>
    </div>
  </section>
</template>
