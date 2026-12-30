<script setup>
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { ArrowDown } from 'lucide-vue-next'
import { gsap } from '@/lib/gsap'
import { revealLines } from '@/lib/reveals'
import { useMotion } from '@/composables/useMotion'
import { useLocale } from '@/composables/useLocale'
import { image, imageSet } from '@/content'
import { sentence } from '@/lib/text'
import AppButton from '@/components/ui/AppButton.vue'

const { t, to } = useLocale()
const root = ref(null)
const hero = computed(() => t.value.home.hero)

// The original breaks its headline in two; the break is kept, the capitals are not.
const lines = computed(() => {
  const words = sentence(hero.value.tagline.join(' ')).split(' ')
  let at = 0
  return hero.value.tagline.map((line) => {
    const count = line.split(' ').length
    const out = words.slice(at, at + count).join(' ')
    at += count
    return out
  })
})

// One sequence on load: the container doors swing open on the yard (the
// right-hand door leads, as on a real box), then the headline rises.
useMotion(root, ({ root: el }) => {
  const q = gsap.utils.selector(el)
  q('.hero-line').forEach((line, index) => revealLines(line, { scroll: false, delay: 0.75 + index * 0.12 }))

  gsap
    .timeline({ delay: 0.15 })
    .fromTo(q('.door-right'), { scaleX: 1 }, { scaleX: 0, duration: 1.35, ease: 'power3.inOut' }, 0)
    .fromTo(q('.door-left'), { scaleX: 1 }, { scaleX: 0, duration: 1.35, ease: 'power3.inOut' }, 0.14)
    .from(q('.hero-photo'), { scale: 1.14, duration: 2.6, ease: 'power2.out' }, 0.1)
    .from(q('[data-in]'), { autoAlpha: 0, y: 20, duration: 0.9, stagger: 0.1 }, 0.85)

  gsap.to(q('.hero-photo'), {
    yPercent: 8,
    ease: 'none',
    scrollTrigger: { trigger: q('.hero-panel')[0], start: 'top top', end: 'bottom top', scrub: true },
  })
})
</script>

<template>
  <section ref="root" class="hero">
    <div class="hero-panel">
      <img
        class="hero-photo"
        :src="image('hero-container-yard')"
        :srcset="imageSet('hero-container-yard')"
        sizes="100vw"
        alt=""
        fetchpriority="high"
        decoding="async"
      />
      <span class="hero-shade" aria-hidden="true" />
      <div class="door door-left" aria-hidden="true"><span class="rod" /><span class="rod" /></div>
      <div class="door door-right" aria-hidden="true"><span class="rod" /><span class="rod" /></div>

      <div class="hero-in">
        <div class="hero-title">
          <h1 class="tag on-dark" data-in>{{ hero.title }}</h1>
          <div class="mt-5">
            <p class="hero-line display display-2xl text-white">{{ lines[0] }}</p>
            <p class="hero-line display display-2xl text-white">{{ lines.slice(1).join(' ') }}</p>
          </div>
        </div>

        <!-- the company's own details, where the reference shows a client count -->
        <div class="hero-card" data-in>
          <img class="hero-thumb" :src="image('contact-header', 'sm')" alt="" width="160" height="160" decoding="async" />
          <div class="min-w-0">
            <p class="flex items-center gap-2 font-semibold text-white">
              <span class="size-2 shrink-0 rounded-full bg-[#4ade80]" aria-hidden="true" />
              {{ t.header.workingHours }}
            </p>
            <p class="mt-1.5 text-[0.8125rem] text-white/75">{{ t.header.directCallLabel }}</p>
            <a :href="`tel:${t.header.phone}`" class="font-semibold text-white transition-colors hover:text-mist" dir="ltr">{{ t.header.phone }}</a>
          </div>
        </div>

        <div class="hero-foot" data-in>
          <p class="hero-blurb">{{ t.footer.blurb }}</p>
          <div class="mt-6 flex flex-wrap gap-3">
            <AppButton :to="to('/#getqute')">{{ t.header.quoteCta }}</AppButton>
            <AppButton :to="to('/services')" variant="glass">{{ sentence(hero.cta) }}</AppButton>
          </div>
        </div>

        <RouterLink :to="to('/#about')" class="hero-down" :aria-label="t.home.about.label" :title="t.home.about.label" data-in>
          <ArrowDown class="size-5" aria-hidden="true" />
        </RouterLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* A single rounded photograph fills the first screen; the site header sits on it. */
.hero {
  --hero-inset: 0.625rem;
  --hero-pad: calc(clamp(1.25rem, 4vw, 4rem) - var(--hero-inset));
  padding: var(--hero-inset) var(--hero-inset) 0;
}
.hero-panel {
  position: relative;
  display: flex;
  overflow: hidden;
  min-height: min(calc(100svh - var(--hero-inset) * 2), 46rem);
  border-radius: 1.5rem;
  background: var(--color-ink);
  isolation: isolate;
}
.hero-photo {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
/* darker where the words sit: under the menu, behind the headline, along the base */
.hero-shade {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(180deg, rgb(8 27 45 / 0.6) 0%, rgb(8 27 45 / 0) 28%),
    linear-gradient(0deg, rgb(8 27 45 / 0.78) 0%, rgb(8 27 45 / 0) 50%),
    linear-gradient(90deg, rgb(8 27 45 / 0.74) 0%, rgb(8 27 45 / 0.34) 55%, rgb(8 27 45 / 0.08) 100%);
}
[dir='rtl'] .hero-shade {
  transform: scaleX(-1);
}

.hero-in {
  position: relative;
  z-index: 2;
  display: grid;
  grid-template-rows: auto auto 1fr auto;
  width: 100%;
  max-width: calc(90rem - var(--hero-inset) * 2);
  margin-inline: auto;
  padding: 6.75rem var(--hero-pad) 1.5rem;
  color: rgb(255 255 255 / 0.88);
}
.hero-title {
  margin-top: 1.25rem;
}
.hero-card {
  display: flex;
  align-items: center;
  gap: 0.875rem;
  width: fit-content;
  max-width: 100%;
  margin-top: 1.5rem;
  padding: 0.625rem;
  padding-inline-end: 1.25rem;
  border: 1px solid rgb(255 255 255 / 0.22);
  border-radius: 1.125rem;
  background: rgb(255 255 255 / 0.14);
  backdrop-filter: blur(14px) saturate(1.3);
  font-size: 0.9375rem;
  line-height: 1.35;
}
.hero-thumb {
  flex: none;
  width: 4.5rem;
  height: 4.5rem;
  border-radius: 0.75rem;
  object-fit: cover;
  object-position: 50% 85%;
}
.hero-foot {
  grid-row: 4;
  margin-top: 2rem;
}
.hero-blurb {
  max-width: 27rem;
  font-size: 1rem;
  line-height: 1.55;
}
.hero-down {
  display: none;
  place-items: center;
  width: 3.5rem;
  height: 3.5rem;
  border: 1.5px solid rgb(255 255 255 / 0.7);
  border-radius: 50%;
  color: #fff;
  transition: background-color 0.4s, color 0.4s, border-color 0.4s;
}
.hero-down:hover {
  border-color: #fff;
  background: #fff;
  color: var(--color-ink);
}
.hero-down svg {
  transition: transform 0.5s var(--ease-expo);
}
.hero-down:hover svg {
  transform: translateY(3px);
}

@media (min-width: 1024px) {
  .hero {
    --hero-inset: 0.875rem;
  }
  .hero-panel {
    min-height: clamp(36rem, calc(100svh - var(--hero-inset) * 2), 56rem);
    border-radius: 1.75rem;
  }
  .hero-in {
    grid-template-columns: minmax(0, 1fr) auto;
    grid-template-rows: auto 1fr auto;
    column-gap: 2.5rem;
    padding-top: 8.5rem;
    padding-bottom: 2.75rem;
  }
  .hero-title {
    margin-top: clamp(1rem, 7vh, 5rem);
  }
  .hero-card {
    align-self: end;
    justify-self: end;
    width: 20.5rem;
    margin-top: 0;
    padding: 0.75rem;
    padding-inline-end: 1.25rem;
  }
  .hero-thumb {
    width: 5.5rem;
    height: 5.5rem;
  }
  .hero-foot {
    grid-row: 3;
    grid-column: 1;
    margin-top: 0;
  }
  .hero-down {
    display: grid;
    grid-row: 3;
    grid-column: 2;
    align-self: end;
    justify-self: end;
  }
}

/* Two container doors, hinged on the outer edges. Open by default so the
   photograph is there without motion; the load sequence closes then swings them. */
.door {
  position: absolute;
  z-index: 1;
  top: 0;
  bottom: 0;
  width: 50.1%;
  background-color: var(--color-cobalt);
  background-image: linear-gradient(
    90deg,
    rgb(255 255 255 / 0.07) 0 40%,
    rgb(0 0 0 / 0.12) 50% 90%,
    rgb(255 255 255 / 0.07) 100%
  );
  background-size: 3.5rem 100%;
  transform: scaleX(0);
  will-change: transform;
}
.door-left {
  left: 0;
  transform-origin: left center;
  box-shadow: inset -2px 0 0 rgb(0 0 0 / 0.28);
}
.door-right {
  right: 0;
  transform-origin: right center;
}
/* locking rods and their handles */
.rod {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 0.5rem;
  background: #1f6fa9;
  box-shadow: 2px 0 0 rgb(0 0 0 / 0.2);
}
.rod::after {
  content: '';
  position: absolute;
  top: 58%;
  left: -0.625rem;
  width: 1.75rem;
  height: 0.5rem;
  border-radius: 1px;
  background: #cfd9e3;
}
.door-left .rod:nth-child(1) {
  right: 12%;
}
.door-left .rod:nth-child(2) {
  right: 38%;
}
.door-right .rod:nth-child(1) {
  left: 12%;
}
.door-right .rod:nth-child(2) {
  left: 38%;
}
</style>
