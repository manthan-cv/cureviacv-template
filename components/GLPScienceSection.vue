<template>
  <section class="glp-science-section" ref="glpScienceSection">
    <div class="container">
      <div class="science-content">
        <!-- Left Column - Text Content -->
        <div class="text-content">
          <div class="content-header">
            <div class="header-badge">
              <span class="badge-line" />
              EXPLORE THE SCIENCE
            </div>
            
            <h2 class="science-title">
            	<span class="highlight">How</span> does GLP-1 <span class="highlight">work?</span>
            </h2>
            
            <p class="science-description">
              These medications mimic the GLP-1 hormone to regulate blood sugar and slow digestion, promoting fullness. It also targets the brain's appetite center to reduce hunger signals, supporting effective weight loss.
            </p>
          </div>
        </div>

        <!-- Right Column - Image with Feature Boxes -->
        <div class="image-content">
          <div class="image-container">
            <img 
              src="/images/women-park.jpg" 
              alt="Woman outdoors with GLP-1 benefits"
              class="science-image"
            />
            
            <!-- Feature Boxes -->
            <div class="feature-boxes">
              <div class="feature-box" :class="{ 'animate-in': isInView }">
                <div class="feature-icon">
                  <CheckIcon class="icon" />
                </div>
                <span class="feature-text">Mimics natural hormones</span>
              </div>
              
              <div class="feature-box" :class="{ 'animate-in': isInView }">
                <div class="feature-icon">
                  <CheckIcon class="icon" />
                </div>
                <span class="feature-text">Balances digestion</span>
              </div>
              
              <div class="feature-box" :class="{ 'animate-in': isInView }">
                <div class="feature-icon">
                  <CheckIcon class="icon" />
                </div>
                <span class="feature-text">Reduces appetite</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import BaseButton from './BaseButton.vue'
import { Icon } from '#components'
import CheckIcon from './CheckIcon.vue'
import { useAnimationOnce } from '@/composables/useAnimationOnce'

const { isInView, elementRef: glpScienceSection } = useAnimationOnce()
</script>

<style lang="scss" scoped>
@use "@/assets/scss/variables" as *;

.glp-science-section {
  background-color: $secondary-color;
  padding: $spacing-6xl 0;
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

.science-content {
  display: grid;
  grid-template-columns: 1fr 1.3fr;
  gap: $spacing-3xl;
  align-items: center;
}

.text-content {
  max-width: 500px;
}

.content-header {
  margin-bottom: $spacing-xl;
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
  margin-bottom: $spacing-lg;
  
  .badge-line {
    width: 2.5rem;
    height: 2px;
    background-color: $neutral-400;
    border-radius: $border-radius-full;
  }
}

.science-title {
  font-family: $font-family-lateef;
  font-size: $font-size-7xl;
  font-weight: $font-weight-light;
  color: $neutral-800;
  margin-bottom: $spacing-md;
  margin-top: $spacing-sm;
  line-height: .9;
  
  .highlight {
    color: $primary-dark;
  }
}

.science-description {
  font-size: $font-size-lg;
  color: $neutral-600;
  line-height: $line-height-relaxed;
  margin-bottom: 0;
}

.content-cta {
  margin-top: 0;

	.cta-button {
		width: 100%;
	}
}

.image-content {
  position: relative;
  display: flex;
  justify-content: flex-end;
  align-items: center;
}

.image-container {
  position: relative;
  width: 90%;
  display: flex;
  justify-content: end;
  align-items: end;
  aspect-ratio: 5/4;
  height: auto;
  border-radius: $border-radius-xl;
  box-shadow: $shadow-lg;
}

.science-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  border-radius: $border-radius-xl;
  display: block;
}

.feature-boxes {
  position: absolute;
  top: 10%;
  left: 0;
  transform: translateX(-10%);
  display: flex;
  flex-direction: column;
  gap: $spacing-md;
}

.feature-box {
  background: white;
  display: flex;
  align-items: center;
  gap: $spacing-sm;
  width: fit-content;
  padding: $spacing-lg $spacing-2xl;
  border-radius: $border-radius-2xl;
  border: 1px solid $neutral-300;
  box-shadow: 0px 6px 34px 0px rgba(0, 0, 0, .05);
  font-size: $font-size-lg;
  font-weight: $font-weight-normal;
  color: $neutral-700;
  white-space: nowrap;
  opacity: 0;
  transform: translateX(-30px);
  transition: all 0.5s ease-out; /* Faster transition */
  
  .feature-icon {
    color: $primary-color;
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    
    .icon {
      width: 30px;
      height: 30px;
    }
  }
  
  .feature-text {
    font-size: $font-size-lg;
    font-weight: $font-weight-normal;
    color: $neutral-700;
    line-height: 1.2;
  }
  
  &.animate-in {
    opacity: 1;
    transform: translateX(0);
  }
  
  &:nth-child(1) {
    transition-delay: 0.2s;
  }
  
  &:nth-child(2) {
    transition-delay: 0.4s;
  }
  
  &:nth-child(3) {
    transition-delay: 0.6s;
  }
}

/* Mobile responsive */
@media (max-width: $breakpoint-lg) {

  .glp-science-section {
    padding: $spacing-2xl 0;
  }

  .science-content {
    grid-template-columns: 1fr;
    gap: $spacing-2xl;
  }
  
  .text-content {
    max-width: none;
    text-align: center;
  }
  
  .content-header {
    text-align: center;
  }
  
  .science-title {
    font-size: $font-size-4xl;
    text-align: center;
  }
  
  .header-badge {
    font-size: $font-size-xs;
    padding: 0;
    text-align: center;
    margin-bottom: $spacing-md;
  }
  
  .image-container {
    margin: 0 0 0 auto;
    width: 95%;
  }
  
  .feature-boxes {
    top: $spacing-md;
    left: 0;
    transform: translateX(-10%);
  }
}

@media (max-width: $breakpoint-md) {

  .glp-science-section {
    padding: $spacing-2xl 0;
  }

  .header-badge {
    margin-bottom: $spacing-md;
  }

  .science-title {
    font-size: $font-size-4xl;
    text-align: center;
  }
  
  .science-description {
    font-size: $font-size-base;
  }
}

@media (max-width: $breakpoint-sm) {

  .glp-science-section {
    padding: $spacing-2xl 0;
  }

  .science-title {
    font-size: $font-size-4xl;
    text-align: center;
  }

  .header-badge {
    margin-bottom: $spacing-md;
  }
  
  .feature-box {
    padding: $spacing-sm $spacing-md;
    
    .feature-text {
      font-size: $font-size-xs;
    }
  }
}
</style>