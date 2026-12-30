<script setup>
import { computed } from 'vue'
import { image, imageSet } from '@/content'

const props = defineProps({
  name: { type: String, required: true }, // file base name in /public/images
  alt: { type: String, default: '' },
  ratio: { type: String, default: 'aspect-[3/2]' },
  sizes: { type: String, default: '(min-width: 1024px) 50vw, 100vw' },
  parallax: { type: [Number, Boolean], default: false },
  reveal: { type: Boolean, default: true },
  eager: { type: Boolean, default: false },
  fit: { type: String, default: 'cover' }, // cover | contain (for logo artwork)
  bg: { type: String, default: '' },
  focus: { type: String, default: '' }, // object-position, when the subject sits off centre
})

const drift = computed(() => (props.parallax === true ? 7 : props.parallax || null))
</script>

<template>
  <figure class="frame relative" :data-reveal="reveal ? 'frame' : null">
    <div class="box relative overflow-hidden bg-steel" :class="ratio" :style="bg ? { backgroundColor: bg } : null">
      <img
        class="frame-media"
        :class="fit === 'contain' ? 'object-contain!' : ''"
        :src="image(name)"
        :srcset="imageSet(name)"
        :sizes="sizes"
        :alt="alt"
        :loading="eager ? 'eager' : 'lazy'"
        decoding="async"
        :style="focus ? { objectPosition: focus } : null"
        :data-parallax="fit === 'contain' ? null : drift"
      />
      <slot />
    </div>
  </figure>
</template>
