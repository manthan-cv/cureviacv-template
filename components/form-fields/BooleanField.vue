<script setup>
import { ref, watch } from 'vue'
import UFormField from './UFormField.vue';

const props = defineProps({
  modelValue: {
    type: [String, Boolean],
    default: null,
  },
  required: Boolean,
  question: Object,
})
const emit = defineEmits(['update:modelValue'])
const items = ref([
  { label: 'Yes', value: 'Yes' },
  { label: 'No', value: 'No' }
])
const value = ref(props.modelValue)
watch(() => props.modelValue, v => { value.value = v })
watch(value, v => { emit('update:modelValue', v) })
</script>

<template>
  <div>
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
              :checked="value === item.value"
              @change="value = item.value"
              class="mr-2"
            />
            {{ item.label }}
          </label>
        </div>
      </div>
    </UFormField>
  </div>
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
