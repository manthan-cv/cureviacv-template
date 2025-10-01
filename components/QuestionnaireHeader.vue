<template>
  <header class="questionnaire-header">
    <div class="header-content">
      <div class="logo-section">
        <img src="/images/LOGO.png" alt="Site Logo" class="logo-image" />
      </div>

      <div class="header-actions">
        <button class="help-button" @click="$emit('showHelp')">
          Need Help?
        </button>
        <button class="back-button" @click="$emit('goBack')">Back</button>
      </div>
    </div>
  </header>
</template>

<script setup>
defineEmits(["showHelp", "goBack"]);
</script>

<style lang="scss" scoped>
@use "sass:color";
@use "@/assets/scss/variables" as *;

.questionnaire-header {
  background-color: white;

  .header-content {
    display: flex;
    justify-content: space-between;
    align-items: center;
    max-width: 800px;
    margin: 0 auto;
    padding: $spacing-lg $spacing-md 0 $spacing-md;
  }

  .logo-section {
    .logo-image {
      height: 30px;
      width: auto;
    }
  }

  .header-actions {
    display: flex;
    gap: $spacing-md;

    .help-button,
    .back-button {
      background-color: $neutral-300;
      border: none;
      color: $neutral-700;
      font-size: $font-size-sm;
      padding: $spacing-xs $spacing-md;
      border-radius: $border-radius-lg;
      cursor: pointer;

      &:hover {
        background-color: $neutral-400;
      }
    }
  }
}

// Responsive design
@media (max-width: $breakpoint-md) {
  .questionnaire-header {
    .header-content {
      flex-direction: row;
      gap: $spacing-md;
    }

    .header-actions .help-button,
    .header-actions .back-button {
      font-size: $font-size-xs;
    }
  }
}

@media (max-width: $breakpoint-sm) {
  .questionnaire-header {
    .header-content {
      flex-direction: row;
      gap: $spacing-sm;
    }

    .logo-section .logo-image {
      height: 28px;
    }

    .header-actions .help-button,
    .header-actions .back-button {
      font-size: $font-size-xs;
    }
  }
}
</style>
