<template>
  <div class="form-field">
    <label :for="forId" class="form-label">
      <span v-html="label"></span>
      <span v-if="required" class="required-asterisk">*</span>
      <img v-if="isPHI" src="/images/Group_1Group.png" alt="PHI Icon" class="phi-icon-small">
    </label>
    <slot />
  </div>
</template>

<script setup>
const props = defineProps({
  label: {
    type: String,
    required: true,
  },
  required: {
    type: Boolean,
    default: false,
  },
  forId: {
    type: String,
    default: null,
  },
  isPHI: {
    type: Boolean,
    default: false,
  },
})
</script>

<style lang="scss" scoped>
@use "@/assets/scss/variables" as *;

.form-field {
  margin-bottom: $spacing-lg;
  
  .form-label {
    color: $neutral-800;
    font-size: $font-size-base;
    font-weight: $font-weight-semibold;
    line-height: $line-height-tight;
    margin-bottom: $spacing-sm !important;
    font-family: $font-family-primary;
    display: block;
    
    .required-asterisk {
      color: $error-color;
      font-weight: $font-weight-bold;
      font-size: $font-size-lg;
      margin-left: $spacing-xs;
    }
    
    .phi-icon-small {
      width: 14px;
      height: 16px;
      margin-left: $spacing-xs;
      vertical-align: middle;
    }
  }
  
  // Ensure proper spacing between label and input
  > *:not(.form-label) {
    margin-top: 0 !important;
  }
}
</style>
