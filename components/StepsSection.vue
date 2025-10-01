<template>
  <section class="steps-section">
    <div class="container">
      <div class="steps-content">
        <div class="steps-text">
          <div class="steps-badge">
            <span class="badge-line" />
            FEELING GOOD MADE EASY
          </div>
          
          <h2 class="steps-title">
            <span class="highlight">Simple</span> steps, all <span class="highlight">online</span>.
          </h2>
          
          <div class="steps-list">
            <div class="step-item">
              <div class="step-number">1</div>
              <div class="step-content">
                <h3 class="step-title">Quick Assessment</h3>
                <p class="step-description">Complete a quick and easy questionnaire from the comfort of your home.</p>
              </div>
            </div>
            
            <div class="step-item">
              <div class="step-number">2</div>
              <div class="step-content">
                <h3 class="step-title">Medical Consultation</h3>
                <p class="step-description">Confirm safe use and develop a personalized treatment plan.</p>
              </div>
            </div>
            
            <div class="step-item">
              <div class="step-number">3</div>
              <div class="step-content">
                <h3 class="step-title">Delivery & Support</h3>
                <p class="step-description">Discrete shipping to your door with ongoing support.</p>
              </div>
            </div>
          </div>

                    <!-- qualify now button -->
          <div class="medication-cta">
            <BaseButton variant="primary" size="large" @click="handleQualifyClick">Qualify Now</BaseButton>
          </div>
        </div>
        
        <!-- Right Image -->
        <div class="steps-image">
          <img 
            src="/images/man-office-mobile.jpg" 
            alt="Man using smartphone in office" 
            class="steps-img"
          />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { useQualifyClick } from '@/composables/useQualifyClick'

// Use centralized qualify click logic
const { handleDefaultQualifyClick } = useQualifyClick()

// Alias for template usage
const handleQualifyClick = handleDefaultQualifyClick
</script>

<style lang="scss" scoped>
@use "@/assets/scss/variables" as *;

.steps-section {
  background-color: $secondary-color;
}

.container {
  max-width: $container-max-width;
  margin: 0 auto;
  padding: 0 $spacing-lg;
  
  @media (max-width: $breakpoint-md) {
    padding: 0 $spacing-md;
  }
  
  @media (max-width: $breakpoint-sm) {
    padding: 0 $spacing-sm;
  }
}

.steps-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: $spacing-3xl;
  align-items: center;
  padding: $spacing-6xl 0;
}

/* Mobile responsive */
@media (max-width: $breakpoint-md) {
  .steps-content {
    padding: $spacing-3xl $spacing-lg !important;
  }
}

@media (max-width: $breakpoint-sm) {
  .steps-content {
    padding: $spacing-2xl $spacing-md !important;
  }
}

.steps-text {
  max-width: 600px;
}

.steps-badge {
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

.steps-title {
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

.steps-list {
  display: flex;
  flex-direction: column;
  gap: $spacing-xl;
}

.step-item {
  display: flex;
  align-items: flex-start;
  gap: $spacing-lg;
}

.step-number {
  width: 4rem;
  height: 4rem;
  background-color: $primary-dark;
  color: white;
  border-radius: $border-radius-full;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: $font-size-2xl;
  font-weight: $font-weight-bold;
  flex-shrink: 0;
}

.step-content {
  flex: 1;
}

.step-title {
  font-size: $font-size-2xl;
  font-weight: $font-weight-bold;
  color: $neutral-800;
  margin-bottom: 0;
  margin-top: 0;
  line-height: 1.3;
}

.step-description {
  font-size: $font-size-lg;
  color: $neutral-600;
  margin-top: $spacing-sm;
  line-height: $line-height-relaxed;
}

.steps-image {
  display: flex;
  justify-content: center;
  align-items: center;
}

.steps-img {
  width: 100%;
  aspect-ratio: 6/7;
  height: auto;
  object-fit: cover;
  border-radius: $border-radius-xl;
  box-shadow: $shadow-lg;
}

.medication-cta {
  display: flex;
  gap: $spacing-md;
  flex-wrap: wrap;
}

/* Mobile responsive */
@media (max-width: $breakpoint-lg) {
  .steps-content {
    grid-template-columns: 1fr;
    padding: $spacing-2xl 0;
    gap: $spacing-2xl;
  }
  
  .steps-text {
    max-width: none;
  }

  .steps-title {
    font-size: $font-size-4xl;
    text-align: center;
  }
  
  .steps-badge {
    font-size: $font-size-xs;
    padding: 0;
    text-align: center;
    justify-content: center;
    display: flex;
    margin: 0 auto;
  }
  
  .step-number {
    width: 3rem;
    height: 3rem;
    font-size: $font-size-lg;
  }
  
  .step-title {
    font-size: $font-size-lg;
  }
  
  .step-description {
    font-size: $font-size-base;
  }

  .step-item {
    justify-content: flex-start;
  }

  .medication-cta {
    justify-content: center;
  }
}

@media (max-width: $breakpoint-md) {
  .steps-content {
    padding: $spacing-3xl 0;
  }

  .steps-title {
    font-size: $font-size-4xl;
    text-align: center;
  }
  
  .step-number {
    width: 2.5rem;
    height: 2.5rem;
    font-size: $font-size-base;
  }
  
  .step-title {
    font-size: $font-size-base;
  }
  
  .step-description {
    font-size: $font-size-sm;
  }
}

@media (max-width: $breakpoint-sm) {
  .steps-content {
    padding: $spacing-2xl 0;
  }
  
  .steps-title {
    font-size: $font-size-4xl;
    text-align: center;
  }
  
  .step-number {
    width: 2.5rem;
    height: 2.5rem;
    font-size: $font-size-base;
  }
  
  .step-title {
    font-size: $font-size-base;
  }
  
  .step-description {
    font-size: $font-size-sm;
  }

  .medication-cta {
    flex-direction: column;
    
    .btn {
      width: 100%;
    }
  }
}
</style> 