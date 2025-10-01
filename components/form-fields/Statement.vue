<script setup>
defineProps(['question', 'modelValue', 'required'])
defineEmits(['update:modelValue'])
</script>

<template>
  <div class="statement-component">
    <div class="statement-content" v-html="question.text"></div>
  </div>
</template>

<style lang="scss" scoped>
@use "@/assets/scss/variables" as *;

.statement-component {
  margin-bottom: $spacing-md;
  
  .statement-content {
    color: $neutral-700;
    font-size: $font-size-base;
    line-height: $line-height-relaxed;
    padding: $spacing-md;
    background-color: $neutral-200;
    border-radius: $border-radius-lg;
    border-left: 4px solid $primary-color;
  }
}
</style>
