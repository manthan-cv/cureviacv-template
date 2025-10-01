<template>
  <section class="benefits-section">
    <div class="container">
      <div class="benefits-content">
        <!-- Left Column - Background Image with Overlay -->
        <div class="left-column">
          <div class="background-image">
            <img src="/images/benefits-bg.png" alt="Benefits background" class="bg-image" />
          </div>
          
          <div class="overlay-image">
            <img src="/images/a.png" alt="Overlay image" class="tilted-image" />
          </div>
        </div>
        
        <!-- Right Column - Text Content -->
        <div class="right-column">
          <div class="content-header">
            <div class="header-badge">
              <span class="badge-line" />
              BEYOND WEIGHT LOSS
            </div>
            
            <h2 class="benefits-title">
              Unlocking GLP-1<span class="highlight"><br>Additional Health Benefits.</span>
            </h2>
            
            <p class="benefits-description">
              GLP-1 medications offer more than just weight loss - they promote overall wellness by positively impacting various systems in the body. These medications can contribute to a healthier, longer life. Click below to see potential benefits.
            </p>
          </div>
          
          <div class="benefits-grid">
            <div class="benefit-item">
              <div class="benefit-icon">
                <CheckIcon class="icon" />
              </div>
              <span class="benefit-text">Neurologic</span>
            </div>
            
            <div class="benefit-item">
              <div class="benefit-icon">
                <CheckIcon class="icon" />
              </div>
              <span class="benefit-text">Anti-Aging</span>
            </div>
            
            <div class="benefit-item">
              <div class="benefit-icon">
                <CheckIcon class="icon" />
              </div>
              <span class="benefit-text">Organ</span>
            </div>
            
            <div class="benefit-item">
              <div class="benefit-icon">
                <CheckIcon class="icon" />
              </div>
              <span class="benefit-text">Cardiovascular</span>
            </div>
            
            <div class="benefit-item">
              <div class="benefit-icon">
                <CheckIcon class="icon" />
              </div>
              <span class="benefit-text">Pulmonary</span>
            </div>
            
            <div class="benefit-item">
              <div class="benefit-icon">
                <CheckIcon class="icon" />
              </div>
                <span class="benefit-text">Inflammation</span>
            </div>
            
            <div class="benefit-item">
              <div class="benefit-icon">
                <CheckIcon class="icon" />
              </div>
              <span class="benefit-text">Cancer</span>
            </div>
            
            <div class="benefit-item">
              <div class="benefit-icon">
                <CheckIcon class="icon" />
              </div>
              <span class="benefit-text">Metabolic</span>
            </div>
            
            <div class="benefit-item">
              <div class="benefit-icon">
                <CheckIcon class="icon" />
              </div>
              <span class="benefit-text">Women's Health</span>
            </div>
          </div>
          
          <div class="benefits-cta">
            <BaseButton variant="primary" size="large" @click="scrollToProducts">Get Started</BaseButton>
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
import { useQualifyClick } from '@/composables/useQualifyClick'

// Use centralized logic for Get Started button
const { handleDefaultQualifyClick } = useQualifyClick()
const scrollToProducts = handleDefaultQualifyClick
</script>

<style lang="scss" scoped>
@use "@/assets/scss/variables" as *;

.benefits-section {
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

.benefits-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: $spacing-2xl;
  align-items: center;
}

.left-column {
  position: relative;
  aspect-ratio: 6/5;
  border-radius: $border-radius-xl;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.background-image {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 1;
  
  .bg-image {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center;
    filter: blur(3px);
  }
}

.overlay-image {
  position: absolute;
  top: 0;
  left: 1rem;
  z-index: 2;
  transform: rotate(-30deg) translateX(15px);
  width: 85%;
  
  .tilted-image {
    width: 100%;
    height: auto;
    filter: drop-shadow(0 10px 20px rgba(0, 0, 0, 0.3));
    border-radius: $border-radius-lg;
  }
}

.right-column {
  max-width: 600px;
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
  margin-bottom: $spacing-md;
  
  .badge-line {
    width: 2.5rem;
    height: 2px;
    background-color: $neutral-400;
    border-radius: $border-radius-full;
  }
}

.benefits-title {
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

.benefits-description {
  font-size: $font-size-lg;
  color: $neutral-600;
  line-height: $line-height-relaxed;
  margin-bottom: $spacing-xl;
  margin-top: 0;
}

.benefits-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: $spacing-lg;
  margin-bottom: $spacing-xl;
}

.benefit-item {
  display: flex;
  align-items: start;
  gap: $spacing-sm;
  
  .benefit-icon {
      color: $primary-color;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    
    .icon {
      width: 30px;
      height: 30px;
    }
  }
  
  .benefit-text {
    font-size: $font-size-lg;
    font-weight: $font-weight-medium;
    color: $neutral-800;
  }
}

.benefits-cta {
  display: flex;
  flex-direction: column;
  gap: $spacing-md;
}

/* Mobile responsive */
@media (max-width: $breakpoint-lg) {
  .benefits-section {
    padding: $spacing-2xl 0;
  }

  .benefits-content {
    grid-template-columns: 1fr;
    gap: $spacing-xl;
  }
  
  .left-column {
    aspect-ratio: 6/5;
    height: auto;
    order: 2;
  }
  
  .right-column {
    max-width: none;
    order: 1;
  }
  
  .content-header {
    order: 1;
    margin-bottom: $spacing-xl;
    text-align: center;
  }
  
  .benefits-title {
    font-size: $font-size-4xl;
    text-align: center;
  }
  
  .header-badge {
    font-size: $font-size-xs;
    padding: 0;
    text-align: center;
  }
  
  .benefits-grid {
    grid-template-columns: repeat(3, 1fr);
    order: 4;
  }
  
  .benefits-cta {
    order: 5;
  }
  
  .benefit-item {
    justify-content: start;
    align-items: center;
  }
  
  .overlay-image {
    transform: rotate(-30deg) translateX(15px);
    width: 85%;
    left: 7.5%;
    top: 0;
    
    .tilted-image {
      width: 100%;
      height: auto;
    }
  }
  
  .background-image {
    max-width: 100%;
    left: 0;
  }
}

@media (max-width: $breakpoint-md) {
  .benefits-section {
    padding: $spacing-2xl 0;
  }

  .benefits-content {
    gap: $spacing-xl;
  }

  .benefits-title {
    font-size: $font-size-4xl;
    text-align: center;
  }
  
  .benefits-description {
    font-size: $font-size-base;
  }
  
  .benefits-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .left-column {
    aspect-ratio: 6/5;
    height: auto;
  }
  
  .overlay-image {
    transform: rotate(-30deg) translateX(15px);
    width: 85%;
    left: 7.5%;
    top: 0;
    
    .tilted-image {
      width: 100%;
      height: auto;
    }
  }
  
  .background-image {
    max-width: 100%;
    left: 0;
  }
}

@media (max-width: $breakpoint-sm) {
  .benefits-section {
    padding: $spacing-2xl 0;
  }

  .benefits-content {
    gap: $spacing-xl;
  }

  .benefits-title {
    font-size: $font-size-4xl;
    text-align: center;
  }
  
  .benefits-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .left-column {
    aspect-ratio: 6/5;
    height: auto;
  }
  
  .overlay-image {
    transform: rotate(-30deg) translateX(15px);
    width: 85%;
    left: 7.5%;
    top: 0;
    
    .tilted-image {
      width: 100%;
      height: auto;
    }
  }
  
  .background-image {
    max-width: 100%;
    left: 0;
  }
}
</style> 