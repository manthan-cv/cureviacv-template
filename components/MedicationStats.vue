<template>
  <section class="medication-stats">
    <div class="container">
      <!-- Header Section -->
      <div class="stats-header">
        <div class="header-badge">
          <span class="badge-line" />
          THE STUDIES ARE IN
        </div>
        
        <h2 class="stats-title">
          Lose <span class="highlight">Weight</span>. Improve <span class="highlight">Health</span>. Gain <span class="highlight">Confidence</span>.
        </h2>
        
        <p class="stats-subtitle">
          The conversation is no longer about will power. GLP-1 is the data-backed proven solution.
        </p>
      </div>

      <!-- Compounded Semaglutide Section -->
      <div class="medication-section semaglutide-section">
        <div class="medication-content">
          <!-- Left Column - Statistics -->
          <div class="stats-visual">
            <img 
              src="/images/cs-bubble-table.png" 
              alt="Compounded Semaglutide statistics"
              class="stats-image"
            />
          </div>
          
          <!-- Right Column - Content -->
          <div class="medication-text">
            <h3 class="medication-title">Compounded <span class="highlight">Semaglutide</span></h3>
            
            <p class="medication-description">
              Semaglutide is highly effective for weight loss, mimicking the GLP-1 hormone to curb appetite and regulate blood sugar. Studies show consistent weight loss, with 33% of patients losing 20% or more body weight.
            </p>
            
            <div class="medication-cta">
              <BaseButton variant="primary" size="large" @click="scrollToProducts">Get Started</BaseButton>
            </div>
          </div>
        </div>
      </div>

      <!-- Compounded Tirzepatide Section -->
      <div class="medication-section tirzepatide-section">
        <div class="medication-content">
          <!-- Left Column - Content -->
          <div class="medication-text">
            <h3 class="medication-title">Compounded <span class="highlight">Tirzepatide</span></h3>
            
            <p class="medication-description">
              Tirzepatide targets both GLP-1 and GIP receptors, supporting appetite control and insulin sensitivity. This dual action is even more effective for weight loss with 50% of patients losing 20% or more body weight.
            </p>
            
            <div class="medication-cta">
              <BaseButton variant="primary" size="large" @click="scrollToProducts">Get Started</BaseButton>
            </div>
          </div>
          
          <!-- Right Column - Statistics -->
          <div class="stats-visual">
            <img 
              src="/images/tz-bubble-table.png" 
              alt="Compounded Tirzepatide statistics"
              class="stats-image"
            />
          </div>
        </div>
      </div>

      <!-- Footer -->
      <div class="stats-footer">
        <p class="footer-text">Clinical trial data.</p>
      </div>
    </div>
  </section>
</template>

<script setup>
import BaseButton from './BaseButton.vue'
import { useQualifyClick } from '@/composables/useQualifyClick'

// Use centralized logic for Get Started button
const { handleDefaultQualifyClick } = useQualifyClick()
const scrollToProducts = handleDefaultQualifyClick
</script>

<style lang="scss" scoped>
@use "@/assets/scss/variables" as *;

.medication-stats {
  background-color: white;
  padding: $spacing-6xl 0;
}

.container {
  max-width: $container-max-width;
  margin: 0 auto;
  padding: 0 $container-padding;
}

.stats-header {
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

.stats-title {
  font-family: $font-family-lateef;
  font-size: $font-size-7xl;
  font-weight: $font-weight-light;
  color: $neutral-800;
  margin-bottom: $spacing-sm;
  margin-top: $spacing-sm;
  line-height: .9;
  
  .highlight {
    color: $primary-dark;
  }
}

.stats-subtitle {
  font-size: $font-size-xl;
  color: $neutral-600;
  line-height: $line-height-relaxed;
  margin-top: 0;
  font-weight: $font-weight-normal;
  max-width: 800px;
  margin: 0 auto;
}

.medication-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: $spacing-2xl;
  align-items: center;
  min-height: 400px;
}

.medication-text {
  max-width: 500px;
  padding: $spacing-lg;
}

.medication-title {
  font-size: $font-size-2xl;
  font-weight: $font-weight-semibold;
  color: $neutral-800;
  margin-bottom: $spacing-md;
  line-height: 1.1;

  .highlight {
    color: $primary-dark;
  }
}

.medication-description {
  font-size: $font-size-lg;
  color: $neutral-600;
  line-height: $line-height-relaxed;
  margin-top: 0;
  margin-bottom: $spacing-2xl;
}

.medication-cta {
  display: flex;
  gap: $spacing-md;
  flex-wrap: wrap;
}

.stats-visual {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100%;
  padding: $spacing-lg;
}

.stats-image {
  max-width: 100%;
  height: auto;
  border-radius: $border-radius-lg;
  object-fit: contain;
}

.stats-footer {
  text-align: left;
  margin-top: $spacing-2xl;
}

.footer-text {
  font-size: $font-size-sm;
  color: $neutral-500;
}

/* Reverse layout for Tirzepatide section */
.tirzepatide-section .medication-content {
  .medication-text {
    order: 1;
  }
  
  .stats-visual {
    order: 2;
  }
}

/* Mobile responsive */
@media (max-width: $breakpoint-lg) {
  .medication-stats {
    padding: $spacing-4xl 0;
  }
  
  .stats-header {
    text-align: center;
  }
  
  .stats-title {
    font-size: $font-size-4xl;
    text-align: center;
  }
  
  .header-badge {
    font-size: $font-size-xs;
    padding: 0;
    text-align: center;
  }
  
  .medication-section {
    margin-bottom: $spacing-4xl;
  }
  
  .medication-content {
    display: flex;
    flex-direction: column;
    gap: $spacing-3xl;
    text-align: center;
    min-height: auto;
  }
  
  .medication-text {
    max-width: none;
    padding: $spacing-md;
    order: 2 !important;
  }
  
  .medication-cta {
    justify-content: center;
  }
  
  .stats-visual {
    padding: $spacing-md;
    height: auto;
    order: 1 !important;
  }
  
  /* Override all ordering on mobile */
  .tirzepatide-section .medication-content {
    .medication-text {
      order: 2 !important;
    }
    
    .stats-visual {
      order: 1 !important;
    }
  }
  
  .tirzepatide-section {
    margin-bottom: 0;
  }
}

@media (max-width: $breakpoint-md) {
  .medication-stats {
    padding: $spacing-3xl 0;
  }
  
  .stats-title {
    font-size: $font-size-4xl;
    text-align: center;
  }
  
  .stats-subtitle {
    font-size: $font-size-lg;
  }
  
  .medication-title {
    font-size: $font-size-xl;
  }
  
  .medication-description {
    font-size: $font-size-base;
  }
  
  .medication-content {
    gap: $spacing-2xl;
  }
}

@media (max-width: $breakpoint-sm) {
  .medication-stats {
    padding: $spacing-2xl 0;
  }

  .stats-title {
    font-size: $font-size-4xl;
    text-align: center;
  }
  
  .medication-title {
    font-size: $font-size-lg;
  }
  
  .medication-content {
    gap: $spacing-xl;
  }
  
  .medication-cta {
    flex-direction: column;
    
    .btn {
      width: 100%;
    }
  }
}
</style> 