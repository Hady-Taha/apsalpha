<script setup>
import { computed, ref } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { Facebook, Search, Twitter } from 'lucide-vue-next'
import { useReveals } from '@/composables/useMotion'
import { useLocale } from '@/composables/useLocale'
import { useSearch } from '@/composables/useSearch'
import PageHero from '@/components/ui/PageHero.vue'
import FramedImage from '@/components/ui/FramedImage.vue'
import RichSegs from '@/components/blocks/RichSegs.vue'

const props = defineProps({ slug: { type: String, required: true } })

const route = useRoute()
const { t, u, to } = useLocale()
const { openSearch } = useSearch()
const root = ref(null)
useReveals(root)

const post = computed(() => t.value.posts[props.slug])
const GROUND = { 'news-sczone': '#252b30', 'news-dpworld': '#2d2469' }

// The Arabic article header leaves its title and second crumb empty on the original;
// fall back to the names the site already uses for the same things.
const heading = computed(() => post.value.header.title || post.value.header.label)
const label = computed(() => (post.value.header.title ? post.value.header.label : ''))
const crumbs = computed(() => [
  { label: t.value.servicesPage.breadcrumb[0], to: to('/') },
  { label: post.value.header.breadcrumb[1] || t.value.newsPage.breadcrumb[1], to: to('/news') },
])

// share links point at the article's public address
const share = computed(() => {
  const url = encodeURIComponent(`https://apsalpha.com${route.path.replace(/\/$/, '')}/`)
  const title = encodeURIComponent(post.value.title)
  const targets = {
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
    twitter: `https://twitter.com/intent/tweet?url=${url}&text=${title}`,
    pinterest: `https://pinterest.com/pin/create/button/?url=${url}&description=${title}`,
  }
  const names = { facebook: 'Facebook', twitter: 'Twitter', pinterest: 'Pinterest' }
  return post.value.share.map((item) => ({ ...item, href: targets[item.kind], name: names[item.kind] }))
})

const query = ref('')
const search = () => openSearch(query.value)
</script>

<template>
  <div ref="root">
    <PageHero :label="label" :title="heading" :crumbs="crumbs" />

    <section class="pt-10 pb-[clamp(4rem,8vw,8rem)] lg:pt-14">
      <div class="shell grid gap-y-14 lg:grid-cols-12 lg:gap-x-10">
        <article class="lg:col-span-8">
          <FramedImage :name="post.image" alt="" ratio="aspect-[16/9]" fit="contain" :bg="GROUND[post.image]" sizes="(min-width: 1024px) 60vw, 92vw" eager />

          <p class="mt-8 text-[0.9375rem] font-medium">
            {{ post.dateLine }}
            <RouterLink :to="to('/news')" class="text-cobalt hover:text-ink">{{ post.author }}</RouterLink>
          </p>
          <h2 class="display display-lg mt-3" data-reveal="lines">{{ post.title }}</h2>

          <div class="prose-aps mt-8 max-w-[70ch]">
            <template v-for="(block, index) in post.body" :key="index">
              <h3 v-if="block.type === 'h'" class="display display-md pt-4"><RichSegs :segs="block.segs" /></h3>
              <ul v-else-if="block.type === 'list'" class="grid gap-2.5">
                <li v-for="(item, i) in block.items" :key="i" class="post-bullet"><RichSegs :segs="item" /></li>
              </ul>
              <p v-else><RichSegs :segs="block.segs" /></p>
            </template>
          </div>

          <ul class="mt-12 flex flex-wrap gap-2 border-t border-line pt-8">
            <li v-for="item in share" :key="item.kind">
              <a :href="item.href" target="_blank" rel="noopener noreferrer" class="share-link" :aria-label="item.label ? null : item.name">
                <Facebook v-if="item.kind === 'facebook'" class="size-[1.125rem]" aria-hidden="true" />
                <Twitter v-else-if="item.kind === 'twitter'" class="size-[1.125rem]" aria-hidden="true" />
                <svg v-else viewBox="0 0 24 24" class="size-[1.125rem]" fill="currentColor" aria-hidden="true">
                  <path d="M12 0C5.4 0 0 5.4 0 12c0 5.1 3.2 9.4 7.6 11.2-.1-.9-.2-2.4 0-3.4.2-.9 1.4-6 1.4-6s-.4-.7-.4-1.8c0-1.7 1-2.9 2.2-2.9 1 0 1.5.8 1.5 1.7 0 1-.7 2.6-1 4-.3 1.2.6 2.2 1.8 2.2 2.1 0 3.8-2.2 3.8-5.5 0-2.9-2.1-4.9-5-4.9-3.4 0-5.4 2.6-5.4 5.2 0 1 .4 2.1.9 2.7.1.1.1.2.1.3l-.3 1.4c-.1.2-.2.3-.4.2-1.5-.7-2.4-2.9-2.4-4.6 0-3.8 2.7-7.3 7.9-7.3 4.2 0 7.4 3 7.4 6.9 0 4.1-2.6 7.5-6.2 7.5-1.2 0-2.4-.6-2.8-1.4l-.7 2.8c-.3 1-1 2.4-1.5 3.1 1.1.3 2.3.5 3.5.5 6.6 0 12-5.4 12-12S18.600 0 12 0z" />
                </svg>
                <span v-if="item.label">{{ item.label }}</span>
              </a>
            </li>
          </ul>
        </article>

        <aside class="lg:col-span-4">
          <div class="grid gap-10 lg:sticky lg:top-28">
            <form class="relative" role="search" @submit.prevent="search">
              <label for="post-search" class="sr-only">{{ u.search }}</label>
              <input id="post-search" v-model="query" type="search" class="field-input pe-14!" :placeholder="post.sidebar.searchPlaceholder" />
              <button type="submit" class="absolute end-1.5 top-1.5 grid size-10 cursor-pointer place-items-center rounded-md bg-ink text-white transition-colors hover:bg-cobalt" :aria-label="u.search">
                <Search class="size-[1.125rem]" aria-hidden="true" />
              </button>
            </form>

            <div>
              <h2 class="tag">{{ post.sidebar.popularTitle }}</h2>
              <ul class="mt-5 border-b border-line">
                <li v-for="item in post.sidebar.popular" :key="item.slug" class="border-t border-line">
                  <RouterLink :to="to(`/${item.slug}`)" class="group block py-4" :aria-current="item.slug === slug ? 'page' : null">
                    <span class="display display-sm block transition-colors group-hover:text-cobalt">{{ item.title }}</span>
                    <span class="mt-1.5 block text-sm">{{ item.date }}</span>
                  </RouterLink>
                </li>
              </ul>
            </div>
          </div>
        </aside>
      </div>
    </section>
  </div>
</template>

<style scoped>
.post-bullet {
  position: relative;
  padding-inline-start: 1.5rem;
}
.post-bullet::before {
  content: '';
  position: absolute;
  inset-inline-start: 0.125rem;
  top: 0.7em;
  width: 0.4375rem;
  height: 0.4375rem;
  background: var(--color-orange);
}
.share-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.625rem;
  min-width: 2.875rem;
  height: 2.875rem;
  padding-inline: 1rem;
  border-radius: 0.5rem;
  background: var(--color-steel);
  color: var(--color-ink);
  font-size: 0.9375rem;
  font-weight: 600;
  transition: background-color 0.3s, color 0.3s;
}
.share-link:hover {
  background: var(--color-ink);
  color: #fff;
}
</style>
