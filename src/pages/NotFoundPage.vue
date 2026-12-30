<script setup>
import { sentence } from '@/lib/text'
import { useLocale } from '@/composables/useLocale'
import AppButton from '@/components/ui/AppButton.vue'

const { t, u, to } = useLocale()
</script>

<template>
  <section class="pt-[calc(var(--header-h)+3.5rem)] pb-[clamp(5rem,10vw,10rem)]">
    <div class="shell">
      <p class="tag">404</p>
      <h1 class="display display-2xl mt-5">{{ u.notFound }}</h1>
      <AppButton :to="to('/')" icon class="mt-10">{{ sentence(t.servicesPage.breadcrumb[0]) }}</AppButton>
    </div>
  </section>
</template>
