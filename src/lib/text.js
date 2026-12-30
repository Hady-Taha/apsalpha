// The original site types several headings in capitals ("WE ARE A.P.S Alpha",
// "Your #1 STORAGE SOLUTION") and capitalises the rest with CSS. This design
// sets headings in sentence case instead; the words themselves are untouched.

const KEEP = new Set(['A.P.S', 'APS', 'FAQS', 'SCZONE', 'GM', 'DP'])
const isShouted = (word) => /[A-Z]/.test(word) && word === word.toUpperCase()

export function sentence(text = '') {
  let first = true
  return text
    .split(' ')
    .map((word) => {
      if (!word) return word
      let out = word
      if (isShouted(word) && !KEEP.has(word.replace(/[^A-Z.]/g, '').replace(/\.$/, ''))) out = word.toLowerCase()
      // "Ain-sokhna" → "Ain-Sokhna"
      if (/^[A-Z][a-z]+-[a-z]/.test(out)) out = out.replace(/-([a-z])/g, (m, c) => `-${c.toUpperCase()}`)
      if (first) {
        if (/[a-zA-Z]/.test(out)) out = out.replace(/[a-zA-Z]/, (c) => c.toUpperCase())
        first = false
      }
      return out
    })
    .join(' ')
}
