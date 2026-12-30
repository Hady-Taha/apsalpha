import { gsap, SplitText } from '@/lib/gsap'

const START = 'top 86%'

/** Headline lines rise out of a mask. Re-splits itself on resize / font load. */
export function revealLines(el, { delay = 0, scroll = true } = {}) {
  return SplitText.create(el, {
    type: 'lines',
    mask: 'lines',
    autoSplit: true,
    onSplit(self) {
      return gsap.from(self.lines, {
        yPercent: 108,
        duration: 1.05,
        ease: 'power4.out',
        stagger: 0.09,
        delay,
        scrollTrigger: scroll ? { trigger: el, start: START, once: true } : undefined,
      })
    },
  })
}

/** Image frame wipes open from its base while the picture settles. */
export function revealFrame(el) {
  const media = el.querySelector('img')
  const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: START, once: true } })
  tl.from(el, { '--wipe': '100%', duration: 1.25, ease: 'power4.inOut' })
  if (media) tl.from(media, { scale: 1.18, duration: 1.6, ease: 'power3.out' }, 0)
  return tl
}

/** Quiet fade + lift, for supporting copy only. */
export function revealFade(el) {
  return gsap.from(el, {
    y: 28,
    autoAlpha: 0,
    duration: 0.9,
    delay: Number(el.dataset.delay || 0),
    scrollTrigger: { trigger: el, start: START, once: true },
  })
}

/** Children arrive one after another. */
export function revealStagger(el) {
  return gsap.from(el.children, {
    y: 32,
    autoAlpha: 0,
    duration: 0.9,
    stagger: 0.1,
    scrollTrigger: { trigger: el, start: START, once: true },
  })
}

/** Scrubbed vertical drift. `data-parallax="12"` moves the element ±12%. */
export function parallax(el) {
  const amount = Number(el.dataset.parallax || 10)
  return gsap.fromTo(
    el,
    { yPercent: -amount },
    {
      yPercent: amount,
      ease: 'none',
      scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
    },
  )
}

const HANDLERS = {
  lines: revealLines,
  frame: revealFrame,
  fade: revealFade,
  stagger: revealStagger,
}

export function initReveals(root) {
  root.querySelectorAll('[data-reveal]').forEach((el) => {
    const handler = HANDLERS[el.dataset.reveal]
    if (handler) handler(el)
  })
  root.querySelectorAll('[data-parallax]').forEach((el) => parallax(el))
}
