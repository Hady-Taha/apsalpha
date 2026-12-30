<script setup>
import { watch } from 'vue'
import { RouterView, useRoute } from 'vue-router'
import { ScrollTrigger } from '@/lib/gsap'
import { useLocale } from '@/composables/useLocale'
import { sentence } from '@/lib/text'
import SiteHeader from '@/components/layout/SiteHeader.vue'
import SiteFooter from '@/components/layout/SiteFooter.vue'
import SearchOverlay from '@/components/layout/SearchOverlay.vue'

const route = useRoute()
const { locale, t, u } = useLocale()

// <html lang dir> follow the URL locale so RTL layout, fonts and assistive tech stay in sync.
watch(
  locale,
  (value) => {
    document.documentElement.lang = value
    document.documentElement.dir = value === 'ar' ? 'rtl' : 'ltr'
  },
  { immediate: true },
)

watch(
  () => [route.name, locale.value],
  () => {
    const c = t.value
    const menu = (locale.value === 'ar' ? [...c.header.menu].reverse() : c.header.menu).map((item) => ({ label: sentence(item.label) }))
    const page = route.meta.page
    const slug = route.params.slug || (typeof route.name === 'string' ? route.name.split(':')[2] : '')
    const titles = {
      home: menu[0].label,
      services: menu[2].label,
      news: menu[3].label,
      contact: menu[4].label,
      service: c.services[slug]?.title,
      post: c.posts[slug]?.title,
      'not-found': u.value.notFound,
    }
    document.title = `${titles[page] || menu[0].label} - APS`
  },
  { immediate: true },
)

// Recalculate trigger positions once the incoming page has laid out.
const onPageEntered = () => ScrollTrigger.refresh()
</script>

<template>
  <a href="#main" class="skip-link">{{ u.skip }}</a>
  <SiteHeader />
  <main id="main" class="relative z-10">
    <RouterView v-slot="{ Component, route: current }">
      <Transition name="page" mode="out-in" @after-enter="onPageEntered">
        <component :is="Component" :key="current.path" />
      </Transition>
    </RouterView>
  </main>
  <SiteFooter />
  <SearchOverlay />
</template>

<style scoped>
.skip-link {
  position: fixed;
  top: 0.5rem;
  inset-inline-start: 0.5rem;
  z-index: 100;
  padding: 0.75rem 1.25rem;
  border-radius: 0.5rem;
  background: var(--color-ink);
  color: #fff;
  font-weight: 600;
  transform: translateY(-200%);
}
.skip-link:focus {
  transform: none;
}
</style>
