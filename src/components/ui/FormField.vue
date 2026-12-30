<script setup>
const model = defineModel({ type: String, default: '' })

defineProps({
  id: { type: String, required: true },
  label: { type: String, required: true },
  as: { type: String, default: 'input' }, // input | textarea | select
  type: { type: String, default: 'text' },
  options: { type: Array, default: () => [] },
  error: { type: String, default: '' },
  required: { type: Boolean, default: false },
  autocomplete: { type: String, default: null },
  inputmode: { type: String, default: null },
})
</script>

<template>
  <div class="field">
    <label :for="id" class="field-label">{{ label }}</label>

    <select v-if="as === 'select'" :id="id" v-model="model" class="field-input" :required="required">
      <option v-for="option in options" :key="option" :value="option">{{ option }}</option>
    </select>

    <textarea
      v-else-if="as === 'textarea'"
      :id="id"
      v-model="model"
      class="field-input"
      rows="4"
      :aria-invalid="error ? 'true' : null"
      :aria-describedby="error ? `${id}-error` : null"
    />

    <input
      v-else
      :id="id"
      v-model="model"
      class="field-input"
      :type="type"
      :autocomplete="autocomplete"
      :inputmode="inputmode"
      :aria-required="required ? 'true' : null"
      :aria-invalid="error ? 'true' : null"
      :aria-describedby="error ? `${id}-error` : null"
    />

    <p v-if="error" :id="`${id}-error`" class="mt-1.5 text-sm font-medium text-[#b23a26]">{{ error }}</p>
  </div>
</template>
