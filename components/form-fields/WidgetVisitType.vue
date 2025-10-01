<template>
  <UFormField
  :label="question.text"
  :required="question.required"
  :forId="question.id"
  :isPHI="question.isPHI"
>
    <select
      :id="question.id"
      :value="modelValue"
      @change="handleChange"
      class="w-full form_control mt-2"
      :required="question.required"
    >
      <option value="">Select visit type</option>
      <option 
        v-for="option in selectOptions" 
        :key="option.value" 
        :value="option.value"
      >
        {{ option.label }}
      </option>
    </select>
  </UFormField>
</template>

<script setup>
import { computed } from 'vue'
import UFormField from './UFormField.vue'

const props = defineProps({
  question: Object,
  modelValue: [String, Number],
})

const emit = defineEmits(['update:modelValue'])

function handleChange(value) {
  emit('update:modelValue', value.target.value)
}

const selectOptions = computed(() => {
  if (props.question.text === 'Test Question for Widget Visit Type') {
    return [
      { label: 'Clinic Visit', value: 'clinic' },
      { label: 'Video Call', value: 'video call' },
      { label: 'Phone Call', value: 'phone call' },
      { label: 'Other', value: 'other' },
    ]
  }
  return props.question.options || []
})
</script>

<style lang="scss" scoped>
@use "@/assets/scss/variables" as *;

.form_control {
  width: 100%;
  padding: $spacing-sm $spacing-xl $spacing-sm $spacing-md !important;
  padding-right: $spacing-2xl !important;
  border: 1px solid $neutral-300;
  border-radius: $border-radius-lg;
  font-size: $font-size-base;
  color: $neutral-800;
  background-color: $neutral-100;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
  font-family: $font-family-primary;
  
  &:focus {
    outline: none;
    border-color: $primary-color;
    box-shadow: 0 0 0 3px rgba(196, 97, 100, 0.1);
  }
}

// Override browser default select styling
select.form_control {
  padding-right: $spacing-2xl !important;
  background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6,9 12,15 18,9'%3e%3c/polyline%3e%3c/svg%3e") !important;
  background-repeat: no-repeat !important;
  background-position: right $spacing-md center !important;
  background-size: 16px !important;
  appearance: none !important;
  -webkit-appearance: none !important;
  -moz-appearance: none !important;
}
</style>
