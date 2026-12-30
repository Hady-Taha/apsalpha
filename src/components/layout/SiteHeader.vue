<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { Menu, Search, X } from 'lucide-vue-next'
import { useLocale } from '@/composables/useLocale'
import { useSearch } from '@/composables/useSearch'
import { sentence } from '@/lib/text'
import AppButton from '@/components/ui/AppButton.vue'
import LangSwitch from '@/components/layout/LangSwitch.vue'
import MobileMenu from '@/components/layout/MobileMenu.vue'

const route = useRoute()
const { t, u, to, isRtl } = useLocale()
const { openSearch } = useSearch()

// The Arabic menu is stored reversed on the original (a workaround for its LTR theme);
// in a true RTL layout the natural order is Home first.
const links = computed(() => {
  const labels = t.value.header.menu.map((item) => sentence(item.label))
  if (isRtl.value) labels.reverse()
  const [home, about, services, news, contact] = labels
  return [
    { label: home, to: to('/'), page: 'home' },
    { label: about, to: to('/#about'), page: 'about' },
    { label: services, to: to('/services'), page: 'services' },
    { label: news, to: to('/news'), page: 'news' },
    { label: contact, to: to('/contact'), page: 'contact' },
  ]
})

const activePage = computed(() => {
  const page = route.meta.page
  if (page === 'service') return 'services'
  if (page === 'post') return 'news'
  if (page === 'home' && route.hash === '#about') return 'about'
  return page
})

// ---- sticky behaviour: the contact strip slides away once the page moves,
//      and the whole header steps aside while reading down ----
const scrolled = ref(false)
const away = ref(false)
const menuOpen = ref(false)
let lastY = 0
let ticking = false

function measure() {
  const y = window.scrollY
  scrolled.value = y > 24
  away.value = !menuOpen.value && y > 560 && y > lastY
  lastY = y
  ticking = false
}
function onScroll() {
  if (ticking) return
  ticking = true
  requestAnimationFrame(measure)
}

onMounted(() => {
  measure()
  window.addEventListener('scroll', onScroll, { passive: true })
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  document.body.classList.remove('is-locked')
})

// on the home page the header rides on the hero photograph until the page moves
const over = computed(() => route.meta.page === 'home' && !scrolled.value && !menuOpen.value)

watch(menuOpen, (open) => document.body.classList.toggle('is-locked', open))
watch(() => route.fullPath, () => {
  menuOpen.value = false
  away.value = false
})
</script>

<template>
  <header class="site-header fixed inset-x-0 top-0 z-50" :class="{ 'is-scrolled': scrolled && !menuOpen, 'is-over': over, 'is-away': away }">
    <div class="strip">
      <div class="shell flex h-full items-center gap-x-7">
        <p class="flex items-center gap-2.5 text-white">
          <span class="size-1.5 bg-orange" aria-hidden="true" />
          {{ t.header.workingHours }}
        </p>
        <a :href="`tel:${t.header.phone}`" class="strip-link ms-auto">
          <span class="hidden sm:inline">{{ t.header.directCallLabel }}</span>
          <span class="text-white" dir="ltr">{{ t.header.phone }}</span>
        </a>
        <a :href="`mailto:${t.header.email}`" class="strip-link hidden md:flex">
          {{ t.header.emailLabel }}
          <span class="text-white">{{ t.header.email }}</span>
        </a>
      </div>
    </div>

    <div class="bar">
      <div class="shell flex h-full items-center gap-x-3">
        <RouterLink :to="to('/')" class="shrink-0" aria-label="APS — Alpha Projects & Services">
          <img src="/images/logo.png" alt="" width="550" height="226" class="logo h-auto" />
        </RouterLink>

        <nav class="nav mx-auto" :aria-label="u.mainNav">
          <ul class="nav-tray">
            <li v-for="link in links" :key="link.page">
              <RouterLink :to="link.to" class="nav-link" :class="{ 'is-active': activePage === link.page }">
                {{ link.label }}
              </RouterLink>
            </li>
          </ul>
        </nav>

        <div class="tools">
          <span class="me-1 hidden sm:inline-flex"><LangSwitch :tone="over ? 'dark' : 'light'" /></span>
          <button type="button" class="tool-btn" :aria-label="u.search" @click="openSearch()">
            <Search class="size-5" aria-hidden="true" />
          </button>
          <AppButton :to="to('/#getqute')" :variant="over ? 'white' : 'orange'" compact class="hidden sm:inline-flex">{{ t.header.quoteCta }}</AppButton>
          <button
            type="button"
            class="tool-btn menu-btn"
            :aria-label="menuOpen ? u.menuClose : u.menuOpen"
            :aria-expanded="menuOpen"
            aria-controls="mobile-menu"
            @click="menuOpen = !menuOpen"
          >
            <X v-if="menuOpen" class="size-5" aria-hidden="true" />
            <Menu v-else class="size-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>

    <MobileMenu :open="menuOpen" :links="links" :active-page="activePage" @close="menuOpen = false" />
  </header>
</template>

<style scoped>
.site-header {
  --strip-h: 2.5rem;
  transition: transform 0.6s var(--ease-expo);
}
.site-header.is-scrolled,
.site-header.is-over {
  transform: translateY(calc(var(--strip-h) * -1));
}
.site-header.is-away {
  transform: translateY(-101%);
}

.strip {
  height: var(--strip-h);
  background: var(--color-ink);
  color: rgb(255 255 255 / 0.62);
  font-size: 0.8125rem;
  font-weight: 500;
}
.strip-link {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: color 0.3s;
}
.strip-link.hidden {
  display: none;
}
@media (min-width: 768px) {
  .strip-link.hidden {
    display: flex;
  }
}
.strip-link:hover span {
  color: var(--color-aqua);
}

.bar {
  position: relative;
  height: calc(var(--header-h) - var(--strip-h));
  border-bottom: 1px solid var(--color-line);
  background: #fff;
  transition: background-color 0.45s, border-color 0.45s, box-shadow 0.45s, transform 0.6s var(--ease-expo);
}
.is-scrolled .bar {
  box-shadow: 0 10px 30px -18px rgb(10 34 56 / 0.35);
}
/* on the hero: no contact strip, and the bar drops a little into the photograph */
.is-over .bar {
  border-bottom-color: transparent;
  background: transparent;
  transform: translateY(0.625rem);
}
.logo {
  width: 7rem;
  transition: filter 0.35s;
}
/* the mark in white while it sits on the photograph */
.is-over .logo {
  filter: brightness(0) invert(1);
}

/* the menu: a row of pills, held in a glass tray while on the photograph */
.nav {
  display: none;
}
.nav-tray {
  display: flex;
  align-items: center;
  gap: 0.125rem;
  padding: 0.3125rem;
  border: 1px solid transparent;
  border-radius: 999px;
  transition: background-color 0.45s, border-color 0.45s;
}
.is-over .nav-tray {
  border-color: rgb(255 255 255 / 0.2);
  background: rgb(255 255 255 / 0.14);
  backdrop-filter: blur(14px) saturate(1.3);
}
.nav-link {
  display: grid;
  place-items: center;
  height: 2.375rem;
  padding-inline: 0.9375rem;
  border-radius: 999px;
  color: var(--color-ink);
  font-size: 0.9375rem;
  font-weight: 560;
  white-space: nowrap;
  transition: background-color 0.35s, color 0.35s;
}
.nav-link:hover {
  background: var(--color-steel);
}
.nav-link.is-active {
  background: var(--color-ink);
  color: #fff;
}
.is-over .nav-link {
  color: #fff;
}
.is-over .nav-link:hover {
  background: rgb(255 255 255 / 0.16);
}
.is-over .nav-link.is-active {
  background: #fff;
  color: var(--color-ink);
}

.tools {
  display: flex;
  align-items: center;
  gap: 0.375rem;
  margin-inline-start: auto;
}
.tool-btn {
  display: grid;
  place-items: center;
  width: 2.875rem;
  height: 2.875rem;
  border-radius: 50%;
  color: var(--color-ink);
  cursor: pointer;
  transition: background-color 0.3s, color 0.3s;
}
.tool-btn:hover {
  background: var(--color-steel);
  color: var(--color-cobalt);
}
.is-over .tool-btn {
  color: #fff;
}
.is-over .tool-btn:hover {
  background: rgb(255 255 255 / 0.16);
  color: #fff;
}

@media (min-width: 1024px) {
  .logo {
    width: 8.75rem;
  }
  .nav {
    display: block;
  }
  .tools {
    margin-inline-start: 0;
  }
  .menu-btn {
    display: none;
  }
}
@media (min-width: 1280px) {
  .nav-link {
    padding-inline: 1.25rem;
  }
}
</style>
