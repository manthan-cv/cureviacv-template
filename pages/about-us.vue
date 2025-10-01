<template>
  <div class="about-page">
    <!-- Header Section - Full Width -->
    <div class="page-header">
      <!-- Background Decoration -->
      <div class="background-decoration">
        <img
          src="/images/background-decor.svg"
          alt="Background decoration"
          class="decor-svg"
        />
      </div>
      <div class="header-content">
        <div class="header-text">
          <div class="category-label">ABOUT</div>
          <h1 class="page-title">About {{ siteName }}</h1>
        </div>
      </div>
    </div>

    <!-- Content Section - With Container Padding -->
    <div class="container">
      <div class="content-section">
        <div class="content-wrapper">
          <div class="about-content">
            <section class="mission-section">
              <h2>Mission</h2>
              <p>
                {{ siteName }} is physician and veteran owned. We are dedicated
                to healthy life enhancements for increased physical and mental
                well-being intending to prolong and improve your productive life
                span. {{ siteName }} is not a medical provider and does not
                directly offer medical or pharmacy services which are provided
                by independently licensed partners.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
// Get runtime config for site name
const config = useRuntimeConfig();
const siteName = config.public.siteName || "CareGLP";

// Page metadata
useHead({
  title: `About ${siteName} - Physician & Veteran Owned Healthcare`,
  meta: [
    {
      name: "description",
      content: `${siteName} is physician and veteran owned, dedicated to healthy life enhancements for increased physical and mental well-being.`,
    },
  ],
});
</script>

<style lang="scss" scoped>
@use "sass:color";
@use "@/assets/scss/variables" as *;

.about-page {
  padding: 0;
  background-color: $neutral-100;
  min-height: 100vh;
  position: relative;

  // No horizontal padding on mobile - header should be full width
  @media (max-width: $breakpoint-md) {
    padding-left: 0;
    padding-right: 0;
  }

  @media (max-width: $breakpoint-sm) {
    padding-left: 0;
    padding-right: 0;
  }
}

.page-header {
  background-color: $secondary-color;
  padding: $spacing-3xl 0;
  margin-bottom: $spacing-3xl;
  text-align: center;
  position: relative;
  overflow: hidden;
  width: 100vw;
  margin-left: calc(-50vw + 50%);
  margin-right: calc(-50vw + 50%);
}

.page-header .background-decoration {
  position: absolute;
  top: -50px;
  right: -50px;
  z-index: 1;
  pointer-events: none;
}

.decor-svg {
  width: 300px;
  height: auto;
  opacity: 0.7;
  animation: rotate 100s linear infinite;
  will-change: transform;
  backface-visibility: hidden;
  transform: translateZ(0);
}

@keyframes rotate {
  from {
    transform: rotate(0turn);
  }
  to {
    transform: rotate(1turn);
  }
}

.header-content {
  margin: 0 auto;
  padding: 0;
}

.header-text {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: $spacing-sm;
}

.category-label {
  font-size: $font-size-sm;
  font-weight: $font-weight-semibold;
  color: $neutral-500;
  text-transform: uppercase;
  letter-spacing: 2px;
}

.page-title {
  font-size: $font-size-8xl;
  font-weight: $font-weight-light;
  color: $neutral-800;
  margin: 0;
  font-family: $font-family-lateef;
  line-height: 0.9;
}

.page-subtitle {
  font-size: $font-size-base;
  color: $neutral-500;
  margin-top: $spacing-xs;
}

.container {
  margin: 0 auto;
  padding: $spacing-md $spacing-3xl;

  // Add horizontal padding to content on mobile
  @media (max-width: $breakpoint-md) {
    padding-left: $spacing-lg;
    padding-right: $spacing-lg;
  }

  @media (max-width: $breakpoint-sm) {
    padding-left: $spacing-md;
    padding-right: $spacing-md;
  }
}

.content-section {
  max-width: 1000px;
  margin: 0 auto;
  padding: $spacing-md $spacing-3xl;

  // Add horizontal padding to content on mobile
  @media (max-width: $breakpoint-md) {
    padding-left: $spacing-lg;
    padding-right: $spacing-lg;
  }

  @media (max-width: $breakpoint-sm) {
    padding-left: $spacing-md;
    padding-right: $spacing-md;
  }
}

.content-wrapper {
  background: white;
  border-radius: $border-radius-xl;
  overflow: hidden;
}

.mission-section {
  margin-bottom: $spacing-2xl;

  &:last-child {
    margin-bottom: 0;
  }

  h2 {
    font-size: $font-size-6xl;
    font-family: $font-family-lateef;
    font-weight: $font-weight-light;
    color: $neutral-800;
    margin: 0;
    padding-top: $spacing-lg;
    border-top: 1px solid $neutral-200;

    &:first-child {
      border-top: none;
      padding-top: 0;
    }
  }

  p {
    font-size: $font-size-base;
    line-height: 1.6;
    color: $neutral-600;
    margin: 0 0 $spacing-md 0;
  }
}

/* Mobile responsive */
@media (max-width: $breakpoint-lg) {
  .page-header {
    background: $secondary-color;

    &::before {
      display: none;
    }
  }
}

@media (max-width: $breakpoint-md) {
  .page-header {
    padding: $spacing-2xl 0;
  }

  .page-title {
    font-size: $font-size-4xl;
  }
}

@media (max-width: $breakpoint-sm) {
  .page-header {
    padding: $spacing-xl 0;
  }

  .page-title {
    font-size: $font-size-4xl;
  }
}
</style>
