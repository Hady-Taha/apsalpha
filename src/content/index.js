import en from './en.json'
import ar from './ar.json'
import ui from './ui'

// en.json / ar.json hold the original apsalpha.com copy, word for word.
export const content = { en, ar }
export { ui }

export const LOCALES = ['en', 'ar']
export const SERVICE_SLUGS = Object.keys(en.services)
export const POST_SLUGS = Object.keys(en.posts)

/** Sized variants live next to each other in /public/images. BASE_URL keeps the
 *  paths right when the site is served from a sub-folder (GitHub Pages). */
export const image = (name, size) =>
  `${import.meta.env.BASE_URL}images/${name}${size === 'sm' ? '-sm' : ''}.webp`

/** Images that ship in a single size (too small to need a second one). */
const SINGLE = new Set(['news-dpworld'])
export const imageSet = (name) =>
  SINGLE.has(name) ? undefined : `${image(name, 'sm')} 900w, ${image(name)} 2000w`
