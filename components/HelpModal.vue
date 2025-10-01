<template>
  <div v-if="isVisible" class="help-modal-overlay" @click="$emit('close')">
    <div class="help-modal" @click.stop>
      <button class="close-button" @click="$emit('close')">×</button>
      <div class="help-content">
        <h2 class="help-title">
          If you need help text or call: {{ phoneNumber }}
        </h2>
        <p class="help-subtitle">We are Happy to help!!!</p>
        <button class="close-modal-button" @click="$emit('close')">
          Close
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue";
import { DEFAULT_CONTACT_DETAILS } from "@/constants/contact";

const props = defineProps({
  isVisible: {
    type: Boolean,
    default: false,
  },
  phoneNumber: {
    type: String,
    default: DEFAULT_CONTACT_DETAILS.phoneNumber,
  },
});

defineEmits(["close"]);

// Get runtime config for phone number fallback
const config = useRuntimeConfig();
const phoneNumber = computed(
  () =>
    props.phoneNumber ||
    config.public.phoneNumber ||
    DEFAULT_CONTACT_DETAILS.phoneNumber
);
</script>

<style lang="scss" scoped>
@use "sass:color";
@use "@/assets/scss/variables" as *;

.help-modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.help-modal {
  background-color: white;
  border-radius: $border-radius-2xl;
  padding: $spacing-3xl;
  max-width: 500px;
  width: 90%;
  position: relative;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);

  .close-button {
    position: absolute;
    top: $spacing-lg;
    right: $spacing-lg;
    background: none;
    border: none;
    font-size: $font-size-2xl;
    color: $neutral-600;
    cursor: pointer;
    width: 30px;
    height: 30px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;

    &:hover {
      background-color: $neutral-200;
    }
  }

  .help-content {
    text-align: center;

    .help-title {
      font-size: $font-size-xl;
      font-weight: $font-weight-bold;
      color: $neutral-800;
      margin-bottom: $spacing-md;
      line-height: 1.4;
    }

    .help-subtitle {
      font-size: $font-size-base;
      color: $neutral-600;
      margin-bottom: $spacing-2xl;
    }

    .close-modal-button {
      background-color: $primary-light;
      color: black;
      border: none;
      padding: $spacing-md $spacing-2xl;
      border-radius: $border-radius-full;
      font-size: $font-size-base;
      font-weight: $font-weight-semibold;
      cursor: pointer;
      width: 100%;

      &:hover {
        background-color: color.adjust($primary-light, $lightness: -10%);
      }
    }
  }
}
</style>
