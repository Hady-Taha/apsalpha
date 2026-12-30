<script setup>
import { computed, ref } from 'vue'
import { Mail, MapPin, Phone } from 'lucide-vue-next'
import { sentence } from '@/lib/text'
import { useReveals } from '@/composables/useMotion'
import { useLocale } from '@/composables/useLocale'
import { useForm } from '@/composables/useForm'
import PageHero from '@/components/ui/PageHero.vue'
import SectionLabel from '@/components/ui/SectionLabel.vue'
import AppButton from '@/components/ui/AppButton.vue'
import FormField from '@/components/ui/FormField.vue'
import FormStatus from '@/components/ui/FormStatus.vue'

const { t, u, to } = useLocale()
const root = ref(null)
useReveals(root)

const page = computed(() => t.value.contactPage)
const crumbs = computed(() => [{ label: page.value.breadcrumb[0], to: to('/') }, { label: page.value.breadcrumb[1] }])

// the footer already names these three details ("Address", "Mobile", "Email")
const names = computed(() => t.value.footer.contact.map((row) => row.text.slice(0, row.text.indexOf(':')).trim()))

const fields = computed(() => page.value.form.fields)
const { values, errors, status, formEl, submit } = useForm({
  initial: { name: '', email: '', subject: '', message: '' },
  required: ['name', 'email', 'subject'],
  mailto: page.value.email,
  subject: (v) => v.subject,
})
const errorText = (key) => (errors[key] ? u.value[errors[key]] : '')
</script>

<template>
  <div ref="root">
    <PageHero :label="page.label" :title="sentence(page.title)" :crumbs="crumbs" photo="contact-header" />

    <section class="section">
      <div class="shell">
        <ul class="details grid gap-2 md:grid-cols-3" data-reveal="stagger">
          <li class="detail box">
            <span class="detail-icon" aria-hidden="true"><MapPin class="size-6" :stroke-width="1.75" /></span>
            <h2 class="detail-name">{{ names[0] }}</h2>
            <p class="detail-value display display-md">{{ page.address }}</p>
          </li>
          <li class="detail box ribs">
            <span class="detail-icon" aria-hidden="true"><Phone class="size-6" :stroke-width="1.75" /></span>
            <h2 class="detail-name">{{ names[1] }}</h2>
            <p class="grid gap-1">
              <a v-for="phone in page.phones" :key="phone.href" :href="phone.href" class="detail-value display display-md w-fit" dir="ltr">{{ phone.text }}</a>
            </p>
          </li>
          <li class="detail box ribs">
            <span class="detail-icon" aria-hidden="true"><Mail class="size-6" :stroke-width="1.75" /></span>
            <h2 class="detail-name">{{ names[3] }}</h2>
            <p><a :href="`mailto:${page.email}`" class="detail-value display display-md">{{ page.email }}</a></p>
          </li>
        </ul>

        <div class="mt-14 grid gap-y-10 lg:mt-24 lg:grid-cols-12 lg:gap-x-10">
          <div class="lg:col-span-6">
            <SectionLabel v-if="page.form.label">{{ page.form.label }}</SectionLabel>
            <h2 class="display display-xl" :class="page.form.label ? 'mt-5' : ''" data-reveal="lines">{{ sentence(page.form.title) }}</h2>

            <form ref="formEl" class="mt-9" novalidate @submit.prevent="submit(fields)">
              <div class="grid gap-5 sm:grid-cols-2">
                <FormField id="contact-name" v-model="values.name" :label="fields.name" :error="errorText('name')" required autocomplete="name" />
                <FormField id="contact-email" v-model="values.email" :label="fields.email" :error="errorText('email')" type="email" required autocomplete="email" />
                <FormField id="contact-subject" v-model="values.subject" :label="fields.subject" :error="errorText('subject')" required class="sm:col-span-2" />
                <FormField id="contact-message" v-model="values.message" :label="fields.message" as="textarea" class="sm:col-span-2" />
              </div>
              <div class="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
                <AppButton type="submit" icon :disabled="status === 'sending'">{{ page.form.submit }}</AppButton>
                <FormStatus :status="status" class="min-w-0 flex-1 basis-56" />
              </div>
            </form>
          </div>

          <div class="box relative min-h-[24rem] overflow-hidden bg-steel lg:col-span-6">
            <iframe
              :src="page.mapSrc"
              :title="u.map"
              class="absolute inset-0 size-full border-0"
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
              allowfullscreen
            />
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
/* the three details stand side by side, in the same three finishes as the home page boxes */
.detail {
  display: flex;
  flex-direction: column;
  min-height: 15rem;
  padding: 1.75rem;
  background-color: var(--color-frost);
}
.detail:nth-child(2) {
  background-color: var(--color-cobalt);
}
.detail:nth-child(3) {
  background-color: var(--color-ink);
}
.detail-icon {
  display: grid;
  place-items: center;
  width: 3rem;
  height: 3rem;
  margin-bottom: auto;
  border-radius: 0.5rem;
  background: #fff;
  color: var(--color-cobalt);
}
.detail:nth-child(n + 2) .detail-icon {
  background: rgb(255 255 255 / 0.14);
  color: #fff;
}
.detail-name {
  margin-top: 2rem;
  margin-bottom: 0.375rem;
  font-size: 0.9375rem;
}
.detail:nth-child(n + 2) .detail-name {
  color: rgb(255 255 255 / 0.78);
}
.detail:nth-child(n + 2) .detail-value {
  color: #fff;
}
a.detail-value {
  transition: color 0.3s;
}
a.detail-value:hover {
  color: var(--color-mist);
}
@media (min-width: 1024px) {
  .detail {
    min-height: 18rem;
    padding: 2.25rem;
  }
}
</style>
