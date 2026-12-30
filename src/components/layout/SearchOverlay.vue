<script setup>
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { ArrowUpRight, X } from 'lucide-vue-next'
import { gsap, prefersReducedMotion } from '@/lib/gsap'
import { useLocale } from '@/composables/useLocale'
import { useSearch } from '@/composables/useSearch'

const route = useRoute()
const { t, u, to } = useLocale()
const { search, closeSearch } = useSearch()
const input = ref(null)

// Everything the site can be searched for: the six services and the news posts.
const index = computed(() => [
  ...t.value.servicesPage.items.map((item) => ({
    title: item.title,
    text: item.excerpt,
    group: t.value.servicesPage.label,
    to: to(`/${item.slug}`),
  })),
  ...t.value.newsPage.posts.map((post) => ({
    title: post.title,
    text: post.excerpt,
    group: t.value.newsPage.title,
    to: to(`/${post.slug}`),
  })),
])

const results = computed(() => {
  const query = search.query.trim().toLowerCase()
  if (!query) return index.value
  return index.value.filter((entry) => `${entry.title} ${entry.text}`.toLowerCase().includes(query))
})

function onKey(event) {
  if (event.key === 'Escape') closeSearch()
}

watch(
  () => search.open,
  async (open) => {
    document.body.classList.toggle('is-locked', open)
    if (open) {
      window.addEventListener('keydown', onKey)
      await nextTick()
      input.value?.focus()
    } else {
      window.removeEventListener('keydown', onKey)
    }
  },
)
watch(() => route.fullPath, closeSearch)
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))

function onEnter(el, done) {
  if (prefersReducedMotion()) return done()
  gsap
    .timeline({ onComplete: done })
    .fromTo(el, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 0.65, ease: 'power4.inOut' })
    .from(el.querySelectorAll('[data-in]'), { y: 24, autoAlpha: 0, duration: 0.6, stagger: 0.07 }, 0.3)
}
function onLeave(el, done) {
  gsap.killTweensOf([el, ...el.querySelectorAll('[data-in]')])
  if (prefersReducedMotion()) return done()
  gsap.to(el, { autoAlpha: 0, duration: 0.3, onComplete: done })
}
</script>

<template>
  <Teleport to="body">
    <Transition :css="false" @enter="onEnter" @leave="onLeave">
      <div
        v-if="search.open"
        class="fixed inset-0 z-[70] overflow-y-auto bg-ink text-white"
        role="dialog"
        aria-modal="true"
        :aria-label="u.search"
      >
        <div class="shell py-8 lg:py-12">
          <div class="flex justify-end">
            <button type="button" class="grid size-12 cursor-pointer place-items-center rounded-lg transition-colors hover:bg-white/10" :aria-label="u.searchClose" @click="closeSearch">
              <X class="size-7" aria-hidden="true" />
            </button>
          </div>

          <form class="mt-6 lg:mt-12" role="search" data-in @submit.prevent>
            <label class="sr-only" for="site-search">{{ u.search }}</label>
            <input
              id="site-search"
              ref="input"
              v-model="search.query"
              type="search"
              autocomplete="off"
              :placeholder="t.header.searchPlaceholder"
              class="search-input display display-lg w-full"
            />
          </form>

          <ul class="mt-8 lg:mt-12" data-in aria-live="polite">
            <li v-for="entry in results" :key="entry.to" class="border-b border-white/12">
              <RouterLink :to="entry.to" class="group grid gap-x-8 gap-y-1 py-5 md:grid-cols-[9rem_1fr_auto] md:items-center">
                <span class="tag on-dark">{{ entry.group }}</span>
                <span class="display display-md text-white! transition-colors group-hover:text-aqua!">{{ entry.title }}</span>
                <ArrowUpRight class="hidden size-5 text-aqua transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 md:block rtl:-scale-x-100" aria-hidden="true" />
              </RouterLink>
            </li>
            <li v-if="!results.length" class="py-6 text-mist">{{ u.searchEmpty }}</li>
          </ul>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.search-input {
  padding-block: 1rem;
  border-bottom: 2px solid rgb(255 255 255 / 0.25);
  background: transparent;
  color: #fff;
  transition: border-color 0.3s;
}
.search-input::placeholder {
  color: rgb(255 255 255 / 0.35);
}
.search-input:focus {
  outline: none;
  border-bottom-color: var(--color-aqua);
}
.search-input::-webkit-search-cancel-button {
  display: none;
}
</style>
