<template>
  <section class="obesity-stats" ref="obesityStatsSection">
    <div class="container">
      <div class="stats-content">
        <!-- Left Content -->
        <div class="stats-text">
          <div class="stats-badge">
            <span class="badge-line" />
            THE OBESITY EPIDEMIC
          </div>
          
          <h2 class="stats-title">
            Nearly <span class="highlight">70%</span> of U.S. adults are <span class="highlight">overweight</span>.
          </h2>
          
          <p class="stats-description">
            Nearly 70% of adults in the U.S. struggle with being overweight, which can lead to a range of health issues—from diabetes to heart disease. Managing weight is not just about appearance; it's about improving overall well-being and reducing long-term health risks.
          </p>
        </div>
        
        <!-- Right Image with Overlays -->
        <div class="stats-image">
          <img 
            src="/images/women-city-coffee-03.jpg" 
            alt="Woman with coffee cup in city" 
            class="stats-img"
          />
          <div class="data-overlays">
            <div class="overlay-box top" :class="{ 'animate-in': isInView }">
              <span class="overlay-number">35%</span> Overweight
            </div>
            <div class="overlay-box bottom" :class="{ 'animate-in': isInView }">
              <span class="overlay-number">34%</span> Obese
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { useAnimationOnce } from '@/composables/useAnimationOnce'

const { isInView, elementRef: obesityStatsSection } = useAnimationOnce()
</script>

<style lang="scss" scoped>
@use "@/assets/scss/variables" as *;

.obesity-stats {
  background-color: $neutral-100;
}

.container {
  max-width: $container-max-width;
  margin: 0 auto;
  padding: 0 $spacing-lg;
  
  @media (max-width: $breakpoint-lg) {
    padding: 0 $spacing-lg;
  }
  
  @media (max-width: $breakpoint-md) {
    padding: 0 $spacing-lg;
  }
  
  @media (max-width: $breakpoint-sm) {
    padding: 0 $spacing-lg;
  }
}

.stats-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: $spacing-3xl;
  align-items: center;
  padding: $spacing-6xl 0 $spacing-3xl 0;
}

.stats-badge {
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

.stats-title {
  font-family: $font-family-lateef;
  font-size: $font-size-7xl;
  font-weight: $font-weight-light;
  color: $neutral-800;
  margin-bottom: $spacing-xl;
  margin-top: $spacing-sm;
  line-height: .9;
  
  .highlight {
    color: $primary-dark;
  }
}

.stats-description {
  font-size: $font-size-lg;
  color: $neutral-600;
  line-height: $line-height-relaxed;
  margin-top: $spacing-sm;
}

.stats-image {
  position: relative;
  display: flex;
  justify-content: flex-end;
  align-items: center;
}

.stats-img {
  width: 85%;
  aspect-ratio: 6/7;
  height: auto;
  object-fit: cover;
  border-radius: $border-radius-xl;
  box-shadow: $shadow-lg;
}

.data-overlays {
  position: absolute;
  top: 10%;
  left: 0%;
  display: flex;
  flex-direction: column;
  gap: $spacing-md;
}

.overlay-box {
  background: white;
  display: flex;
  align-items: center;
  gap: $spacing-sm;
  width: fit-content;
  padding: $spacing-lg $spacing-2xl;
  border-radius: $border-radius-2xl;
  border: 1px solid $neutral-300;
  box-shadow: $shadow-md;
  font-size: $font-size-lg;
  font-weight: $font-weight-normal;
  color: $neutral-700;
  white-space: nowrap;
  box-shadow: 0px 6px 34px 0px rgba(0, 0, 0, .05);
  opacity: 0;
  transform: translateX(-30px);
  transition: all 0.5s ease-out; /* Faster transition */
  
  .overlay-number {
    color: $primary-dark;
    font-weight: $font-weight-bold;
    font-size: $font-size-2xl;
  }
  
  &.animate-in {
    opacity: 1;
    transform: translateX(0);
  }
  
  &.top {
    transition-delay: 0.2s;
  }
  
  &.bottom {
    transition-delay: 0.4s;
  }
}

/* Mobile responsive */
@media (max-width: $breakpoint-lg) {
  .stats-content {
    padding: $spacing-2xl 0;
    grid-template-columns: 1fr;
    gap: $spacing-2xl;
    text-align: center;
  }

  .stats-title {
    font-size: $font-size-4xl;
  }
  
  .stats-badge {
    font-size: $font-size-xs;
    padding: 0;
  }

  .stats-image {
    order: 2;
  }

  .stats-text {
    order: 1;
  }

  .data-overlays {
    top: $spacing-md;
    left: $spacing-md;
  }
}

@media (max-width: $breakpoint-md) {
  .stats-title {
    font-size: $font-size-4xl;
  }
  
  .stats-description {
    font-size: $font-size-base;
  }
}

@media (max-width: $breakpoint-sm) {
  .stats-title {
    font-size: $font-size-4xl;
  }

  .stats-description {
    font-size: $font-size-base;
  }

  .overlay-box {
    padding: $spacing-sm $spacing-md;
    
    .overlay-number {
      font-size: $font-size-lg;
    }
  }
}
</style> 