<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import { gsap } from '@/lib/gsap'
import { revealLines } from '@/lib/reveals'
import { useMotion } from '@/composables/useMotion'
import { useLocale } from '@/composables/useLocale'
import { image, imageSet } from '@/content'
import SectionLabel from '@/components/ui/SectionLabel.vue'

defineProps({
  label: { type: String, default: '' },
  title: { type: String, required: true },
  crumbs: { type: Array, default: () => [] }, // [{ label, to? }] — the last one is the current page
  photo: { type: String, default: '' }, // file base name in /public/images
})

const { u } = useLocale()
const root = ref(null)

useMotion(root, ({ root: el }) => {
  const q = gsap.utils.selector(el)
  revealLines(q('.page-title')[0], { scroll: false, delay: 0.1 })
  gsap.from(q('[data-fade]'), { y: 18, autoAlpha: 0, duration: 0.9, stagger: 0.1, delay: 0.15 })
  if (!q('.page-media').length) return
  gsap.from(q('.page-media'), { '--wipe': '100%', duration: 1.3, ease: 'power4.inOut', delay: 0.15 })
  gsap.from(q('.page-end'), { scaleY: 0, duration: 1.1, ease: 'power4.inOut', delay: 0.45 })
  gsap.from(q('.page-photo'), { scale: 1.18, duration: 2.2, ease: 'power2.out', delay: 0.15 })
  gsap.fromTo(
    q('.page-photo'),
    { yPercent: -5 },
    { yPercent: 5, ease: 'none', scrollTrigger: { trigger: q('.page-band')[0], start: 'top bottom', end: 'bottom top', scrub: true } },
  )
})
</script>

<template>
  <section ref="root" class="page-hero">
    <div class="shell">
      <div class="grid gap-y-6 lg:grid-cols-12 lg:items-end lg:gap-x-10">
        <div class="lg:col-span-9">
          <SectionLabel v-if="label" data-fade>{{ label }}</SectionLabel>
          <h1 class="page-title display display-xl max-w-[22ch]" :class="label ? 'mt-5' : ''">{{ title }}</h1>
        </div>

        <nav v-if="crumbs.length" :aria-label="u.breadcrumb" class="lg:col-span-3 lg:justify-self-end lg:pb-2" data-fade>
          <ol class="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[0.9375rem] font-medium">
            <li v-for="(crumb, index) in crumbs" :key="index" class="flex items-center gap-x-2.5">
              <span v-if="index" class="text-pale" aria-hidden="true">/</span>
              <RouterLink v-if="crumb.to" :to="crumb.to" class="transition-colors hover:text-cobalt">{{ crumb.label }}</RouterLink>
              <span v-else class="text-ink" aria-current="page">{{ crumb.label }}</span>
            </li>
          </ol>
        </nav>
      </div>

      <!-- the photograph, with a box parked at its end -->
      <div v-if="photo" class="page-band mt-10 flex gap-2 lg:mt-14">
        <div class="page-media frame box relative min-w-0 grow overflow-hidden bg-steel">
          <img class="page-photo" :src="image(photo)" :srcset="imageSet(photo)" sizes="92vw" alt="" fetchpriority="high" decoding="async" />
        </div>
        <span class="page-end box ribs hidden sm:block" aria-hidden="true" />
      </div>
      <div v-else class="mt-10 border-t border-line lg:mt-14" />
    </div>
  </section>
</template>

<style scoped>
.page-hero {
  padding-top: calc(var(--header-h) + 2.5rem);
}
@media (min-width: 1024px) {
  .page-hero {
    padding-top: calc(var(--header-h) + 3.5rem);
  }
}
.page-band {
  height: 14rem;
}
@media (min-width: 640px) {
  .page-band {
    height: 19rem;
  }
}
@media (min-width: 1024px) {
  .page-band {
    height: clamp(21rem, 46vh, 28rem);
  }
}
.page-photo {
  position: absolute;
  inset: -8% 0 auto;
  width: 100%;
  height: 116%;
  object-fit: cover;
}
.page-end {
  flex: none;
  width: clamp(3.5rem, 11vw, 10rem);
  background-color: var(--color-cobalt);
  transform-origin: bottom;
}
</style>
