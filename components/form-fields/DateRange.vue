<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import UFormField from './UFormField.vue'

const props = defineProps({
  question: Object,
  modelValue: {
    type: Object as () => { start?: string; end?: string } | null,
    default: null,
  },
  required: {
    type: Boolean,
    default: false,
  }
})
const emit = defineEmits(["update:modelValue"])

const isOpen = ref(false)
const internalValue: any = computed({
  get: () => props?.modelValue,
  set: (val) => emit('update:modelValue', val),
})

watch(internalValue, (newVal) => {
  if (newVal?.start && newVal?.end) {
    setTimeout(() => {
      isOpen.value = false
    }, 200) 
  }
})

function handleStartDateChange(event) {
  internalValue.value = {
    ...internalValue.value,
    start: event.target.value
  }
}

function handleEndDateChange(event) {
  internalValue.value = {
    ...internalValue.value,
    end: event.target.value
  }
}
</script>

<template>
      <UFormField
      :label="question?.text"
      :for-id="question?.id"
      :required="required"
      :isPHI="question?.isPHI"
    >
    <div class="date-range-container">
      <div class="date-input-group">
        <label class="date-label">Start Date</label>
        <input
          type="date"
          :value="modelValue?.start || ''"
          @change="handleStartDateChange"
          class="date-input"
          :required="required"
        />
      </div>
      
      <div class="date-input-group">
        <label class="date-label">End Date</label>
        <input
          type="date"
          :value="modelValue?.end || ''"
          @change="handleEndDateChange"
          class="date-input"
          :required="required"
        />
      </div>
    </div>
  </UFormField>
</template>

<style lang="scss" scoped>
@use "@/assets/scss/variables" as *;

.date-range-container {
  display: flex;
  gap: $spacing-md;
  
  @media (max-width: 768px) {
    flex-direction: column;
    gap: $spacing-sm;
  }
}

.date-input-group {
  flex: 1;
  
  .date-label {
    display: block;
    font-size: $font-size-sm;
    color: $neutral-600;
    margin-bottom: $spacing-xs;
    font-weight: $font-weight-medium;
  }
  
  .date-input {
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
}
</style>
