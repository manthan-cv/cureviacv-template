<template>
  <section class="glp-savings-section">
    <div class="container">
      <div class="savings-content">
        <!-- Left Column - Text Content -->
        <div class="text-content">
          <div class="content-header">
            <div class="header-badge">
              <span class="badge-line" />
              SHARE GLP-1, SAVE BIG
            </div>
            
            <h2 class="savings-title">
              Unlock <span class="highlight">Savings</span> and <span class="highlight">Opportunities</span> with GLP-1
            </h2>
          </div>
          
          <div class="benefits-list">
            <div class="benefit-item">
              <div class="benefit-icon">
                <CheckIcon class="icon" />
              </div>
              <div class="benefit-content">
                <h3 class="benefit-title">Buy Quarterly - save over the monthly fees</h3>
                <p class="benefit-subtitle">
                  Refer to earn discounts or even <span class="highlight">FREE</span> products/services.
                </p>
              </div>
            </div>
            
            <div class="benefit-item">
              <div class="benefit-icon">
                <CheckIcon class="icon" />
              </div>
              <div class="benefit-content">
                <h3 class="benefit-title">Bulk Sales for Clinics</h3>
                <p class="benefit-subtitle">
                  Special pricing for medical providers managing patient care.
                </p>
              </div>
            </div>
          </div>
        </div>

        <!-- Right Column - Image -->
        <div class="image-content">
          <div class="image-container">
            <img 
              src="/images/smiling-man-glasses-jean-shirt.jpg" 
              alt="Smiling man with glasses in jean shirt"
              class="savings-image"
            />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { Icon } from '#components'
import CheckIcon from './CheckIcon.vue'
</script>

<style lang="scss" scoped>
@use "@/assets/scss/variables" as *;

.glp-savings-section {
  background-color: white;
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

.savings-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: $spacing-4xl;
  align-items: center;
}

.text-content {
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

.savings-title {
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

.benefits-list {
  display: flex;
  flex-direction: column;
  gap: $spacing-2xl;
}

.benefit-item {
  display: flex;
  align-items: flex-start;
  gap: $spacing-lg;
}

.benefit-icon {
  color: $primary-color;
  flex-shrink: 0;
  
  .icon {
    width: 32px;
    height: 32px;
  }
}

.benefit-content {
  flex: 1;
}

.benefit-title {
  font-size: $font-size-xl;
  font-weight: $font-weight-semibold;
  color: $neutral-800;
  margin-top: 0;
  margin-bottom: $spacing-xs;
  line-height: 1.3;
}

.benefit-subtitle {
  font-size: $font-size-lg;
  color: $neutral-600;
  line-height: $line-height-relaxed;
  margin: 0;
  
  .highlight {
    color: $primary-dark;
    font-weight: $font-weight-semibold;
  }
}

.image-content {
  display: flex;
  justify-content: center;
  align-items: center;
}

.image-container {
  width: 100%;
  max-width: 500px;
  aspect-ratio: 9/10;
  border-radius: $border-radius-xl;
  overflow: hidden;
  box-shadow: $shadow-lg;
}

.savings-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
}

/* Mobile responsive */
@media (max-width: $breakpoint-lg) {
  .glp-savings-section {
    padding: $spacing-2xl 0;
  }

  .savings-content {
    grid-template-columns: 1fr;
    gap: $spacing-xl;
    text-align: center;
  }
  
  .text-content {
    max-width: none;
    text-align: center;
  }
  
  .content-header {
    text-align: center;
  }
  
  .savings-title {
    font-size: $font-size-4xl;
    text-align: center;
  }
  
  .header-badge {
    font-size: $font-size-xs;
    padding: 0;
    text-align: center;
  }
  
  .image-container {
    max-width: none;
    width: 100%;
  }
  
  .benefit-item {
    text-align: left;
  }
}

@media (max-width: $breakpoint-md) {
  .glp-savings-section {
    padding: $spacing-2xl 0;
  }

  .savings-content {
    gap: $spacing-xl;
  }

  .savings-title {
    font-size: $font-size-4xl;
    text-align: center;
  }
  
  .benefit-title {
    font-size: $font-size-base;
  }
}

@media (max-width: $breakpoint-sm) {
  .glp-savings-section {
    padding: $spacing-2xl 0;
  }

  .savings-content {
    gap: $spacing-xl;
  }

  .savings-title {
    font-size: $font-size-4xl;
    text-align: center;
  }
  
  .benefit-item {
    gap: $spacing-md;
  }
}
</style> 