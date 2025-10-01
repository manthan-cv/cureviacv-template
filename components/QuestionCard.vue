<template>
  <div>
    <div class="question-header">
      <h3 class="question-text">
        {{ question.text }}
        <span v-if="question.required" class="required-indicator">*</span>
        <img v-if="question.isPHI" src="/images/Group_1Group.png" alt="PHI Icon" class="phi-icon-small">
      </h3>
      
      <!-- Hint Text -->
      <p v-if="question.hint" class="question-hint">
        {{ question.hint }}
      </p>
    </div>

    <!-- Error Message -->
    <div v-if="hasError" class="error-message">
      {{ errorMessage }}
    </div>

    <!-- Question Input -->
    <div class="question-input">
      <!-- Text Input -->
      <input 
        v-if="question.type === 'TEXT'"
        :value="modelValue"
        type="text"
        :placeholder="question.placeholder || 'Enter your answer'"
        class="text-input"
        @input="$emit('update:modelValue', $event.target.value)"
      />

      <!-- Number Input -->
      <input 
        v-else-if="question.type === 'NUMBER'"
        :value="modelValue"
        type="number"
        :placeholder="question.placeholder || 'Enter a number'"
        class="number-input"
        @input="$emit('update:modelValue', $event.target.value)"
      />

      <!-- Email Input -->
      <input 
        v-else-if="question.type === 'EMAIL'"
        :value="modelValue"
        type="email"
        placeholder="Enter your email address"
        class="email-input"
        @input="$emit('update:modelValue', $event.target.value)"
      />

      <!-- Phone Input -->
      <input 
        v-else-if="question.type === 'PHONE'"
        :value="modelValue"
        type="tel"
        placeholder="Enter your phone number"
        class="phone-input"
        @input="$emit('update:modelValue', $event.target.value)"
      />

      <!-- Date Input -->
      <input 
        v-else-if="question.type === 'DATE'"
        :value="modelValue"
        type="date"
        class="date-input"
        @input="$emit('update:modelValue', $event.target.value)"
      />

      <!-- Textarea Input -->
      <textarea 
        v-else-if="question.type === 'TEXTAREA'"
        :value="modelValue"
        :placeholder="question.placeholder || 'Enter your answer'"
        rows="4"
        class="textarea-input"
        @input="$emit('update:modelValue', $event.target.value)"
      ></textarea>

      <!-- Single Select -->
      <div v-else-if="question.type === 'SINGLESELECT'" class="select-group">
        <select 
          :value="modelValue"
          class="select-input"
          @change="$emit('update:modelValue', $event.target.value)"
        >
          <option value="">Select an option</option>
          <option 
            v-for="option in question.options" 
            :key="option" 
            :value="option"
          >
            {{ option }}
          </option>
        </select>
      </div>

      <!-- Multi Select -->
      <div v-else-if="question.type === 'MULTISELECT'" class="checkbox-group">
        <label 
          v-for="option in question.options" 
          :key="option"
          class="checkbox-label"
        >
          <input 
            type="checkbox"
            :value="option"
            :checked="Array.isArray(modelValue) && modelValue.includes(option)"
            @change="handleMultiSelectChange(option, $event.target.checked)"
          />
          <span class="checkbox-text">{{ option }}</span>
        </label>
      </div>

      <!-- File Upload -->
      <div v-else-if="question.type === 'FILE'" class="file-upload-group">
        <input 
          type="file"
          @change="handleFileUpload"
          :accept="question.accept || '*'"
          class="file-input"
        />
        <p class="file-hint">Upload your file here</p>
      </div>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  question: {
    type: Object,
    required: true
  },
  modelValue: {
    type: [String, Number, Array],
    default: ''
  },
  hasError: {
    type: Boolean,
    default: false
  },
  errorMessage: {
    type: String,
    default: ''
  }
})

const emit = defineEmits(['update:modelValue'])

const handleMultiSelectChange = (option, checked) => {
  const currentValue = Array.isArray(props.modelValue) ? [...props.modelValue] : []
  
  if (checked) {
    if (!currentValue.includes(option)) {
      currentValue.push(option)
    }
  } else {
    const index = currentValue.indexOf(option)
    if (index > -1) {
      currentValue.splice(index, 1)
    }
  }
  
  emit('update:modelValue', currentValue)
}

const handleFileUpload = (event) => {
  const file = event.target.files[0]
  if (file) {
    // Handle file upload logic here
    console.log('File uploaded:', file.name)
  }
}
</script>

<style lang="scss" scoped>
@use "sass:color";
@use "@/assets/scss/variables" as *;

.question-header {
  margin-bottom: $spacing-md;
}

.question-text {
  font-size: $font-size-lg;
  font-weight: $font-weight-semibold;
  color: $neutral-800;
  margin-bottom: $spacing-xs;
  line-height: 1.4;
  font-family: $font-family-primary;
  
  .required-indicator {
    color: $primary-color;
  }
}

.phi-icon-small {
  width: 16px;
  height: 18px;
  margin-left: $spacing-xs;
  vertical-align: middle;
}

.question-hint {
  font-size: $font-size-sm;
  color: $neutral-600;
  margin-top: $spacing-xs;
  margin-bottom: $spacing-lg;
  font-family: $font-family-primary;
  font-style: italic;
}

.error-message {
  background-color: red;
  color: white;
  padding: $spacing-sm $spacing-md;
  border-radius: $border-radius-lg;
  font-size: $font-size-sm;
  margin-bottom: $spacing-md;
}

.question-input {
  margin-bottom: $spacing-lg;
  
  // Direct input styles
  input,
  textarea,
  select {
    width: 100%;
    padding: .8rem;
    border: 1.5px solid $neutral-400;
    border-radius: $border-radius-lg;
    font-size: $font-size-base;
    background-color: white;
    font-family: $font-family-primary;
    appearance: none;
    -webkit-appearance: none;
    -moz-appearance: none;
    
    &:focus {
      outline: none;
      border-color: $primary-color;
      box-shadow: 0 0 0 3px color.adjust($secondary-color, $alpha: -0.8);
    }
    
    &.error {
      border-color: $primary-color;
    }
  }
  
  .select-group {
    position: relative;
    
    .select-input {
      width: 100%;
      padding: .8rem;
      padding-right: 2.5rem;
      border: 1.5px solid $neutral-400;
      border-radius: $border-radius-lg;
      font-size: $font-size-base;
      background-color: white;
      font-family: $font-family-primary;
      appearance: none;
      -webkit-appearance: none;
      -moz-appearance: none;
      background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6,9 12,15 18,9'%3e%3c/polyline%3e%3c/svg%3e");
      background-repeat: no-repeat;
      background-position: right 0.75rem center;
      background-size: 1em;
      
      &:focus {
        outline: none;
        border-color: $primary-color;
        box-shadow: 0 0 0 3px color.adjust($secondary-color, $alpha: -0.8);
      }
      
      &.error {
        border-color: $primary-color;
      }
    }
  }
  
  .checkbox-group {
    display: flex;
    flex-direction: column;
    gap: $spacing-md;
    
    .checkbox-label {
      display: flex;
      align-items: center;
      gap: $spacing-sm;
      cursor: pointer;
      font-family: $font-family-primary;
      
      input[type="checkbox"] {
        width: auto;
        margin: 0;
        appearance: none;
        -webkit-appearance: none;
        -moz-appearance: none;
        width: 16px;
        height: 16px;
        padding: .5rem;
        border-radius: $border-radius-sm;
        border: 2px solid $neutral-400;
        background-color: white;
        cursor: pointer;
        position: relative;
        
        &:checked {
          background-color: $primary-color;
          border-color: $primary-color;
          
          &::after {
            content: '✓';
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            color: white;
            font-size: 12px;
            font-weight: bold;
          }
        }
        
        &:hover {
          border-color: $primary-color;
        }
      }
      
      .checkbox-text {
        font-size: $font-size-base;
        color: $neutral-700;
        line-height: 1.4;
        font-family: $font-family-primary;
      }
    }
  }
  
  .file-upload-group {
    .file-input {
      width: 100%;
      padding: $spacing-md;
      border: 1.5px solid $neutral-400;
      border-radius: $border-radius-lg;
      font-size: $font-size-base;
      background-color: white;
      font-family: $font-family-primary;
      
      &:focus {
        outline: none;
        border-color: $primary-color;
        box-shadow: 0 0 0 3px color.adjust($secondary-color, $alpha: -0.8);
      }
    }
    
    .file-hint {
      font-size: $font-size-sm;
      color: $neutral-600;
      margin-top: $spacing-xs;
      font-style: italic;
    }
  }
}
</style> 