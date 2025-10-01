<template>
  <section class="success-stories">
    <!-- Background Decorations -->
    <div class="background-decoration top-left">
      <img src="/images/background-decor.svg" alt="Background decoration" class="decor-svg" />
    </div>
    <div class="background-decoration bottom-right">
      <img src="/images/background-decor.svg" alt="Background decoration" class="decor-svg" />
    </div>

    <div class="container">
      <!-- Header Section -->
      <div class="stories-header">
        <div class="header-badge">
          <span class="badge-line" />
          SUCCESS STORIES
        </div>

        <h2 class="stories-title">
          Real People. <span class="highlight">Actual Results.</span>
        </h2>
      </div>

      <!-- Testimonials Grid -->
      <div class="testimonials-grid">
        <div v-for="testimonial in testimonials" :key="testimonial.id" class="testimonial-card">
          <!-- Star Rating -->
          <div class="star-rating">
            <img src="/images/5-stars-orange.png" alt="5 star rating" class="stars-image" />
          </div>

          <!-- Quote -->
          <blockquote class="testimonial-quote">
            "{{ testimonial.quote }}"
          </blockquote>

          <!-- Attribution -->
          <div class="testimonial-attribution">
            <div class="attribution-icon">
              <CheckIcon class="icon" />
            </div>
            <span class="attribution-name">{{ testimonial.name }}</span>
          </div>
        </div>
      </div>

      <!-- Disclaimer -->
      <div class="stories-disclaimer">
        <p class="disclaimer-text">
          Not independently verified. No compensation provided. Individual results vary. Results not guaranteed.
        </p>
      </div>
    </div>
  </section>
</template>

<script setup>
import { Icon } from '#components'
import CheckIcon from './CheckIcon.vue'

// Testimonials data
const testimonials = ref([
  {
    id: 1,
    quote: "After years of failed attempts to lose weight, I finally found something that works. I've joyfully lost 10 pounds and no longer feel like it's impossible. For the first time in a long time, I feel empowered, healthy, and genuinely happy. The changes I've seen have been sustainable and life-changing.",
    name: "Marcela K"
  },
  {
    id: 2,
    quote: "I struggled for years trying every diet with little success, but this program finally gave me real results. I've happily shed 12 pounds and no longer feel stuck in the same cycle. For the first time in years, I feel strong, confident, and truly optimistic. The progress I've made feels lasting and has completely changed my outlook on health.",
    name: "Jessica T."
  },
  {
    id: 3,
    quote: "I'm 55 and was struggling with fatigue and brain fog daily. After trying NAD+, I noticed a real difference in just a few days. My sleep improved, energy levels soared, and I feel mentally sharp again. Even my workouts got easier. It's been a total reset for my body and mind, and I highly recommend it.",
    name: "Linda M."
  }
])
</script>

<style lang="scss" scoped>
@use "@/assets/scss/variables" as *;

.success-stories {
  background-color: $secondary-color;
  padding: $spacing-6xl 0;
  position: relative;
  overflow: hidden;
}

.background-decoration {
  position: absolute;
  z-index: 2;
  pointer-events: none;

  &.top-left {
    top: -20%;
    left: -10%;
  }

  &.bottom-right {
    bottom: -20%;
    right: -10%;
  }
}

.decor-svg {
  width: 300px;
  height: auto;
  opacity: 1;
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

.container {
  max-width: $container-max-width;
  margin: 0 auto;
  padding: 0 $spacing-lg;
  width: 100%;
  box-sizing: border-box;

  @media (max-width: $breakpoint-md) {
    padding: 0 $spacing-md;
  }

  @media (max-width: $breakpoint-sm) {
    padding: 0 $spacing-sm;
  }
}

.stories-header {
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

.stories-title {
  font-family: $font-family-lateef;
  font-weight: $font-weight-light;
  font-size: $font-size-6xl;
  color: $neutral-800;
  margin-bottom: $spacing-xl;
  margin-top: $spacing-sm;
  line-height: .9;

  .highlight {
    color: $primary-dark;
  }
}

.testimonials-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: $spacing-4xl;
  margin-bottom: $spacing-4xl;
}

.testimonial-card {
  background-color: transparent;
  padding: 0;
  display: flex;
  flex-direction: column;
  height: 100%;
  text-align: center;
}

.star-rating {
  margin-bottom: 0;
  text-align: center;
  display: flex;
  justify-content: center;
  align-items: center;

  .stars-image {
    width: 150px;
    height: auto;
    display: block;
    margin: 0 auto;
  }
}

.testimonial-quote {
  font-size: $font-size-base;
  color: $neutral-700;
  line-height: $line-height-relaxed;
  margin: 0;
  margin-top: $spacing-md;
  font-style: normal;
  flex-grow: 1;
  padding: 0;
  text-align: center;
}

.testimonial-attribution {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: $spacing-sm;
  margin-top: $spacing-md;

  .attribution-icon {
    width: 24px;
    height: 24px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: $primary-color;
    flex-shrink: 0;

    .icon {
      width: 24px;
      height: 24px;
    }
  }

  .attribution-name {
    font-size: $font-size-sm;
    font-weight: $font-weight-normal;
    color: $neutral-800;
  }
}

.stories-disclaimer {
  text-align: left;
  margin-top: $spacing-xl;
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

.disclaimer-text {
  font-size: $font-size-sm;
  color: $neutral-500;
  line-height: $line-height-relaxed;
}

/* Mobile responsive */
@media (max-width: $breakpoint-lg) {
  .success-stories {
    padding: $spacing-2xl 0;
  }

  .stories-header {
    margin-bottom: 0;
    text-align: center;
  }

  .testimonials-grid {
    grid-template-columns: repeat(2, 1fr);
    margin-bottom: 0;
    gap: $spacing-2xl;
  }

  .stories-title {
    font-size: $font-size-4xl;
    margin-bottom: 0;
    text-align: center;
  }

  .header-badge {
    font-size: $font-size-xs;
    padding: 0;
    text-align: center;
  }

  .background-decoration {
    display: none;
  }
}

@media (max-width: $breakpoint-md) {
  .success-stories {
    padding: $spacing-2xl 0;
  }

  .stories-header {
    margin-bottom: 0;
    text-align: center;
  }

  .testimonials-grid {
    grid-template-columns: 1fr;
    margin-bottom: 0;
    gap: $spacing-xl;
  }

  .stories-title {
    font-size: $font-size-4xl;
    margin-bottom: 0;
    text-align: center;
  }

  .testimonial-card {
    padding: $spacing-xl;
  }
}

@media (max-width: $breakpoint-sm) {
  .success-stories {
    padding: $spacing-2xl 0;
  }

  .stories-header {
    margin-bottom: 0;
    text-align: center;
  }

  .stories-title {
    font-size: $font-size-4xl;
    margin-bottom: 0;
    text-align: center;
  }

  .testimonial-quote {
    font-size: $font-size-sm;
  }

  .testimonials-grid {
    margin-bottom: 0;
  }
}
</style>