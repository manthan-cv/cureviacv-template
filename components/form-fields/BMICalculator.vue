<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import UFormField from './UFormField.vue'

const props = defineProps({
  question: Object,
  modelValue: Object,
  required: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['update:modelValue'])

const heightFeet = ref('')
const heightInches = ref('')
const weight = ref('')

onMounted(() => {
  if (props.modelValue) {
    heightFeet.value = props.modelValue.heightFeet || ''
    heightInches.value = props.modelValue.heightInches || ''
    weight.value = props.modelValue.weight || ''
  }
})

const heightMeters = computed(() => {
  if (!heightFeet.value && !heightInches.value) return 0
  const feet = parseFloat(heightFeet.value) || 0
  const inches = parseFloat(heightInches.value) || 0
  const totalInches = feet * 12 + inches
  return totalInches * 0.0254
})

// for weight in KG 
// const bmi = computed(() => {
//   const h = heightMeters.value
//   const w = parseFloat(weight.value)
//   return h > 0 && w > 0 ? (w / (h * h)).toFixed(2) : ''
// })

// for weight in Pounds
const bmi = computed(() => {
  const h = heightMeters.value
  const wLbs = parseFloat(weight.value)
  const wKg = wLbs * 0.453592
  return h > 0 && wKg > 0 ? (wKg / (h * h)).toFixed(2) : ''
})

watch([heightFeet, heightInches, weight], () => {
  emit('update:modelValue', {
    heightFeet: heightFeet.value,
    heightInches: heightInches.value,
    weight: weight.value,
    bmi: bmi.value,
  })
})
</script>

<template>
  <div>
    <UFormField
      :label="question.text"
      :for-id="question.id"
      :required="required"
      :isPHI="question.isPHI"
    >
      <div class="flex flex-col space-y-4">
        <div class="height-inputs">
          <label class="block text-sm font-medium mb-1">
            Height <span v-if="required" class="text-red-600">*</span>
          </label>
          <div class="flex gap-2">
            <select
              v-model="heightFeet"
              class="form_control flex-1"
            >
              <option value="">Feet</option>
              <option v-for="i in 8" :key="i" :value="i + 3">{{ i + 3 }}</option>
            </select>
            
            <select
              v-model="heightInches"
              class="form_control flex-1"
            >
              <option value="">Inches</option>
              <option v-for="i in 12" :key="i" :value="i - 1">{{ i - 1 }}</option>
            </select>
          </div>
        </div>

        <div>
          <label class="block text-sm font-medium mb-1">
            Weight (lbs) <span v-if="required" class="text-red-600">*</span>
          </label>
          <input
            v-model="weight"
            type="number"
            placeholder="Enter weight (in pounds)"
            class="w-full form_control"
            min="50"
            max="500"
          />
        </div>

        <div v-if="bmi" class="mt-2 text-sm text-gray-700 flex items-center">
          <div class="bmi-badge">
            <strong>BMI:</strong> {{ bmi }}
          </div>
          <p class="text-black font-semibold ml-3">You qualify (Threshold 1)</p>
        </div>
      </div>
    </UFormField>
  </div>
</template>

<style lang="scss" scoped>
@use "@/assets/scss/variables" as *;

.height-inputs {
  .flex {
    display: flex;
  }
  
  .gap-2 {
    gap: $spacing-sm;
  }
  
  .flex-1 {
    flex: 1;
  }
}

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

.bmi-badge {
  background-color: $neutral-200;
  border: 1px solid $neutral-300;
  border-radius: $border-radius-md;
  padding: $spacing-xs $spacing-sm;
  font-size: $font-size-sm;
  color: $neutral-800;
}

.text-gray-700 {
  color: $neutral-600;
}

.text-red-600 {
  color: $error-color;
}

.text-black {
  color: $neutral-800;
}

.font-semibold {
  font-weight: $font-weight-semibold;
}

.ml-3 {
  margin-left: $spacing-md;
}
</style>
