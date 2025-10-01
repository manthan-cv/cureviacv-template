<template>
  <section class="glp1-stats" ref="glp1StatsSection">
    <div class="container">
      <div class="stats-content">
        <!-- Left Image with Overlay -->
        <div class="stats-image">
          <img 
            src="/images/women-happy-darkhair.jpg" 
            alt="Happy woman with dark hair" 
            class="stats-img"
          />
          <div class="data-overlays">
            <div class="overlay-box" :class="{ 'animate-in': isInView }">
              <div class="overlay-number-container">
                <span class="overlay-number">40M</span>
                <span class="overlay-plus">+</span>
              </div>
              <span class="overlay-text">Americans have used GLP-1</span>
            </div>
          </div>
        </div>
        
        <!-- Right Content -->
        <div class="stats-text">
          <div class="stats-badge">
            <span class="badge-line" />
            A SOLUTION THAT WORKS
          </div>
          
          <h2 class="stats-title">
            <span class="highlight">1 in 8</span> U.S. adults have already trusted GLP-1 for effective <span class="highlight">weight loss</span>.
          </h2>
          
          <p class="stats-description">
            GLP-1 medications are now widely embraced, providing trusted, effective weight management solutions. With over 40 million U.S. adults turning to GLP-1's, these medications are delivering real, lasting results.
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { useAnimationOnce } from '@/composables/useAnimationOnce'

const { isInView, elementRef: glp1StatsSection } = useAnimationOnce()
</script>

<style lang="scss" scoped>
@use "@/assets/scss/variables" as *;

.glp1-stats {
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
  padding: $spacing-3xl 0;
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
  justify-content: flex-start;
  align-items: center;
}

.stats-img {
  width: 80%;
  aspect-ratio: 6/7;
  height: auto;
  object-fit: cover;
  border-radius: $border-radius-xl;
  box-shadow: $shadow-lg;
}

.data-overlays {
  position: absolute;
  bottom: 10%;
  right: 0%;
  display: flex;
  flex-direction: column;
  gap: $spacing-md;
}

.overlay-box {
  aspect-ratio: 1/1;
  background: white;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: $spacing-sm;
  padding: $spacing-lg $spacing-2xl;
  border-radius: $border-radius-2xl;
  border: 1px solid $neutral-300;
  box-shadow: 0px 6px 34px 0px rgba(0, 0, 0, .05);
  font-size: $font-size-lg;
  font-weight: $font-weight-normal;
  color: $neutral-700;
  white-space: nowrap;
  max-width: 15rem;
  opacity: 0;
  transform: translateX(30px);
  transition: all 0.5s ease-out; /* Faster transition */
  
  .overlay-plus {
    color: $primary-dark;
    font-weight: $font-weight-bold;
    font-size: $font-size-7xl;
  }

  .overlay-number {
    color: $neutral-800;
    font-weight: $font-weight-bold;
    font-size: $font-size-7xl;
  }
  
  .overlay-text {
    font-size: $font-size-lg;
    color: $neutral-800;
    text-align: center;
    white-space: normal;
    line-height: 1.3;
  }
  
  &.animate-in {
    opacity: 1;
    transform: translateX(0);
  }
}

/* Mobile responsive */
@media (max-width: $breakpoint-lg) {
  .glp1-stats {
    padding: $spacing-xl 0;
  }

  .stats-content {
    padding: $spacing-xl 0;
    grid-template-columns: 1fr;
    gap: $spacing-2xl;
    text-align: center;
  }

  .stats-text {
    order: 1;
  }

  .stats-image {
    order: 2;
  }

  .stats-title {
    font-size: $font-size-4xl;
  }
  
  .stats-badge {
    font-size: $font-size-xs;
    padding: 0;
  }

  .data-overlays {
    bottom: $spacing-md;
    right: $spacing-md;
  }
}

@media (max-width: $breakpoint-md) {
  .glp1-stats {
    padding: $spacing-lg 0;
  }

  .stats-title {
    font-size: $font-size-4xl;
  }
  
  .stats-description {
    font-size: $font-size-base;
  }

  .overlay-box {
    aspect-ratio: unset;
    padding: $spacing-md $spacing-lg;

    .overlay-number {
      font-size: $font-size-3xl;
    }

    .overlay-plus {
      font-size: $font-size-3xl;
    }

    .overlay-text {
      font-size: $font-size-base;
    }
  }
}

@media (max-width: $breakpoint-sm) {
  .glp1-stats {
    padding: $spacing-md 0;
  }

  .stats-title {
    font-size: $font-size-4xl;
  }

  .stats-description {
    font-size: $font-size-base;
  }

  .overlay-box {
    aspect-ratio: unset;
    padding: $spacing-md $spacing-lg;
    
    .overlay-number {
      font-size: $font-size-3xl;
    }

    .overlay-plus {
      font-size: $font-size-3xl;
    }

    .overlay-text {
      font-size: $font-size-base;
    }
  }
}
</style> 