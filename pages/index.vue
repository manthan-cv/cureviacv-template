<template>
  <div class="landing-page">
    <!-- <LandingHero /> -->
    <LandingHeroWithSlider />
    <ProductCarousel />
    <StepsSection />
    <ObesityStats />
    <GLP1Stats />
    <WeightCalculator />
    <ImageSlider />
    <GLPScienceSection />
    <MedicationStats />
    <SuccessStories />
    <GLPSavingsSection />
    <BenefitsSection />
    <LifestyleResources />
    <FAQSection />
    <NewsletterSignup />
  </div>
</template>

<script setup>
// import LandingHero from '@/components/LandingHero.vue'
import LandingHeroWithSlider from '@/components/LandingHeroWithSlider.vue'
import ProductCarousel from '@/components/ProductCarousel.vue'
import BenefitsSection from '@/components/BenefitsSection.vue'
import GLPScienceSection from '@/components/GLPScienceSection.vue'
import GLPSavingsSection from '@/components/GLPSavingsSection.vue'
import GLP1Stats from '@/components/GLP1Stats.vue'
import ObesityStats from '@/components/ObesityStats.vue'
import MedicationStats from '@/components/MedicationStats.vue'
import SuccessStories from '@/components/SuccessStories.vue'
import StepsSection from '@/components/StepsSection.vue'
import FAQSection from '@/components/FAQSection.vue'
import NewsletterSignup from '@/components/NewsletterSignup.vue'
import LifestyleResources from '@/components/LifestyleResources.vue'
import WeightCalculator from '@/components/WeightCalculator.vue'
</script>

<style lang="scss" scoped>
@use "@/assets/scss/variables" as *;

.landing-page {
  // Remove horizontal padding on mobile for landing page
  @media (max-width: $breakpoint-md) {
    margin-left: -$spacing-md;
    margin-right: -$spacing-md;
  }
  
  @media (max-width: $breakpoint-sm) {
    margin-left: -$spacing-sm;
    margin-right: -$spacing-sm;
  }
}
</style>