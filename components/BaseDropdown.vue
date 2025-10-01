<template>
  <div class="w-dropdown" :class="{ 'w--open': isOpen }" data-hover="true" data-delay="0" @mouseenter="handleMouseEnter" @mouseleave="handleMouseLeave">
    <div class="w-dropdown-toggle" @click="toggleDropdown">
      <slot name="trigger" />
    </div>
    
    <nav class="w-dropdown-list" @mouseenter="handleMouseEnter" @mouseleave="handleMouseLeave">
      <div class="dropdown-content">
        <slot name="content" />
      </div>
    </nav>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const isOpen = ref(false)
let closeTimeout = null

const handleMouseEnter = () => {
  if (closeTimeout) {
    clearTimeout(closeTimeout)
    closeTimeout = null
  }
  isOpen.value = true
}

const handleMouseLeave = () => {
  closeTimeout = setTimeout(() => {
    isOpen.value = false
  }, 150) // Reduced delay to match Webflow
}

const toggleDropdown = () => {
  isOpen.value = !isOpen.value
}
</script>

<style lang="scss" scoped>
@use "@/assets/scss/variables" as *;

.w-dropdown {
  display: inline-block;
  position: relative;
  text-align: left;
  margin-left: auto;
  margin-right: auto;
  z-index: 1000;
}

.w-dropdown-toggle {
  user-select: none;
  display: inline-block;
  cursor: pointer;
  padding-right: 40px;
  position: relative;
  vertical-align: top;
  text-decoration: none;
  color: $neutral-800;
  padding: 0;
  text-align: left;
  margin-left: auto;
  margin-right: auto;
  white-space: nowrap;
  
  &:focus {
    outline: 0;
  }
}

.w-dropdown-list {
  position: absolute;
  background: $neutral-100;
  display: none;
  min-width: 100%;
  border: 1px solid $neutral-300;
  border-radius: $border-radius-2xl;
  box-shadow: $shadow-md;
  z-index: 1001;
  margin-top: $spacing-sm;
  padding: $spacing-md;
  overflow: visible;
  
  transition: opacity $transition-fast, transform $transition-fast;
}

.w-dropdown.w--open .w-dropdown-list {
  display: block;
  opacity: 1;
  transform: translateY(0);
}

.w-dropdown:not(.w--open) .w-dropdown-list {
  opacity: 0;
  transform: translateY(-10px);
  pointer-events: none;
}
</style> 