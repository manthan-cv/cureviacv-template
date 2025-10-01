<script setup>
import UFormField from './UFormField.vue'

const props = defineProps({
  question: Object,
  modelValue: {
    type: Array,
    default: () => [],
  },
  required: Boolean,
})
const emit = defineEmits(['update:modelValue'])

const NONE_OPTIONS = ["None of the Above","None of the above","None of these","none of the above"]
function toggleOption(checked, opt) {
  let newVal = [...props.modelValue]
  const NoneOptions = NONE_OPTIONS.includes(opt)
  if (checked) {
    if (NoneOptions) {
      newVal = [opt]
    } else {
      newVal = newVal.filter(val => !NONE_OPTIONS.includes(val))
      if (!newVal.includes(opt)) {
        newVal.push(opt)
      }
    }
  } else {
    const index = newVal.indexOf(opt)
    if (index !== -1) {
      newVal.splice(index, 1)
    }
  }

  emit('update:modelValue', newVal)
}
</script>

<template>
  <UFormField :label="question.text" :required="required" :forId="question.id" :isPHI="question.isPHI">
    <div class="checkbox-list">
      <div v-for="opt in question.options" :key="opt" class="checkbox-option">
        <label class="form_control_checkbox">
          <input
            type="checkbox"
            :checked="modelValue.includes(opt)"
            @change="checked => toggleOption(checked.target.checked, opt)"
            :id="`${question.id}-${opt}`"
            class="mr-2"
          />
          {{ opt }}
        </label>
      </div>
    </div>
  </UFormField>
</template>

<style lang="scss" scoped>
@use "@/assets/scss/variables" as *;

.checkbox-list {
  padding-top: $spacing-md;
}

.checkbox-option {
  margin-bottom: $spacing-md;
}

.form_control_checkbox {
  display: flex;
  align-items: center;
  cursor: pointer;
  font-size: $font-size-base;
  color: $neutral-800;
  gap: $spacing-sm;
  
  input[type="checkbox"] {
    width: 18px;
    height: 18px;
    accent-color: $primary-color;
    cursor: pointer;
    flex-shrink: 0;
    margin: 0;
  }
}
</style>
