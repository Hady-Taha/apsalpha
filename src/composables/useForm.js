import { nextTick, reactive, ref } from 'vue'

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/**
 * Small form controller shared by the quote and contact forms.
 *
 * Delivery: if `VITE_FORM_ENDPOINT` is set the values are POSTed there as JSON.
 * Without a backend the visitor's mail app opens with the message pre-written
 * to the company address, so the form is useful from day one.
 */
export function useForm({ initial, required = [], emailField = 'email', mailto, subject }) {
  const values = reactive({ ...initial })
  const errors = reactive({})
  const status = ref('idle') // idle | invalid | sending | sent | mail | failed
  const formEl = ref(null)

  function validate() {
    Object.keys(errors).forEach((key) => delete errors[key])
    for (const key of required) {
      if (!String(values[key] ?? '').trim()) errors[key] = 'required'
    }
    if (!errors[emailField] && values[emailField] && !EMAIL.test(values[emailField])) {
      errors[emailField] = 'invalidEmail'
    }
    return Object.keys(errors).length === 0
  }

  async function submit(labels = {}) {
    if (!validate()) {
      status.value = 'invalid'
      await nextTick()
      formEl.value?.querySelector('[aria-invalid="true"]')?.focus()
      return
    }

    const endpoint = import.meta.env.VITE_FORM_ENDPOINT
    if (endpoint) {
      status.value = 'sending'
      try {
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(values),
        })
        if (!response.ok) throw new Error(String(response.status))
        Object.assign(values, initial)
        status.value = 'sent'
      } catch {
        status.value = 'failed'
      }
      return
    }

    const body = Object.entries(values)
      .filter(([, value]) => String(value ?? '').trim())
      .map(([key, value]) => `${labels[key] || key}: ${value}`)
      .join('\n')
    const line = typeof subject === 'function' ? subject(values) : subject
    window.location.href = `mailto:${mailto}?subject=${encodeURIComponent(line)}&body=${encodeURIComponent(body)}`
    status.value = 'mail'
  }

  return { values, errors, status, formEl, submit }
}
