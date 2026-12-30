<script setup>
import { RouterLink } from 'vue-router'
import { Mail, Phone } from 'lucide-vue-next'
import { gsap, prefersReducedMotion } from '@/lib/gsap'
import { useLocale } from '@/composables/useLocale'
import AppButton from '@/components/ui/AppButton.vue'
import LangSwitch from '@/components/layout/LangSwitch.vue'

defineProps({
  open: { type: Boolean, default: false },
  links: { type: Array, required: true },
  activePage: { type: String, default: '' },
})
defineEmits(['close'])

const { t, to } = useLocale()

// Vue owns mounting; GSAP owns the motion. Tweens are killed when the panel leaves.
function onEnter(el, done) {
  if (prefersReducedMotion()) return done()
  gsap
    .timeline({ onComplete: done })
    .fromTo(el, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 0.7, ease: 'power4.inOut' })
    .from(el.querySelectorAll('[data-item]'), { yPercent: 110, duration: 0.8, ease: 'power4.out', stagger: 0.06 }, 0.25)
    .from(el.querySelectorAll('[data-meta]'), { autoAlpha: 0, y: 16, duration: 0.6, stagger: 0.06 }, 0.5)
}
function onLeave(el, done) {
  gsap.killTweensOf([el, ...el.querySelectorAll('[data-item], [data-meta]')])
  if (prefersReducedMotion()) return done()
  gsap.to(el, { clipPath: 'inset(0 0 100% 0)', duration: 0.45, ease: 'power3.inOut', onComplete: done })
}
</script>

<template>
  <Transition :css="false" @enter="onEnter" @leave="onLeave">
    <div v-if="open" id="mobile-menu" class="fixed inset-0 -z-10 overflow-y-auto bg-white lg:hidden">
      <div class="shell flex min-h-full flex-col pt-[calc(var(--header-h)+1rem)] pb-8">
        <ul class="grow">
          <li v-for="link in links" :key="link.page" class="overflow-hidden border-b border-line">
            <RouterLink
              :to="link.to"
              data-item
              class="display flex items-center gap-4 py-4 text-[clamp(1.75rem,7.5vw,2.5rem)]"
              :class="activePage === link.page ? 'text-cobalt!' : ''"
              @click="$emit('close')"
            >
              <span v-if="activePage === link.page" class="size-2.5 shrink-0 bg-orange" aria-hidden="true" />
              {{ link.label }}
            </RouterLink>
          </li>
        </ul>

        <div class="mt-8 grid gap-3 text-[0.9375rem] text-ink" data-meta>
          <a :href="`tel:${t.header.phone}`" class="flex items-center gap-3">
            <Phone class="size-4 text-cobalt" aria-hidden="true" />
            <span class="text-slate">{{ t.header.directCallLabel }}</span>
            <span class="font-semibold" dir="ltr">{{ t.header.phone }}</span>
          </a>
          <a :href="`mailto:${t.header.email}`" class="flex items-center gap-3">
            <Mail class="size-4 text-cobalt" aria-hidden="true" />
            <span class="text-slate">{{ t.header.emailLabel }}</span>
            <span class="font-semibold">{{ t.header.email }}</span>
          </a>
        </div>

        <div class="mt-6 flex items-center gap-4" data-meta>
          <AppButton :to="to('/#getqute')" icon class="grow" @click="$emit('close')">{{ t.header.quoteCta }}</AppButton>
          <LangSwitch />
        </div>
      </div>
    </div>
  </Transition>
</template>
