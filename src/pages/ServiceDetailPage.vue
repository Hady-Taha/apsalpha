<script setup>
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { sentence } from '@/lib/text'
import { useReveals } from '@/composables/useMotion'
import { useLocale } from '@/composables/useLocale'
import PageHero from '@/components/ui/PageHero.vue'
import AppButton from '@/components/ui/AppButton.vue'

const props = defineProps({ slug: { type: String, required: true } })

const { t, to } = useLocale()
const root = ref(null)
useReveals(root)

const service = computed(() => t.value.services[props.slug])
const crumbs = computed(() => {
  const [home, services] = t.value.servicesPage.breadcrumb
  return [{ label: home, to: to('/') }, { label: services, to: to('/services') }, { label: service.value.title }]
})

// The opening paragraph is set as the lead; "Term: description" items become a list of terms.
const blocks = computed(() =>
  service.value.blocks.map((block, index) => {
    if (block.type !== 'list') return { ...block, lead: index === 0 && block.type === 'p' }
    return {
      type: 'list',
      items: block.items.map((item) => {
        const cut = item.indexOf(':')
        return cut > 0 && cut < 48 ? { term: item.slice(0, cut).trim(), text: item.slice(cut + 1).trim() } : { text: item }
      }),
    }
  }),
)
</script>

<template>
  <div ref="root">
    <PageHero :label="t.servicesPage.label" :title="service.title" :crumbs="crumbs" :photo="service.image" />

    <section class="section">
      <div class="shell grid gap-y-14 lg:grid-cols-12 lg:gap-x-10">
        <div class="lg:col-span-7">
          <template v-for="(block, index) in blocks" :key="index">
            <h2 v-if="block.type === 'h'" class="display display-lg mt-14 first:mt-0" data-reveal="lines">{{ block.text }}</h2>

            <p v-else-if="block.type === 'p'" :class="block.lead ? 'lead text-ink' : 'mt-5'">{{ block.text }}</p>

            <dl v-else class="mt-8 border-b border-line">
              <div v-for="(item, i) in block.items" :key="i" class="grid gap-x-8 gap-y-1 border-t border-line py-5 sm:grid-cols-[minmax(0,15rem)_minmax(0,1fr)]">
                <dt v-if="item.term" class="display display-sm">{{ item.term }}</dt>
                <dd :class="item.term ? '' : 'sm:col-span-2'">{{ item.text }}</dd>
              </div>
            </dl>
          </template>
        </div>

        <aside class="lg:col-span-4 lg:col-start-9">
          <div class="grid gap-8 lg:sticky lg:top-28">
            <nav :aria-label="t.servicesPage.label">
              <p class="tag">{{ t.servicesPage.label }}</p>
              <ul class="mt-5 border-b border-line">
                <li v-for="item in t.servicesPage.items" :key="item.slug" class="border-t border-line">
                  <RouterLink
                    :to="to(`/${item.slug}`)"
                    class="side-link"
                    :class="{ 'is-current': item.slug === slug }"
                    :aria-current="item.slug === slug ? 'page' : null"
                  >
                    {{ item.title }}
                  </RouterLink>
                </li>
              </ul>
            </nav>

            <div class="quote-box box ribs p-7 text-white/80 sm:p-8">
              <p class="display display-md text-white">{{ t.home.quote.title }}</p>
              <p class="mt-5 text-[0.9375rem]">{{ t.header.directCallLabel }}</p>
              <a :href="`tel:${t.header.phone}`" class="display display-sm inline-block text-white transition-colors hover:text-mist" dir="ltr">{{ t.header.phone }}</a>
              <div class="mt-7">
                <AppButton :to="to('/#getqute')" icon>{{ sentence(t.header.quoteCta) }}</AppButton>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </section>
  </div>
</template>

<style scoped>
.side-link {
  position: relative;
  display: block;
  padding-block: 0.875rem;
  color: var(--color-ink);
  font-size: 0.9375rem;
  font-weight: 560;
  line-height: 1.35;
  transition: color 0.3s, padding 0.5s var(--ease-expo);
}
.side-link::before {
  content: '';
  position: absolute;
  top: 50%;
  inset-inline-start: 0;
  width: 0.5rem;
  height: 0.5rem;
  margin-top: -0.25rem;
  background: var(--color-orange);
  transform: scale(0);
  transition: transform 0.5s var(--ease-expo);
}
.side-link:hover {
  color: var(--color-cobalt);
}
.side-link.is-current {
  padding-inline-start: 1.25rem;
  color: var(--color-cobalt);
}
.side-link.is-current::before {
  transform: scale(1);
}
.quote-box {
  background-color: var(--color-cobalt);
}
</style>
