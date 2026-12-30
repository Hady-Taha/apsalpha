<script setup>
import { computed, ref } from 'vue'
import { useReveals } from '@/composables/useMotion'
import { useLocale } from '@/composables/useLocale'
import { useForm } from '@/composables/useForm'
import SectionLabel from '@/components/ui/SectionLabel.vue'
import AppButton from '@/components/ui/AppButton.vue'
import FormField from '@/components/ui/FormField.vue'
import FormStatus from '@/components/ui/FormStatus.vue'

const { t, u } = useLocale()
const root = ref(null)
useReveals(root)

const quote = computed(() => t.value.home.quote)
const labels = computed(() => ({
  name: quote.value.fields.name,
  email: quote.value.fields.email,
  phone: quote.value.fields.phone,
  service: t.value.servicesPage.label,
  message: t.value.contactPage.form.fields.message,
}))

const { values, errors, status, formEl, submit } = useForm({
  initial: { name: '', email: '', phone: '', service: quote.value.options[0], message: '' },
  required: ['name', 'email', 'phone'],
  mailto: t.value.header.email,
  subject: (v) => `${quote.value.title} - ${v.service}`,
})

const errorText = (key) => (errors[key] ? u.value[errors[key]] : '')
</script>

<template>
  <!-- id kept from the original site so existing "#getqute" links still land here -->
  <section id="getqute" ref="root" class="quote ribs scroll-mt-16 text-white">
    <div class="shell section grid gap-y-10 lg:grid-cols-12 lg:gap-x-10">
      <div class="lg:col-span-5">
        <SectionLabel tone="dark">{{ quote.label }}</SectionLabel>
        <h2 class="display display-xl mt-5 text-white" data-reveal="lines">{{ quote.title }}</h2>

        <dl class="mt-9 grid gap-6 border-t border-white/25 pt-8 sm:grid-cols-2 lg:mt-12 lg:grid-cols-1">
          <div>
            <dt class="text-[0.9375rem] text-white/75">{{ t.header.directCallLabel }}</dt>
            <dd class="mt-1">
              <a :href="`tel:${t.header.phone}`" class="quote-line display display-md" dir="ltr">{{ t.header.phone }}</a>
            </dd>
          </div>
          <div>
            <dt class="text-[0.9375rem] text-white/75">{{ t.header.emailLabel }}</dt>
            <dd class="mt-1">
              <a :href="`mailto:${t.header.email}`" class="quote-line display display-md">{{ t.header.email }}</a>
            </dd>
          </div>
        </dl>
      </div>

      <form ref="formEl" class="box bg-white p-5 text-slate sm:p-8 lg:col-span-7 lg:p-10" novalidate @submit.prevent="submit(labels)">
        <div class="grid gap-x-5 gap-y-5 sm:grid-cols-2">
          <FormField id="quote-name" v-model="values.name" :label="labels.name" :error="errorText('name')" required autocomplete="name" class="sm:col-span-2" />
          <FormField id="quote-email" v-model="values.email" :label="labels.email" :error="errorText('email')" type="email" required autocomplete="email" />
          <FormField id="quote-phone" v-model="values.phone" :label="labels.phone" :error="errorText('phone')" type="tel" inputmode="tel" required autocomplete="tel" />
          <FormField id="quote-service" v-model="values.service" :label="labels.service" as="select" :options="quote.options" class="sm:col-span-2" />
          <FormField id="quote-message" v-model="values.message" :label="labels.message" as="textarea" class="sm:col-span-2" />
        </div>

        <div class="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
          <AppButton type="submit" icon :disabled="status === 'sending'">{{ quote.submit }}</AppButton>
          <FormStatus :status="status" class="min-w-0 flex-1 basis-56" />
        </div>
      </form>
    </div>
  </section>
</template>

<style scoped>
.quote {
  background-color: var(--color-cobalt);
}
.quote-line {
  display: inline-block;
  color: #fff;
  transition: color 0.3s;
}
.quote-line:hover {
  color: var(--color-mist);
}
</style>
