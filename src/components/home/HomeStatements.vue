<script setup>
import { computed, ref } from 'vue'
import { Eye, Target } from 'lucide-vue-next'
import { useReveals } from '@/composables/useMotion'
import { useLocale } from '@/composables/useLocale'
import { sentence } from '@/lib/text'
import FramedImage from '@/components/ui/FramedImage.vue'

const { t } = useLocale()
const root = ref(null)
useReveals(root)

const statements = computed(() => t.value.home.statements)
const icons = [Target, Eye]
</script>

<template>
  <section ref="root" class="section">
    <div class="shell grid gap-y-12 lg:grid-cols-12 lg:items-center lg:gap-x-10">
      <div class="lg:col-span-6">
        <article v-for="(item, index) in statements" :key="index" :class="index ? 'mt-10 border-t border-line pt-10 lg:mt-12 lg:pt-12' : ''">
          <div class="flex items-center gap-4">
            <span class="plate" aria-hidden="true"><component :is="icons[index]" class="size-6" :stroke-width="1.75" /></span>
            <h2 class="display display-lg">{{ sentence(item.title) }}</h2>
          </div>
          <p class="lead mt-6" data-reveal="fade">{{ item.text }}</p>
        </article>
      </div>

      <div class="lg:col-span-5 lg:col-start-8">
        <div class="stack is-flipped">
          <span class="stack-block ribs" aria-hidden="true" />
          <FramedImage name="port-cargo-ship" alt="" ratio="aspect-[4/5]" sizes="(min-width: 1024px) 38vw, 90vw" :parallax="6" />
        </div>
      </div>
    </div>
  </section>
</template>
