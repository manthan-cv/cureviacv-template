<script setup lang="ts">
import { ref, computed, watch, watchEffect, shallowRef } from 'vue'
import UFormField from './UFormField.vue'

const props = defineProps({
  question: Object,
  modelValue: {
    type: String,
    default: null,
  },
  required: {
    type: Boolean,
    default: false,
  }
})

const emit = defineEmits(["update:modelValue"])

const isOpen = ref(false)

const internalValue = computed({
  get: () => props.modelValue,
  set: (val) => {
    emit('update:modelValue', val ?? null)
  },
})

watch(internalValue, (newVal) => {
  if (newVal) {
    isOpen.value = false
  }
})

function handleDateChange(event) {
  internalValue.value = event.target.value
}
</script>

<template>
      <UFormField
      :label="question?.text"
      :for-id="question?.id"
      :required="required"
      :isPHI="question?.isPHI"
    >
    <input
      type="date"
      :value="modelValue"
      @change="handleDateChange"
      class="w-full form_control"
      :required="required"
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
}
</style>
