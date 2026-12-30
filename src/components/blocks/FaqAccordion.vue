<script setup>
import { ref } from 'vue'
import { Plus } from 'lucide-vue-next'
import { gsap, prefersReducedMotion } from '@/lib/gsap'

defineProps({
  items: { type: Array, required: true }, // [{ q, a }]
  idPrefix: { type: String, default: 'faq' },
})

const open = ref(0)
const toggle = (index) => (open.value = open.value === index ? -1 : index)

// Height is animated by GSAP so the panel can close from, and open to, its natural size.
function onEnter(el, done) {
  if (prefersReducedMotion()) return done()
  gsap.fromTo(el, { height: 0 }, { height: 'auto', duration: 0.65, ease: 'power3.inOut', onComplete: done })
  gsap.fromTo(el.firstElementChild, { y: 16, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.6, delay: 0.15 })
}
function onLeave(el, done) {
  gsap.killTweensOf([el, el.firstElementChild])
  if (prefersReducedMotion()) return done()
  gsap.to(el, { height: 0, duration: 0.5, ease: 'power3.inOut', onComplete: done })
}
</script>

<template>
  <div class="border-b border-ink/15">
    <div v-for="(item, index) in items" :key="index" class="faq-item border-t border-ink/15" :class="{ 'is-open': open === index }">
      <h3>
        <button
          :id="`${idPrefix}-q-${index}`"
          type="button"
          class="flex w-full cursor-pointer items-center justify-between gap-6 py-6 text-start lg:py-7"
          :aria-expanded="open === index"
          :aria-controls="`${idPrefix}-a-${index}`"
          @click="toggle(index)"
        >
          <span class="faq-question display display-md">{{ item.q }}</span>
          <span class="faq-toggle" aria-hidden="true"><Plus class="size-5" :stroke-width="2" /></span>
        </button>
      </h3>
      <Transition :css="false" @enter="onEnter" @leave="onLeave">
        <div
          v-show="open === index"
          :id="`${idPrefix}-a-${index}`"
          role="region"
          :aria-labelledby="`${idPrefix}-q-${index}`"
          class="overflow-hidden"
        >
          <p class="measure pb-8 lg:pb-9">{{ item.a }}</p>
        </div>
      </Transition>
    </div>
  </div>
</template>

<style scoped>
.faq-question {
  transition: color 0.3s;
}
button:hover .faq-question,
.faq-item.is-open .faq-question {
  color: var(--color-cobalt);
}
.faq-toggle {
  display: grid;
  place-items: center;
  flex: none;
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 0.375rem;
  background: #fff;
  color: var(--color-ink);
  transition: background-color 0.4s;
}
.faq-toggle svg {
  transition: transform 0.6s var(--ease-expo);
}
.faq-item.is-open .faq-toggle {
  background: var(--color-orange);
}
.faq-item.is-open .faq-toggle svg {
  transform: rotate(45deg);
}
</style>
