<script setup>
import { computed, ref } from 'vue'
import { Clock, Globe, Headset } from 'lucide-vue-next'
import { useReveals } from '@/composables/useMotion'
import { useLocale } from '@/composables/useLocale'
import { sentence } from '@/lib/text'

const { t } = useLocale()
const root = ref(null)
useReveals(root)

const why = computed(() => t.value.home.why)
const icons = [Headset, Clock, Globe]
</script>

<template>
  <section ref="root" class="section pt-0">
    <div class="shell">
      <!-- three boxes stacked like a yard skyline; the heading takes the open corner -->
      <div class="why relative">
        <h2 class="why-title display display-xl" data-reveal="lines">{{ sentence(why.title) }}</h2>

        <ul class="why-boxes" data-reveal="stagger">
          <li v-for="(item, index) in why.items" :key="index" class="why-box box ribs">
            <span class="why-icon" aria-hidden="true"><component :is="icons[index]" class="size-6" :stroke-width="1.75" /></span>
            <h3 class="why-name display display-md">{{ sentence(item.title) }}</h3>
            <p class="mt-3">{{ item.text }}</p>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
.why-boxes {
  display: grid;
  gap: 0.5rem;
  margin-top: 2.5rem;
}
.why-box {
  display: flex;
  flex-direction: column;
  min-height: 15rem;
  padding: 1.75rem;
  background-color: var(--color-frost);
  background-image: linear-gradient(90deg, rgb(255 255 255 / 0.45) 0 40%, rgb(10 34 56 / 0.03) 50% 90%, rgb(255 255 255 / 0.45) 100%);
  font-size: 1rem;
  line-height: 1.55;
}
.why-box:nth-child(n + 2) {
  background-image: linear-gradient(90deg, rgb(255 255 255 / 0.06) 0 40%, rgb(0 0 0 / 0.09) 50% 90%, rgb(255 255 255 / 0.06) 100%);
}
.why-box:nth-child(2) {
  background-color: var(--color-cobalt);
  color: rgb(255 255 255 / 0.86);
}
.why-box:nth-child(3) {
  background-color: var(--color-ink);
  color: rgb(255 255 255 / 0.8);
}
.why-icon {
  display: grid;
  place-items: center;
  width: 3rem;
  height: 3rem;
  margin-bottom: auto;
  border-radius: 0.5rem;
  background: #fff;
  color: var(--color-cobalt);
}
.why-box:nth-child(n + 2) .why-icon {
  background: rgb(255 255 255 / 0.14);
  color: #fff;
}
.why-name {
  margin-top: 2rem;
}
.why-box:nth-child(n + 2) .why-name {
  color: #fff;
}

@media (min-width: 768px) {
  .why-boxes {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    align-items: end;
  }
  .why-box {
    min-height: 19rem;
  }
}
@media (min-width: 1024px) {
  .why-title {
    position: absolute;
    top: 0;
    inset-inline-start: 0;
    max-width: 62%;
  }
  .why-boxes {
    min-height: 35rem;
    margin-top: 0;
  }
  .why-box {
    min-height: 20rem;
    padding: 2.25rem;
  }
  .why-box:nth-child(2) {
    min-height: 26rem;
  }
  .why-box:nth-child(3) {
    min-height: 35rem;
  }
}
</style>
