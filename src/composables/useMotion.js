import { onBeforeUnmount, onMounted } from 'vue'
import { gsap, MEDIA } from '@/lib/gsap'
import { initReveals } from '@/lib/reveals'

/**
 * Runs `setup` inside a gsap.matchMedia() scoped to the component root.
 *
 * - Nothing runs when the visitor prefers reduced motion.
 * - `setup` receives `{ desktop }` and re-runs when the breakpoint flips.
 * - Every tween, ScrollTrigger and SplitText created inside is reverted
 *   when the component unmounts.
 */
export function useMotion(root, setup) {
  let mm

  onMounted(() => {
    mm = gsap.matchMedia(root.value)
    mm.add(MEDIA, (context) => {
      const { motion, desktop } = context.conditions
      if (!motion) return
      return setup({ desktop, root: root.value })
    })
  })

  onBeforeUnmount(() => {
    if (mm) mm.revert()
  })
}

/**
 * Wires up the declarative scroll effects (`data-reveal`, `data-parallax`)
 * found inside the component root. Pass `extra` for component-specific tweens.
 */
export function useReveals(root, extra) {
  useMotion(root, (ctx) => {
    initReveals(ctx.root)
    if (extra) return extra(ctx)
  })
}
