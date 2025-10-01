<template>
  <section class="image-slider-section">
    <div class="container">
      <!-- Header Section -->
      <div class="slider-header">
        <div class="header-badge">
          <span class="badge-line" />
          BEFORE & AFTER
        </div>

        <h2 class="slider-title">
          Visible <span class="highlight">transformations</span>.
        </h2>

        <p class="slider-subtitle">
          See and experience the {{ siteName }} difference.
        </p>
      </div>

      <!-- Image Slider Container -->
      <div class="slider-container">
        <!-- Navigation Arrows -->
        <button class="nav-arrow nav-arrow-left" @click="previousImage">
          <Icon name="heroicons:chevron-left" class="nav-icon" />
        </button>

        <button class="nav-arrow nav-arrow-right" @click="nextImage">
          <Icon name="heroicons:chevron-right" class="nav-icon" />
        </button>

        <!-- Image Comparison Container -->
        <div class="comparison-container" ref="comparisonContainer">
          <!-- Before Image -->
          <div class="image-wrapper before-image">
            <img
              :src="currentBeforeImage"
              :alt="`Before transformation ${currentImageIndex + 1}`"
              class="comparison-image"
            />
            <div class="image-label before-label">before</div>
          </div>

          <!-- After Image -->
          <div
            class="image-wrapper after-image"
            :style="{
              clipPath: `polygon(${dividerPosition}% 0, 100% 0, 100% 100%, ${dividerPosition}% 100%)`,
            }"
          >
            <img
              :src="currentAfterImage"
              :alt="`After transformation ${currentImageIndex + 1}`"
              class="comparison-image"
            />
            <div class="image-label after-label">after</div>
          </div>

          <!-- Draggable Divider -->
          <div
            class="slider-divider"
            :style="{ left: dividerPosition + '%' }"
            @mousedown="startDrag"
            @touchstart="startDrag"
          >
            <div class="divider-handle">
              <Icon name="heroicons:chevron-left" class="handle-icon left" />
              <Icon name="heroicons:chevron-right" class="handle-icon right" />
            </div>
          </div>

          <!-- Divider Line -->
          <div
            class="divider-line"
            :style="{ left: dividerPosition + '%' }"
          ></div>
        </div>

        <!-- Pagination Dots -->
        <div class="pagination-dots">
          <button
            v-for="(pair, index) in imagePairs"
            :key="index"
            class="dot"
            :class="{ active: index === currentImageIndex }"
            @click="goToImage(index)"
          ></button>
        </div>
      </div>

      <!-- CTA Button -->
      <div class="slider-cta">
        <BaseButton variant="primary" size="large" @click="scrollToProducts"
          >Don't Wait - Get Started</BaseButton
        >
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, onUnmounted } from "vue";
import BaseButton from "./BaseButton.vue";
import { Icon } from "#components";
import { useQualifyClick } from "@/composables/useQualifyClick";

// Get runtime config for site name
const config = useRuntimeConfig();
const siteName = config.public.siteName || "CareGLP";

// Image pairs configuration - easily extensible
const imagePairs = ref([
  { before: "/images/4-a.jpg", after: "/images/4-b.jpg" },
  { before: "/images/5-a.jpg", after: "/images/5-b.jpg" },
  { before: "/images/6-a.jpg", after: "/images/6-b.jpg" },
  { before: "/images/7-a.jpg", after: "/images/7-b.jpg" },
]);

const currentImageIndex = ref(0);
const dividerPosition = ref(50);
const isDragging = ref(false);

// Computed properties
const currentBeforeImage = computed(
  () => imagePairs.value[currentImageIndex.value]?.before
);
const currentAfterImage = computed(
  () => imagePairs.value[currentImageIndex.value]?.after
);

// Navigation methods
const nextImage = () => {
  if (currentImageIndex.value < imagePairs.value.length - 1) {
    currentImageIndex.value++;
  } else {
    currentImageIndex.value = 0; // Loop back to first image
  }
};

const previousImage = () => {
  if (currentImageIndex.value > 0) {
    currentImageIndex.value--;
  } else {
    currentImageIndex.value = imagePairs.value.length - 1; // Loop to last image
  }
};

const goToImage = (index) => {
  currentImageIndex.value = index;
};

// Drag functionality
const startDrag = (event) => {
  isDragging.value = true;
  document.addEventListener("mousemove", handleDrag);
  document.addEventListener("mouseup", stopDrag);
  document.addEventListener("touchmove", handleDrag);
  document.addEventListener("touchend", stopDrag);
  event.preventDefault();
};

const handleDrag = (event) => {
  if (!isDragging.value) return;

  const container = event.target.closest(".comparison-container");
  if (!container) return;

  const rect = container.getBoundingClientRect();
  const clientX = event.type.includes("touch")
    ? event.touches[0].clientX
    : event.clientX;
  const position = ((clientX - rect.left) / rect.width) * 100;

  dividerPosition.value = Math.max(0, Math.min(100, position));
};

const stopDrag = () => {
  isDragging.value = false;
  document.removeEventListener("mousemove", handleDrag);
  document.removeEventListener("mouseup", stopDrag);
  document.removeEventListener("touchmove", handleDrag);
  document.removeEventListener("touchend", stopDrag);
};

// Cleanup on unmount
onUnmounted(() => {
  stopDrag();
});

// Use centralized logic for Get Started button
const { handleDefaultQualifyClick } = useQualifyClick();
const scrollToProducts = handleDefaultQualifyClick;
</script>

<style lang="scss" scoped>
@use "@/assets/scss/variables" as *;

.image-slider-section {
  background-color: $neutral-100;
  padding: $spacing-2xl 0;
}

.container {
  max-width: $container-max-width;
  margin: 0 auto;
  padding: 0 $container-padding;
}

.slider-header {
  text-align: center;
  margin-bottom: $spacing-2xl;
}

.header-badge {
  display: inline-flex;
  align-items: center;
  gap: $spacing-sm;
  color: $neutral-500;
  padding: $spacing-xs $spacing-md;
  font-size: $font-size-sm;
  font-weight: $font-weight-semibold;
  text-transform: uppercase;
  letter-spacing: 2px;
  margin-bottom: $spacing-md;

  .badge-line {
    width: 2.5rem;
    height: 2px;
    background-color: $neutral-400;
    border-radius: $border-radius-full;
  }
}

.slider-title {
  font-family: $font-family-lateef;
  font-weight: $font-weight-light;
  font-size: $font-size-7xl;
  color: $neutral-800;
  margin-bottom: $spacing-md;
  margin-top: $spacing-sm;
  line-height: 0.9;

  .highlight {
    color: $primary-dark;
  }
}

.slider-subtitle {
  font-size: $font-size-lg;
  color: $neutral-600;
  line-height: $line-height-relaxed;
  max-width: 600px;
  margin: 0 auto;
}

.slider-container {
  position: relative;
  max-width: 800px;
  margin: 0 auto $spacing-2xl;
}

.comparison-container {
  position: relative;
  width: 100%;
  max-width: 500px;
  height: 750px;
  border-radius: 30px;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  margin: 0 auto;
}

.image-wrapper {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
}

.before-image {
  z-index: 1;
}

.after-image {
  z-index: 2;
}

.comparison-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
}

.image-label {
  position: absolute;
  top: $spacing-md;
  padding: $spacing-xs $spacing-sm;
  background-color: rgba(0, 0, 0, 0.7);
  color: white;
  font-size: $font-size-sm;
  font-weight: $font-weight-medium;
  border-radius: $border-radius-sm;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.before-label {
  left: $spacing-md;
}

.after-label {
  right: $spacing-md;
}

.slider-divider {
  position: absolute;
  top: 0;
  width: 4px;
  height: 100%;
  background-color: white;
  cursor: ew-resize;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: center;
  transform: translateX(-50%);

  &:hover {
    background-color: $primary-dark;
  }
}

.divider-handle {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 44px;
  height: 44px;
  background-color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
  border: 2px solid $primary-dark;
  color: $primary-dark;

  .handle-icon {
    width: 20px;
    height: 20px;

    &.left {
      margin-right: -3px;
    }

    &.right {
      margin-left: -3px;
    }
  }
}

.divider-line {
  position: absolute;
  top: 0;
  width: 2px;
  height: 100%;
  background-color: white;
  z-index: 9;
}

.nav-arrow {
  position: absolute;
  top: 50%;
  width: 56px;
  height: 56px;
  background-color: white;
  border: 2px solid $neutral-400;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  color: $primary-dark;
  z-index: 15;
  transition: all 0.2s ease;

  .nav-icon {
    width: 28px;
    height: 28px;
  }
}

.nav-arrow-left {
  left: 0;
  transform: translate(-50%, -50%);

  &:hover {
    background-color: $primary-dark;
    color: white;
    border-color: $primary-dark;
    transform: translate(-50%, -50%) scale(1.1);
  }
}

.nav-arrow-right {
  right: 0;
  transform: translate(50%, -50%);

  &:hover {
    background-color: $primary-dark;
    color: white;
    border-color: $primary-dark;
    transform: translate(50%, -50%) scale(1.1);
  }
}

.pagination-dots {
  display: flex;
  justify-content: center;
  gap: $spacing-sm;
  margin-top: $spacing-lg;
}

.dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  border: none;
  background-color: $neutral-300;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background-color: $neutral-400;
  }

  &.active {
    background-color: $primary-dark;
    transform: scale(1.2);
  }
}

.slider-cta {
  text-align: center;
}

/* Mobile responsive */
@media (max-width: $breakpoint-lg) {
  .slider-title {
    font-size: $font-size-4xl;
    text-align: center;
  }

  .header-badge {
    font-size: $font-size-xs;
    padding: 0;
    text-align: center;
  }

  .slider-header {
    text-align: center;
  }

  .comparison-container {
    max-width: 450px;
    height: 675px;
    border-radius: 25px;
  }

  .nav-arrow {
    width: 40px;
    height: 40px;
  }

  .nav-arrow-left {
    left: 0;
    transform: translate(-50%, -50%);
  }

  .nav-arrow-right {
    right: 0;
    transform: translate(50%, -50%);
  }
}

@media (max-width: $breakpoint-md) {
  .slider-title {
    font-size: $font-size-4xl;
    text-align: center;
  }

  .comparison-container {
    max-width: 400px;
    height: 600px;
    border-radius: 20px;
  }

  .nav-arrow {
    width: 35px;
    height: 35px;
  }

  .nav-arrow-left {
    left: 10px;
    transform: translate(0, -50%) !important;
  }

  .nav-arrow-right {
    right: 10px;
    transform: translate(0, -50%) !important;
  }
}

@media (max-width: $breakpoint-sm) {
  .slider-title {
    font-size: $font-size-4xl;
    text-align: center;
  }

  .comparison-container {
    max-width: 350px;
    height: 525px;
    border-radius: 18px;
  }

  .nav-arrow {
    width: 30px;
    height: 30px;
  }

  .nav-arrow-left {
    left: 5px;
    transform: translate(0, -50%) !important;
  }

  .nav-arrow-right {
    right: 5px;
    transform: translate(0, -50%) !important;
  }

  .image-label {
    font-size: $font-size-xs;
    padding: $spacing-xs;
  }
}
</style>
