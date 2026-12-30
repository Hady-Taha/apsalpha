<script setup>
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { useReveals } from '@/composables/useMotion'
import { useLocale } from '@/composables/useLocale'
import PageHero from '@/components/ui/PageHero.vue'
import FramedImage from '@/components/ui/FramedImage.vue'

const { t, to } = useLocale()
const root = ref(null)
useReveals(root)

const page = computed(() => t.value.newsPage)
const crumbs = computed(() => [{ label: page.value.breadcrumb[0], to: to('/') }, { label: page.value.breadcrumb[1] }])

// the two articles are illustrated with their subjects' own marks, set on each mark's ground colour
const GROUND = { 'news-sczone': '#252b30', 'news-dpworld': '#2d2469' }
</script>

<template>
  <div ref="root">
    <PageHero :label="page.label" :title="page.title" :crumbs="crumbs" photo="hero-container-yard" />

    <section class="section">
      <div class="shell">
        <article v-for="post in page.posts" :key="post.slug" class="post-row grid items-center gap-y-7 lg:grid-cols-12 lg:gap-x-10">
          <RouterLink :to="to(`/${post.slug}`)" class="block lg:col-span-5" tabindex="-1" aria-hidden="true">
            <FramedImage :name="post.image" alt="" ratio="aspect-[16/10]" fit="contain" :bg="GROUND[post.image]" sizes="(min-width: 1024px) 38vw, 92vw" />
          </RouterLink>

          <div class="lg:col-span-6 lg:col-start-7">
            <p v-if="post.date || post.comments" class="flex flex-wrap gap-x-5 gap-y-1 text-[0.9375rem] font-medium" data-reveal="fade">
              <span v-if="post.date" class="text-cobalt">{{ post.date }}</span>
              <span v-if="post.comments">{{ post.comments }}</span>
            </p>
            <h2 class="display display-lg" :class="post.date || post.comments ? 'mt-4' : ''" data-reveal="lines">
              <RouterLink :to="to(`/${post.slug}`)" class="transition-colors hover:text-cobalt">{{ post.title }}</RouterLink>
            </h2>
            <p class="lead mt-5" data-reveal="fade">{{ post.excerpt }}</p>
            <RouterLink :to="to(`/${post.slug}`)" class="link-rule mt-7 text-cobalt">{{ post.more }}</RouterLink>
          </div>
        </article>
      </div>
    </section>
  </div>
</template>

<style scoped>
.post-row + .post-row {
  margin-top: clamp(3rem, 6vw, 5rem);
  padding-top: clamp(3rem, 6vw, 5rem);
  border-top: 1px solid var(--color-line);
}
</style>
