import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { content, ui } from '@/content'

/** Locale is carried by the URL, exactly like the original site: `/…` and `/ar/…`. */
export function useLocale() {
  const route = useRoute()

  const locale = computed(() => route.meta.locale || 'en')
  const isRtl = computed(() => locale.value === 'ar')
  const t = computed(() => content[locale.value])
  const u = computed(() => ui[locale.value])

  /** Prefixes an internal path with the active locale. Accepts `/services`, `/#about`… */
  const to = (path = '/') => {
    if (locale.value === 'en') return path
    if (path === '/') return '/ar'
    return path.startsWith('/#') ? `/ar${path.slice(1)}` : `/ar${path}`
  }

  /** The current page in another locale. */
  const switchTo = (target) => {
    const bare = route.path.replace(/^\/ar(?=\/|$)/, '') || '/'
    const path = target === 'ar' ? (bare === '/' ? '/ar' : `/ar${bare}`) : bare
    return { path, hash: route.hash }
  }

  return { locale, isRtl, t, u, to, switchTo }
}
