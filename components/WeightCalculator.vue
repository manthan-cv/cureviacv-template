<template>
  <section class="weight-calculator">
    <div class="container">
      <!-- Header Section -->
      <div class="calculator-header">
        <div class="header-badge">
          <span class="badge-line" />
          REAL RESULTS
        </div>
        
        <h2 class="calculator-title">
          Lose up to <span class="highlight">20%</span> of your <span class="highlight">bodyweight</span>.
        </h2>
        
        <p class="calculator-subtitle">
          Clinical trials showed significant weight loss: Average of 15-20% body weight with many losing more.
        </p>
      </div>

      <!-- Calculator Section -->
      <div class="calculator-container">
        <div class="calculator-content-container">
          <div class="calculator-content">
            <div class="weight-input">
              <label class="input-label">Select your current weight:</label>
            </div>
            
            <div class="weight-display">
              <div class="current-weight">
                <span class="weight-number">{{ currentWeight }}</span>
                <span class="weight-unit">lbs</span>
              </div>
            </div>
          </div>
        
          <div class="slider-section">
            <div class="slider-container">
              <input 
                v-model="currentWeight" 
                type="range" 
                :min="140" 
                :max="400" 
                class="weight-slider"
                @input="updateWeightLoss"
              />
              <div class="slider-track">
                <div class="slider-fill" :style="{ width: immediateSliderFill + '%' }"></div>
              </div>
            </div>
          </div>
          
          <div class="weight-loss-section">
            <div class="weight-loss-label">
              <label class="input-label">Weight you could lose:</label>
            </div>
            
            <div class="weight-loss-display">
              <div class="weight-loss-number">
                <span class="loss-number">{{ animatedWeightLoss }}</span>
                <span class="weight-unit">lbs</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- CTA Button -->
      <div class="calculator-cta">
        <BaseButton variant="primary" size="large" @click="scrollToProducts">See If You Qualify</BaseButton>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import BaseButton from './BaseButton.vue'
import { useQualifyClick } from '@/composables/useQualifyClick'

const currentWeight = ref(200)
const animatedWeightLoss = ref(40)

// Use centralized logic for See If You Qualify button
const { handleSeeIfQualifyClick } = useQualifyClick()
const scrollToProducts = handleSeeIfQualifyClick

const weightLoss = computed(() => {
  return Math.round(currentWeight.value * 0.2)
})

// Immediate slider fill percentage (not debounced)
const immediateSliderFill = computed(() => {
  return ((currentWeight.value - 140) / (400 - 140)) * 100
})

// Debounce timer for animations
let animationTimeout = null

const updateWeightLoss = () => {
  const targetWeightLoss = weightLoss.value
  
  // Clear any existing timeout
  if (animationTimeout) {
    clearTimeout(animationTimeout)
  }
  
  // Debounce the animation to prevent excessive updates
  animationTimeout = setTimeout(() => {
    // Animate weight loss only
    const animateNumber = (start, end, duration, updateCallback) => {
      const startTime = performance.now()
      const difference = end - start
      
      const animate = (currentTime) => {
        const elapsed = currentTime - startTime
        const progress = Math.min(elapsed / duration, 1)
        
        // Easing function for smooth animation
        const easeOutQuart = 1 - Math.pow(1 - progress, 4)
        const currentValue = Math.round(start + (difference * easeOutQuart))
        
        updateCallback(currentValue)
        
        if (progress < 1) {
          requestAnimationFrame(animate)
        }
      }
      
      requestAnimationFrame(animate)
    }
    
    // Animate only the weight loss number
    animateNumber(animatedWeightLoss.value, targetWeightLoss, 500, (value) => {
      animatedWeightLoss.value = value
    })
  }, 100) // 100ms debounce delay
}

// Initialize animation only after component is mounted on client
onMounted(() => {
  updateWeightLoss()
})

// Cleanup timeout on unmount
onUnmounted(() => {
  if (animationTimeout) {
    clearTimeout(animationTimeout)
  }
})
</script>

<style lang="scss" scoped>
@use "@/assets/scss/variables" as *;

.weight-calculator {
  background-color: $neutral-100;
  padding-top: $spacing-2xl;
  padding-bottom: $spacing-2xl;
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

.calculator-header {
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

.calculator-title {
  font-family: $font-family-lateef;
  font-weight: $font-weight-light;
  font-size: $font-size-7xl;
  color: $neutral-800;
  margin-bottom: $spacing-md;
  margin-top: $spacing-sm;
  line-height: .9;
  
  .highlight {
    color: $primary-dark;
  }
}

.calculator-subtitle {
  font-size: $font-size-lg;
  color: $neutral-600;
  line-height: $line-height-relaxed;
  max-width: 600px;
  margin: 0 auto;
}

.calculator-content-container {
  max-width: 600px;
  margin: 0 auto;
} 

.calculator-container {
  background-color: $secondary-color;
  border-radius: 20px;
  padding: $spacing-2xl;
  margin-bottom: $spacing-xl;
  margin-left: auto;
  margin-right: auto;
}

.calculator-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: $spacing-2xl;
  gap: $spacing-lg;
}

.weight-input {
  flex: 1;
  max-width: 400px;
}

.input-label {
  display: block;
  font-size: $font-size-lg;
  font-weight: $font-weight-medium;
  color: $neutral-800;
  margin-bottom: $spacing-sm;
}

.slider-section {
  margin: $spacing-lg 0;
}

.slider-container {
  position: relative;
  width: 100%;
  height: 30px;
  display: flex;
  align-items: center;
}

.weight-slider {
  width: 100%;
  height: 6px;
  background: transparent;
  outline: none;
  -webkit-appearance: none;
  appearance: none;
  position: absolute;
  top: 60%;
  left: 0;
  transform: translateY(-50%);
  z-index: 2;
  
  &::-webkit-slider-thumb {
    -webkit-appearance: none;
    appearance: none;
    width: 35px;
    height: 35px;
    background: white;
    border-radius: 50%;
    cursor: pointer;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
    border: 5px solid $primary-dark;
    margin-top: -10px;
  }
  
  &::-moz-range-thumb {
    width: 35px;
    height: 35px;
    background: white;
    border-radius: 50%;
    cursor: pointer;
    border: 5px solid $primary-dark;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
  }
}

.slider-track {
  position: absolute;
  top: 50%;
  left: 0;
  right: 0;
  height: 6px;
  background-color: #D1D5DB;
  border-radius: $border-radius-full;
  transform: translateY(-50%);
  z-index: 1;
}

.slider-fill {
  height: 100%;
  background-color: $primary-dark;
  border-radius: $border-radius-full;
}

.weight-display {
  text-align: right;
}

.current-weight {
  display: flex;
  align-items: baseline;
  gap: $spacing-xs;
}

.weight-number {
  font-size: $font-size-5xl;
  font-weight: $font-weight-normal;
  color: $neutral-800;
  line-height: 1;
}

.weight-unit {
  font-size: $font-size-2xl;
  font-weight: $font-weight-medium;
  color: $neutral-800;
}

.weight-loss-section {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: $spacing-lg;
}

.weight-loss-label {
  flex: 1;
  max-width: 400px;
}

.weight-loss-display {
  text-align: right;
}

.weight-loss-number {
  display: flex;
  align-items: baseline;
  gap: $spacing-xs;
}

.loss-number {
  font-size: $font-size-9xl;
  font-weight: $font-weight-extrabold;
  color: $neutral-800;
  line-height: 1;
}

.calculator-cta {
  text-align: center;
}

/* Mobile responsive */
@media (max-width: $breakpoint-lg) {
  .calculator-content,
  .weight-loss-section {
    flex-direction: column;
    gap: $spacing-lg;
    text-align: center;
  }

  .calculator-title {
    font-size: $font-size-4xl;
    text-align: center;
  }
  
  .header-badge {
    font-size: $font-size-xs;
    padding: 0;
    text-align: center;
  }

  .weight-display,
  .weight-loss-display {
    text-align: center;
  }

  .loss-number {
    font-size: $font-size-6xl;
    font-weight: $font-weight-bold;
  }
  
  .calculator-content {
    text-align: center;
  }
  
  .weight-loss-section {
    text-align: center;
  }
}

@media (max-width: $breakpoint-md) {
  .calculator-container {
    padding: $spacing-xl;
  }

  .calculator-title {
    font-size: $font-size-4xl;
    text-align: center;
  }

  .weight-number {
    font-size: $font-size-6xl;
  }

  .loss-number {
    font-size: $font-size-6xl;
    font-weight: $font-weight-bold;
  }
}

@media (max-width: $breakpoint-sm) {
  .calculator-title {
    font-size: $font-size-4xl;
    text-align: center;
  }

  .calculator-subtitle {
    font-size: $font-size-lg;
  }

  .weight-number {
    font-size: $font-size-6xl;
  }

  .loss-number {
    font-size: $font-size-6xl;
    font-weight: $font-weight-bold;
  }
}
</style> 