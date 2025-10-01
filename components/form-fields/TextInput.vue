<script setup>
import UFormField from './UFormField.vue';

defineProps(['question', 'modelValue', 'required'])
defineEmits(['update:modelValue'])
</script>

<template>
  <UFormField
    :label="question?.text"
    :for-id="question?.id"
    :required="required"
    :isPHI="question?.isPHI"
  >
    <input 
      :id="question.id"
      :value="modelValue"
      :required="required"
      @input="$emit('update:modelValue', $event.target.value)"
      class="w-full form_control"
      type="text"
      :placeholder="question?.placeholder || 'Enter your answer'"
    />
  </UFormField>
</template>

<style lang="scss" scoped>
@use "@/assets/scss/variables" as *;

.form_control {
  width: 100%;
  padding: $spacing-sm $spacing-md;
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
  
  &::placeholder {
    color: $neutral-500;
  }
}
</style>
