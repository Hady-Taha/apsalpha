<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { ArrowUp } from 'lucide-vue-next'
import { useLocale } from '@/composables/useLocale'
import LangSwitch from '@/components/layout/LangSwitch.vue'

const { t, u, to } = useLocale()

// "Address: Plot…" → a quiet label and the value itself
const contact = computed(() =>
  t.value.footer.contact.map((row) => {
    const cut = row.text.indexOf(':')
    const label = row.text.slice(0, cut).trim()
    const value = row.text.slice(cut + 1).trim()
    const href = row.href || (value.includes('@') ? `mailto:${value}` : null)
    return { label, value, href, ltr: /^[+\d]/.test(value) }
  }),
)

const toTop = () =>
  window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
</script>

<template>
  <footer class="bg-deep pt-16 text-white/70 lg:pt-24">
    <div class="shell">
      <div class="grid gap-y-12 lg:grid-cols-12 lg:gap-x-10">
        <div class="lg:col-span-4">
          <RouterLink :to="to('/')" class="inline-block rounded-lg bg-white px-5 py-3.5" aria-label="APS — Alpha Projects & Services">
            <img src="/images/logo.png" alt="" width="550" height="226" class="h-auto w-28" loading="lazy" />
          </RouterLink>
          <p class="mt-7 max-w-[36ch]">{{ t.footer.blurb }}</p>
          <p class="mt-6 flex items-center gap-2.5 text-[0.9375rem] font-semibold text-white">
            <span class="size-2 bg-orange" aria-hidden="true" />
            {{ t.header.workingHours }}
          </p>
        </div>

        <nav class="lg:col-span-4 lg:col-start-6" aria-labelledby="footer-services">
          <h2 id="footer-services" class="footer-title">{{ t.footer.servicesTitle }}</h2>
          <ul class="mt-6">
            <li v-for="service in t.footer.services" :key="service.slug" class="border-t border-white/12">
              <RouterLink :to="to(`/${service.slug}`)" class="footer-link block py-3">{{ service.label }}</RouterLink>
            </li>
          </ul>
        </nav>

        <div class="lg:col-span-3 lg:col-start-10">
          <h2 class="footer-title">{{ t.footer.contactTitle }}</h2>
          <ul class="mt-6 grid gap-4">
            <li v-for="(row, index) in contact" :key="index">
              <span class="block text-sm text-white/55">{{ row.label }}</span>
              <a v-if="row.href" :href="row.href" class="footer-link inline-block text-white" :dir="row.ltr ? 'ltr' : null">{{ row.value }}</a>
              <span v-else class="text-white">{{ row.value }}</span>
            </li>
          </ul>
        </div>
      </div>

      <div class="mt-14 flex flex-wrap items-center gap-x-6 gap-y-5 border-t border-white/12 py-7 lg:mt-20">
        <p class="me-auto text-sm">{{ t.footer.copyright }}</p>
        <LangSwitch tone="dark" />
        <button type="button" class="to-top" :aria-label="u.backToTop" :title="u.backToTop" @click="toTop">
          <ArrowUp class="size-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer-title {
  color: #fff;
  font-size: 1.0625rem;
  font-stretch: 112%;
  font-weight: 620;
  letter-spacing: -0.02em;
}
.footer-link {
  transition: color 0.3s;
}
.footer-link:hover {
  color: var(--color-aqua);
}
.to-top {
  display: grid;
  place-items: center;
  width: 2.875rem;
  height: 2.875rem;
  border-radius: 0.5rem;
  background: var(--color-orange);
  color: var(--color-ink);
  cursor: pointer;
  transition: background-color 0.3s, transform 0.5s var(--ease-expo);
}
.to-top:hover {
  background: #fff;
  transform: translateY(-3px);
}
</style>
