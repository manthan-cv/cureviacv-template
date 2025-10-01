<template>
  <button 
    :class="[
      'base-button',
      `base-button--${variant}`,
      `base-button--${size}`,
      { 'base-button--full-width': fullWidth }
    ]"
    :disabled="disabled"
    @click="$emit('click')"
  >
    <slot />
  </button>
</template>

<script setup>
defineProps({
  variant: {
    type: String,
    default: 'primary',
    validator: (value) => ['primary', 'secondary', 'outline'].includes(value)
  },
  size: {
    type: String,
    default: 'medium',
    validator: (value) => ['small', 'medium', 'large'].includes(value)
  },
  fullWidth: {
    type: Boolean,
    default: false
  },
  disabled: {
    type: Boolean,
    default: false
  }
})

defineEmits(['click'])
</script>

<style lang="scss" scoped>
@use "@/assets/scss/variables" as *;

.base-button {
  border: none;
  padding: $spacing-sm $spacing-lg;
  border-radius: $border-radius-full;
  font-weight: $font-weight-medium;
  font-size: $font-size-base;
  cursor: pointer;
  transition: all $transition-normal;
  font-family: $font-family-primary;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;
  min-height: 44px;
}

.base-button--small {
  padding: $spacing-xs $spacing-md;
  font-size: $font-size-sm;
  min-height: 36px;
}

.base-button--medium {
  padding: $spacing-sm $spacing-lg;
  font-size: $font-size-base;
  min-height: 44px;
}

.base-button--large {
  padding: $spacing-md $spacing-xl;
  font-size: $font-size-lg;
  min-height: 52px;
}

.base-button--primary {
  background-color: $primary-color;
  color: $neutral-100;
  
  &:hover {
    background-color: $primary-dark;
  }
  
  &:disabled {
    background-color: $neutral-400;
    color: $neutral-600;
    cursor: not-allowed;
    opacity: 0.6;
  }
}

.base-button--secondary {
  background-color: $secondary-color;
  color: $neutral-800;
  border: 1px solid $neutral-300;
  
  &:hover {
    background-color: $neutral-200;
  }
  
  &:disabled {
    background-color: $neutral-200;
    color: $neutral-500;
    border-color: $neutral-400;
    cursor: not-allowed;
    opacity: 0.6;
  }
}

.base-button--outline {
  background-color: transparent;
  color: $primary-color;
  border: 2px solid $primary-color;
  
  &:hover {
    background-color: $primary-color;
    color: $neutral-100;
  }
  
  &:disabled {
    background-color: transparent;
    color: $neutral-400;
    border-color: $neutral-400;
    cursor: not-allowed;
    opacity: 0.6;
  }
}

.base-button--full-width {
  width: 100%;
}

// General disabled state
.base-button:disabled {
  cursor: not-allowed;
  pointer-events: none;
}

/* Mobile responsive */
@media (max-width: $breakpoint-md) {
  .base-button {
    padding: $spacing-sm $spacing-md;
    font-size: $font-size-sm;
  }
  
  .base-button--large {
    padding: $spacing-sm $spacing-lg;
    font-size: $font-size-base;
  }
}
</style> 