<template>
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    version="1.1" 
    viewBox="0 0 28 28" 
    :class="`check-icon ${sizeClass}`"
    :style="{ color: color }"
  >
    <circle class="st1" cx="14" cy="14" r="14"/>
    <path class="st0" d="M20.5,9.5l-8.3,8.3c-.4.4-1,.4-1.4,0l-3.3-3.3"/>
  </svg>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  size: {
    type: String,
    default: 'medium',
    validator: (value) => ['small', 'medium', 'large'].includes(value)
  },
  color: {
    type: String,
    default: 'currentColor'
  }
})

const sizeClass = computed(() => `size-${props.size}`)
</script>

<style lang="scss" scoped>
@use "@/assets/scss/variables" as *;

.check-icon {
  display: inline-block;
  
  // Size variants
  &.size-small {
    width: 1.5rem;
    height: 1.5rem;
  }
  
  &.size-medium {
    width: 2rem;
    height: 2rem;
  }
  
  &.size-large {
    width: 3rem;
    height: 3rem;
  }
  
  .st1 {
    fill: currentColor;
  }
  
  .st0 {
    fill: none;
    stroke: #fff;
    stroke-linecap: round;
    stroke-miterlimit: 10;
    stroke-width: 2px;
  }
}
</style> 