<template>
  <section class="hero" ref="heroSection">
    <!-- Background Decoration -->
    <div class="background-decoration">
      <img src="/images/background-decor.svg" alt="BreezeMeds waves" class="decor-svg" />
    </div>

    <div class="padded-container">
      <div class="hero-content">
        <!-- Left Content -->
        <div class="hero-text">
          <div class="hero-badge">
            <div class="hero-badge-icon" />
            <span>JOIN <span>500,000+</span> WEIGHT LOSS PATIENTS</span>
          </div>

          <h1 class="hero-title">
            <span class="highlight">Effortless</span> weight loss that's 
            <span class="highlight">personalized.</span>
          </h1>

          <p class="hero-description">
            Get access to GLP-1 weight loss medication online. On average people lose 15-20% body weight.*
          </p>

          <div class="hero-pricing">
            <div class="pricing-content">
              <div class="pricing-icon-wrapper">
                <AnimatedCheckIcon size="large" class="pricing-icon" />
              </div>
              <span class="price">As low as just $199/mo.</span>
            </div>
          </div>

          <div class="hero-features">
            <div class="feature-item">
              <div class="feature-icon">
                <CheckIcon class="icon" />
              </div>
              <span>Convenient. Confidential. 100% Online.</span>
            </div>
            <div class="feature-item">
              <div class="feature-icon">
                <CheckIcon class="icon" />
              </div>
              <span>Licensed Providers. Certified Medication.</span>
            </div>
            <div class="feature-item">
              <div class="feature-icon">
                <CheckIcon class="icon" />
              </div>
              <span>Affordable Pricing. Discrete Shipping.</span>
            </div>
          </div>

          <div class="hero-cta">
            <BaseButton variant="primary" size="large" @click="scrollToProducts">Get Started</BaseButton>
          </div>

          <div class="hero-disclaimers">
            <p>*Based on clinical trial data, individual results may vary, results not guaranteed.</p>
            <p>With available discounts.</p>
            <p>Additional sign up discounts available.</p>
          </div>
        </div>

        <!-- Right Image -->
        <div class="hero-image">
          <div class="hero-image-bg" :class="{ zoomed: shouldZoom }" :style="{ backgroundImage: `url('${heroImages[currentImageIndex]}')` }"></div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import BaseButton from './BaseButton.vue'
import AnimatedCheckIcon from './AnimatedCheckIcon.vue'
import CheckIcon from './CheckIcon.vue'
import { ref, onMounted, onUnmounted } from 'vue'
import { useQualifyClick } from '@/composables/useQualifyClick'
const heroSection = ref(null)
const shouldZoom = ref(false)
// Hero image cycling
const heroImages = [
  '/images/women-studio-blonde.jpg',
  '/images/women-city-coffee-03.jpg',
  '/images/women-happy-darkhair.jpg',
]
const currentImageIndex = ref(0)
let imageInterval = null
const cycleImages = () => {
  currentImageIndex.value = (currentImageIndex.value + 1) % heroImages.length
}
const startImageCycling = () => {
  imageInterval = setInterval(cycleImages, 4000) // Change image every 4 seconds
}
const stopImageCycling = () => {
  if (imageInterval) {
    clearInterval(imageInterval)
    imageInterval = null
  }
}
// Use centralized logic for Get Started button
const { handleDefaultQualifyClick } = useQualifyClick()
const scrollToProducts = handleDefaultQualifyClick
const handleScroll = () => {
  if (!heroSection.value) return
  
  const rect = heroSection.value.getBoundingClientRect()
  const windowHeight = window.innerHeight
  
  // Check if hero section is in view with larger buffer for more stable zoom
  const buffer = 200 // Increased from 50 for more stable zoom range
  const isInView = rect.top < windowHeight - buffer && rect.bottom > buffer
  
  // Calculate how much of the component is visible (in percentage)
  const componentHeight = rect.height
  const visibleHeight = Math.min(rect.bottom, windowHeight) - Math.max(rect.top, 0)
  const visibilityPercentage = Math.max(0, (visibleHeight / componentHeight) * 100)
  
  // Only change zoom state if it's different from current state
  if (isInView && !shouldZoom.value) {
    // Section is in view and not zoomed - start zoom with delay
    setTimeout(() => {
      shouldZoom.value = true
    }, 800) // Increased delay to 800ms for more intentional feel
  } else if (visibilityPercentage < 40 && shouldZoom.value) {
    // Less than 40% visible and zoomed - start zoom out
    setTimeout(() => {
      shouldZoom.value = false
    }, 100)
  }
}
onMounted(() => {
  window.addEventListener('scroll', handleScroll)
  handleScroll() // Check initial position
  startImageCycling() // Start image cycling when component mounts
})
onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
  stopImageCycling() // Stop image cycling when component unmounts
})
</script>

<style lang="scss" scoped>
@use "@/assets/scss/variables" as *;
.hero {
  background: white;
  position: relative;
  overflow: hidden;
  .padded-container {
    max-width: $container-max-width;
    margin: 0 auto;
    padding: 0 $spacing-lg;
    
    @media (max-width: $breakpoint-lg) {
      padding: 0;
    }
    
    @media (max-width: $breakpoint-md) {
      padding: 0 $spacing-md;
    }
    
    @media (max-width: $breakpoint-sm) {
      padding: 0 $spacing-sm;
    }
  }
}
.hero-content {
  display: grid;
  background-color: $secondary-color;
  grid-template-columns: 1fr 1fr;
  align-items: center;
  border-radius: $border-radius-3xl;
  overflow: hidden;
  min-height: 70vh;
  position: relative;
}
.background-decoration {
  position: absolute;
  bottom: -200px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 1;
  pointer-events: none;
}
.decor-svg {
  width: 400px;
  height: auto;
  opacity: 0.6;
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
.hero-text {
  padding: $spacing-4xl $spacing-3xl;
  position: relative;
  z-index: 2;
}
.hero-badge {
  margin-bottom: $spacing-md;
  display: flex;
  align-items: center;
  .hero-badge-icon {
    width: 2.5rem;
    height: 2px;
    align-items: center;
    background-color: $neutral-400;
    border-radius: $border-radius-full;
  }
}
.hero-badge span {
  background-color: $neutral-200;
  color: $neutral-500;
  padding: $spacing-xs $spacing-md;
  border-radius: $border-radius-full;
  font-size: $font-size-sm;
  font-weight: $font-weight-semibold;
  text-transform: uppercase;
  letter-spacing: 2px;
  
  span {
    color: $neutral-800;
    padding: 0;
  }
}
.hero-title {
  font-size: $font-size-9xl;
  font-weight: $font-weight-light;
  line-height: .85;
  margin-bottom: $spacing-lg;
  margin-top: $spacing-sm;
  color: $neutral-800;
  font-family: $font-family-lateef;
}
.highlight {
  color: $primary-dark;
}
.hero-description {
  font-size: $font-size-lg;
  color: $neutral-600;
  font-weight: $font-weight-light;
  line-height: $line-height-relaxed;
  margin-bottom: $spacing-lg;
}
.hero-pricing {
  margin-bottom: $spacing-md;
}
.pricing-content {
  display: flex;
  align-items: center;
  gap: $spacing-sm;
}
.pricing-icon {
  flex-shrink: 0;
  color: $primary-color;
  width: 3rem;
  height: 3rem;
  display: flex;
  align-items: center;
  justify-content: center;
  
  // Ensure SVG inherits the color
  :deep(svg) {
    color: currentColor;
  }
}
.pricing-icon-wrapper {
  margin-left: -0.25rem; // adjust as needed
  display: flex;
}
.price {
  font-size: $font-size-2xl;
  font-weight: $font-weight-normal;
  color: $primary-dark;
}
.hero-features {
  margin-bottom: $spacing-xl;
}
.feature-item {
  display: flex;
  align-items: center;
  gap: $spacing-sm;
  margin-bottom: $spacing-md;
  font-size: $font-size-lg;
  color: $neutral-800;
}
.feature-icon {
  color: $primary-color;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 2rem;
  height: 2rem;
  
  :deep(svg) {
    width: 2rem !important;
    height: 2rem !important;
  }
  
  :deep(*) {
    width: 2rem !important;
    height: 2rem !important;
  }
}
.hero-cta {
  margin-bottom: $spacing-lg;
}
.hero-disclaimers {
  p {
    font-size: $font-size-xs;
    color: $neutral-500;
    margin: 0 0 $spacing-xs 0;
    line-height: $line-height-relaxed;
  }
}
.hero-image {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100%;
  width: 100%;
  position: relative;
  z-index: 2;
  overflow: hidden;
}
.hero-image-bg {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  transition: transform 0.8s ease-out, background-image 1s ease-in-out;
  
  &.zoomed {
    transform: scale(1.05);
  }
}
.hero-img {
  width: 100%;
  max-width: 500px;
  height: auto;
  border-radius: $border-radius-lg;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
}
/* Mobile responsive */
@media (max-width: $breakpoint-lg) {
  .hero {
    padding: 0 0 $spacing-2xl 0;
  }
  .hero-content {
    grid-template-columns: 1fr;
    gap: $spacing-2xl;
    border-radius: 0;
  }
  .hero-text {
    padding: $spacing-2xl;
    order: 2;
    text-align: center;
  }
}
@media (max-width: $breakpoint-lg) {
  .hero-image {
    order: 1;
    height: 700px;
    min-height: 700px;
  }
  .hero-title {
    font-size: $font-size-5xl;
    text-align: center;
  }
  .hero-description {
    font-size: $font-size-base;
    text-align: center;
  }
  .price {
    font-size: $font-size-lg;
  }
  
  .pricing-content {
    justify-content: flex-start;
  }
  .feature-item {
    justify-content: flex-start;
    text-align: left;
  }
  
  .hero-badge {
    justify-content: center;
    
    .hero-badge-icon {
      display: none;
    }
    
    span {
      font-size: $font-size-xs;
      padding: $spacing-xs $spacing-sm;
    }
  }
  
  .hero-pricing {
    text-align: center;
  }
  
  .hero-features {
    text-align: center;
  }
  
  .hero-disclaimers {
    text-align: center;
  }
  
  .background-decoration {
    display: none;
  }
}
@media (max-width: $breakpoint-md) {
  .hero {
    padding: 0 0 $spacing-lg 0;
  }
  .hero-content {
    border-radius: 0;
  }
  .hero-text {
    padding: $spacing-lg;
    span {
      padding: 0;
    }
  }
  .hero-image {
    height: 650px;
    min-height: 650px;
  }
  .hero-title {
    font-size: $font-size-4xl;
  }
  .hero-img {
    max-width: 400px;
  }
}
@media (max-width: $breakpoint-sm) {
  .hero-content {
    border-radius: 0;
  }
  .hero-text {
    padding: $spacing-md;
    span {
      padding: 0;
    }
  }
  .hero-image {
    height: 600px;
    min-height: 600px;
  }
  .hero-title {
    font-size: $font-size-6xl;
  }
  .hero-description {
    font-size: $font-size-sm;
  }
  .hero-img {
    max-width: 300px;
  }
}
</style> 