import { createRouter, createWebHistory } from 'vue-router'
import { POST_SLUGS, SERVICE_SLUGS } from '@/content'

const HEADER_OFFSET = 84

// Paths mirror the original site so existing links keep working.
const pages = [
  { path: '', page: 'home', component: () => import('@/pages/HomePage.vue') },
  { path: 'services', page: 'services', component: () => import('@/pages/ServicesPage.vue') },
  { path: 'news', page: 'news', component: () => import('@/pages/NewsPage.vue') },
  { path: 'contact', page: 'contact', component: () => import('@/pages/ContactPage.vue') },
  ...SERVICE_SLUGS.map((slug) => ({
    path: slug,
    page: 'service',
    props: { slug },
    component: () => import('@/pages/ServiceDetailPage.vue'),
    // the live site serves this page behind an invisible word-joiner character
    alias: slug === 'land-freight-trucking-services' ? ['\u2060land-freight-trucking-services'] : [],
  })),
  ...POST_SLUGS.map((slug) => ({
    path: slug,
    page: 'post',
    props: { slug },
    component: () => import('@/pages/PostPage.vue'),
  })),
]

const localized = (locale) =>
  pages.map(({ path, page, alias = [], ...rest }) => {
    const base = locale === 'ar' ? '/ar' : ''
    return {
      ...rest,
      path: `${base}/${path}`.replace(/\/$/, '') || '/',
      alias: alias.map((a) => `${base}/${a}`),
      name: `${locale}:${page}${rest.props ? `:${rest.props.slug}` : ''}`,
      meta: { locale, page },
    }
  })

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    ...localized('en'),
    ...localized('ar'),
    { path: '/ar/:pathMatch(.*)*', name: 'ar:not-found', component: () => import('@/pages/NotFoundPage.vue'), meta: { locale: 'ar', page: 'not-found' } },
    { path: '/:pathMatch(.*)*', name: 'en:not-found', component: () => import('@/pages/NotFoundPage.vue'), meta: { locale: 'en', page: 'not-found' } },
  ],
  scrollBehavior(to, from, saved) {
    const samePage = from.path === to.path
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const behavior = reduce ? 'auto' : 'smooth'
    // wait for the outgoing page to fade before moving the viewport
    const delay = samePage || !from.name ? 0 : 260

    return new Promise((resolve) => {
      setTimeout(() => {
        if (saved) return resolve(saved)
        if (to.hash) {
          const tryResolve = (attempt = 0) => {
            if (document.querySelector(to.hash) || attempt > 20) {
              resolve({ el: to.hash, top: HEADER_OFFSET, behavior: samePage ? behavior : 'auto' })
            } else {
              setTimeout(() => tryResolve(attempt + 1), 50)
            }
          }
          return tryResolve()
        }
        resolve({ top: 0, left: 0 })
      }, delay)
    })
  },
})

export default router
