<template>
  <div class="question-navigation">
    <button 
      v-if="showPrevious"
      @click="$emit('previous')"
      type="button"
      class="nav-button prev-button"
    >
      Previous
    </button>
    
    <button 
      v-if="showNext"
      @click="$emit('next')"
      type="button"
      class="nav-button next-button"
      :disabled="!canProceed"
    >
      Next
    </button>
    
    <button 
      v-if="showSubmit"
      @click="$emit('submit')"
      type="submit"
      class="nav-button submit-button"
      :disabled="!canSubmit"
    >
      Submit
    </button>
  </div>
</template>

<script setup>
defineProps({
  showPrevious: {
    type: Boolean,
    default: false
  },
  showNext: {
    type: Boolean,
    default: false
  },
  showSubmit: {
    type: Boolean,
    default: false
  },
  canProceed: {
    type: Boolean,
    default: true
  },
  canSubmit: {
    type: Boolean,
    default: true
  }
})

defineEmits(['previous', 'next', 'submit'])
</script>

<style lang="scss" scoped>
@use "sass:color";
@use "@/assets/scss/variables" as *;

.question-navigation {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: $spacing-xl;
  gap: $spacing-md;
  
  .nav-button {
    background-color: $primary-light;
    color: black;
    border: none;
    padding: $spacing-sm $spacing-xl;
    border-radius: $border-radius-full;
    font-size: $font-size-base;
    font-weight: $font-weight-normal;
    cursor: pointer;
    font-family: $font-family-primary;
    transition: background-color 0.2s;
    
    &:hover:not(:disabled) {
      background-color: color.adjust($primary-light, $lightness: -10%);
    }
    
    &:disabled {
      background-color: $neutral-300;
      color: $neutral-500;
      cursor: not-allowed;
      opacity: 0.7;
    }
    
    &.prev-button {
      background-color: $neutral-300;
      color: $neutral-700;
      
      &:hover:not(:disabled) {
        background-color: $neutral-400;
      }
    }
    
    &.submit-button {
      background-color: $primary-color;
      color: white;
      
      &:hover:not(:disabled) {
        background-color: $primary-dark;
      }
    }
  }
}
</style> 