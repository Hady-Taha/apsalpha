<script setup>
import { computed, ref } from 'vue'
import { Plus } from 'lucide-vue-next'
import { useReveals } from '@/composables/useMotion'
import { useLocale } from '@/composables/useLocale'
import { image, imageSet } from '@/content'
import { sentence } from '@/lib/text'
import SectionLabel from '@/components/ui/SectionLabel.vue'
import AppButton from '@/components/ui/AppButton.vue'

const { t, to } = useLocale()
const root = ref(null)
useReveals(root)

const page = computed(() => t.value.servicesPage)
const active = ref(0)
</script>

<template>
  <section ref="root" class="bg-ink text-white">
    <div class="shell section">
      <div class="flex flex-wrap items-end justify-between gap-x-10 gap-y-7">
        <div>
          <SectionLabel tone="dark">{{ page.label }}</SectionLabel>
          <h2 class="display display-xl mt-5 text-white" data-reveal="lines">{{ sentence(page.title) }}</h2>
        </div>
        <AppButton :to="to('/services')" variant="white" icon>{{ sentence(t.home.hero.cta) }}</AppButton>
      </div>

      <!-- Six boxes side by side. The one in use opens; the rest show their end. -->
      <ul class="panels mt-10 lg:mt-14" data-reveal="fade">
        <li
          v-for="(item, index) in page.items"
          :key="item.slug"
          class="panel box"
          :class="{ 'is-active': active === index }"
          @mouseenter="active = index"
        >
          <img class="panel-photo" :src="image(item.image, 'sm')" :srcset="imageSet(item.image)" sizes="(min-width: 768px) 54rem, 100vw" alt="" loading="lazy" decoding="async" />
          <span class="panel-tint" aria-hidden="true" />
          <span class="panel-shade" aria-hidden="true" />

          <button
            type="button"
            class="panel-tab"
            :aria-expanded="active === index"
            :aria-controls="`service-panel-${index}`"
            @click="active = index"
            @focus="active = index"
          >
            <span class="panel-name">{{ item.title }}</span>
            <span class="panel-plus" aria-hidden="true"><Plus class="size-5" :stroke-width="2" /></span>
          </button>

          <div :id="`service-panel-${index}`" class="panel-body">
            <div class="panel-body-in">
              <div class="panel-copy">
                <h3 class="panel-title display display-lg text-white">{{ item.title }}</h3>
                <p class="panel-text">{{ item.excerpt }}</p>
                <AppButton :to="to(`/${item.slug}`)" variant="white" compact icon :tabindex="active === index ? null : -1">{{ item.more }}</AppButton>
              </div>
            </div>
          </div>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.panel {
  position: relative;
  overflow: hidden;
  background: var(--color-navy);
}
.panel-photo {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.panel-tint,
.panel-shade {
  position: absolute;
  inset: 0;
  pointer-events: none;
  transition: opacity 0.7s var(--ease-expo);
}
.panel-tint {
  background: rgb(15 47 77 / 0.84);
}
.panel-shade {
  background: rgb(8 27 45 / 0.8);
  opacity: 0;
}
.panel.is-active .panel-tint {
  opacity: 0;
}
.panel.is-active .panel-shade {
  opacity: 1;
}

.panel-tab {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  width: 100%;
  padding: 1.125rem 1.25rem;
  color: #fff;
  font-weight: 600;
  text-align: start;
  cursor: pointer;
}
.panel-plus {
  display: grid;
  place-items: center;
  flex: none;
  width: 2.25rem;
  height: 2.25rem;
  border-radius: 0.375rem;
  background: rgb(255 255 255 / 0.12);
  transition: background-color 0.4s, color 0.4s;
}
.panel-plus svg {
  transition: transform 0.6s var(--ease-expo);
}
.panel-tab:hover .panel-plus {
  background: var(--color-orange);
  color: var(--color-ink);
}
.panel.is-active .panel-plus {
  background: var(--color-orange);
  color: var(--color-ink);
}
.panel.is-active .panel-plus svg {
  transform: rotate(45deg);
}

/* small screens: the list opens downwards */
.panel-body {
  position: relative;
  z-index: 3;
  display: grid;
  grid-template-rows: 0fr;
  visibility: hidden;
  transition: grid-template-rows 0.7s var(--ease-expo), visibility 0s 0.7s;
}
.panel.is-active .panel-body {
  grid-template-rows: 1fr;
  visibility: visible;
  transition-delay: 0s;
}
.panel-body-in {
  min-height: 0;
  overflow: hidden;
}
.panel-copy {
  padding: 0.25rem 1.25rem 1.5rem;
}
.panel-title {
  display: none;
}
.panel-text {
  margin-bottom: 1.25rem;
  color: rgb(255 255 255 / 0.86);
  font-size: 1rem;
  line-height: 1.55;
}

/* wider screens: the boxes stand side by side and the open one widens */
@media (min-width: 768px) {
  .panels {
    container-type: inline-size;
    display: flex;
    gap: 0.5rem;
    height: clamp(30rem, 66vh, 38rem);
  }
  .panel {
    flex: 1 1 0;
    min-width: 0;
    transition: flex-grow 0.85s var(--ease-expo);
  }
  .panel.is-active {
    flex-grow: 7;
  }
  /* the photograph keeps its size while the box around it opens and closes */
  .panel-photo {
    inset: 0 auto 0 50%;
    width: max(100%, 54rem);
    max-width: none;
    transform: translateX(-50%);
  }
  .panel-shade {
    background: linear-gradient(0deg, rgb(8 27 45 / 0.92) 0%, rgb(8 27 45 / 0.5) 48%, rgb(8 27 45 / 0.08) 100%);
  }

  .panel-tab {
    position: absolute;
    inset: 0;
    flex-direction: column-reverse;
    justify-content: space-between;
    padding: 1.25rem 0;
    transition: opacity 0.4s;
  }
  .panel.is-active .panel-tab {
    opacity: 0;
    pointer-events: none;
  }
  .panel-name {
    max-height: calc(100% - 4rem);
    overflow: hidden;
    writing-mode: vertical-rl;
    transform: rotate(180deg);
    white-space: nowrap;
    text-overflow: ellipsis;
  }

  .panel-body {
    position: absolute;
    inset-inline-start: 0;
    bottom: 0;
    display: block;
    width: min(36rem, calc((100cqw - 2.5rem) * 7 / 12));
    opacity: 0;
    transform: translateY(1rem);
    transition: opacity 0.35s, transform 0.35s, visibility 0s 0.35s;
  }
  .panel.is-active .panel-body {
    opacity: 1;
    transform: none;
    transition: opacity 0.7s 0.3s, transform 0.9s var(--ease-expo) 0.3s, visibility 0s;
  }
  .panel-copy {
    padding: 2rem;
  }
  .panel-title {
    display: block;
    margin-bottom: 1rem;
  }
  .panel-text {
    margin-bottom: 1.5rem;
  }
}
@media (min-width: 1280px) {
  .panel-copy {
    padding: 2.5rem;
  }
}
</style>
