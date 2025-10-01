<script setup lang="ts">
import { computed } from 'vue'
import UFormField from './UFormField.vue';

const props = defineProps<{
  question: {
    id: string
    text: string
    options: string[]
  }
  modelValue: string | number
  required?: boolean
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: string | number): void
}>()

const items = computed(() =>
  props.question.options.map((opt) => ({
    label: opt,
    value: opt,
  }))
)

function onChange(value: string | number) {
  emit('update:modelValue', value)
}
</script>

<template>
  <UFormField
    :label="question.text"
    :for-id="question.id"
    :required="required"
    :isPHI="question.isPHI"
  >
    <div class="radio_bg_white">
      <div v-for="item in items" :key="item.value" class="mb-2">
        <label class="radio-option">
          <input
            type="radio"
            :name="question.id"
            :value="item.value"
            :checked="modelValue === item.value"
            @change="onChange(item.value)"
            class="mr-2"
          />
          {{ item.label }}
        </label>
      </div>
    </div>
  </UFormField>
</template>

<style lang="scss" scoped>
@use "@/assets/scss/variables" as *;

.radio_bg_white {
  .radio-option {
    display: flex;
    align-items: center;
    cursor: pointer;
    font-size: $font-size-base;
    color: $neutral-800;
    
    input[type="radio"] {
      width: 18px;
      height: 18px;
      accent-color: $primary-color;
      cursor: pointer;
    }
  }
}
</style>
