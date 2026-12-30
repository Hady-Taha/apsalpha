import { reactive } from 'vue'

// Shared between the header button, the article sidebar field and the overlay.
const state = reactive({ open: false, query: '' })

export function useSearch() {
  const openSearch = (query = '') => {
    state.query = query
    state.open = true
  }
  const closeSearch = () => {
    state.open = false
  }
  return { search: state, openSearch, closeSearch }
}
