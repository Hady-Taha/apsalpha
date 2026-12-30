<script setup>
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { sentence } from '@/lib/text'
import { useReveals } from '@/composables/useMotion'
import { useLocale } from '@/composables/useLocale'
import PageHero from '@/components/ui/PageHero.vue'
import FramedImage from '@/components/ui/FramedImage.vue'
import AppButton from '@/components/ui/AppButton.vue'

const { t, to } = useLocale()
const root = ref(null)
useReveals(root)

const page = computed(() => t.value.servicesPage)
const crumbs = computed(() => [{ label: page.value.breadcrumb[0], to: to('/') }, { label: page.value.breadcrumb[1] }])
</script>

<template>
  <div ref="root">
    <PageHero :label="page.label" :title="sentence(page.title)" :crumbs="crumbs" photo="port-cargo-ship" />

    <section class="section">
      <div class="shell">
        <article
          v-for="(service, index) in page.items"
          :key="service.slug"
          class="service-row grid items-center gap-y-7 lg:grid-cols-12 lg:gap-x-10"
        >
          <RouterLink
            :to="to(`/${service.slug}`)"
            class="block lg:col-span-6 lg:row-start-1"
            :class="index % 2 ? 'lg:col-start-7' : 'lg:col-start-1'"
            tabindex="-1"
            aria-hidden="true"
          >
            <FramedImage :name="service.image" alt="" ratio="aspect-[16/10]" sizes="(min-width: 1024px) 46vw, 92vw" :parallax="5" />
          </RouterLink>

          <div class="lg:col-span-5 lg:row-start-1" :class="index % 2 ? 'lg:col-start-1' : 'lg:col-start-8'">
            <h2 class="display display-lg" data-reveal="lines">
              <RouterLink :to="to(`/${service.slug}`)" class="transition-colors hover:text-cobalt">{{ service.title }}</RouterLink>
            </h2>
            <p class="lead mt-5" data-reveal="fade">{{ service.excerpt }}</p>
            <AppButton :to="to(`/${service.slug}`)" variant="outline" icon class="mt-7">{{ service.more }}</AppButton>
          </div>
        </article>
      </div>
    </section>
  </div>
</template>

<style scoped>
.service-row + .service-row {
  margin-top: clamp(3rem, 6vw, 5.5rem);
  padding-top: clamp(3rem, 6vw, 5.5rem);
  border-top: 1px solid var(--color-line);
}
</style>
