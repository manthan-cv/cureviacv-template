<template>
  <div class="bill-of-rights-page">
    <!-- Header Section - Full Width -->
    <div class="page-header">
      <!-- Background Decoration -->
      <div class="background-decoration">
        <img src="/images/background-decor.svg" alt="Background decoration" class="decor-svg" />
      </div>
      <div class="header-content">
        <div class="header-text">
          <div class="category-label">LEGAL</div>
          <h1 class="page-title">Bill of Rights</h1>
          <p class="page-subtitle">Last Updated: August 1, 2025</p>
        </div>
      </div>
    </div>

    <!-- Content Section - With Container Padding -->
    <div class="container">
      <div class="content-section">
        <div class="content-wrapper">
          <div class="bill-of-rights-content">
            <section class="policy-section">
              <h2>(A) WARNING: RAPID WEIGHT LOSS MAY CAUSE SERIOUS HEALTH PROBLEMS</h2>
              <p>RAPID WEIGHT LOSS IS WEIGHT LOSS OF MORE THAN 1½ POUNDS TO 2 POUNDS PER WEEK OR WEIGHT LOSS OF MORE THAN 1 PERCENT OF BODY WEIGHT PER WEEK AFTER THE SECOND WEEK OF PARTICIPATION IN A WEIGHT-LOSS PROGRAM.</p>
            </section>

            <section class="policy-section">
              <h2>(B) CONSULT YOUR PERSONAL PHYSICIAN</h2>
              <p>CONSULT YOUR PERSONAL PHYSICIAN BEFORE STARTING ANY WEIGHT-LOSS PROGRAM.</p>
            </section>

            <section class="policy-section">
              <h2>(C) PERMANENT LIFESTYLE CHANGES</h2>
              <p>ONLY PERMANENT LIFESTYLE CHANGES, SUCH AS MAKING HEALTHFUL FOOD CHOICES AND INCREASING PHYSICAL ACTIVITY, PROMOTE LONG-TERM WEIGHT LOSS.</p>
            </section>

            <section class="policy-section">
              <h2>(D) QUALIFICATIONS</h2>
              <p>QUALIFICATIONS OF THIS PROVIDER ARE AVAILABLE UPON REQUEST.</p>
            </section>

            <section class="policy-section">
              <h2>(E) YOU HAVE A RIGHT TO:</h2>
              <ol>
                <li>ASK QUESTIONS ABOUT THE POTENTIAL HEALTH RISKS OF THIS PROGRAM AND ITS NUTRITIONAL CONTENT, PSYCHOLOGICAL SUPPORT, AND EDUCATIONAL COMPONENTS.</li>
                <li>RECEIVE AN ITEMIZED STATEMENT OF THE ACTUAL OR ESTIMATED PRICE OF THE WEIGHT-LOSS PROGRAM, INCLUDING EXTRA PRODUCTS, SERVICES, SUPPLEMENTS, EXAMINATIONS, AND LABORATORY TESTS.</li>
                <li>KNOW THE ACTUAL OR ESTIMATED DURATION OF THE PROGRAM.</li>
                <li>KNOW THE NAME, ADDRESS, AND QUALIFICATIONS OF THE DIETITIAN OR NUTRITIONIST WHO HAS REVIEWED AND APPROVED THE WEIGHT-LOSS PROGRAM ACCORDING TO <a href="https://www.flsenate.gov/Laws/Statutes/2015/468.505" class="link" target="_blank">s. 468.505(1)(j), FLORIDA STATUTES</a>.</li>
              </ol>
            </section>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
// No additional logic needed for this static page
</script>

<style lang="scss" scoped>
@use "sass:color";
@use "@/assets/scss/variables" as *;

.bill-of-rights-page {
  padding: 0;
  background-color: $neutral-100;
  min-height: 100vh;
  position: relative;
  overflow: hidden;
  
  // Add consistent mobile padding
  @media (max-width: $breakpoint-md) {
    padding-left: 0;
    padding-right: 0;
  }
  
  @media (max-width: $breakpoint-sm) {
    padding-left: $spacing-sm;
    padding-right: $spacing-sm;
  }
}

.page-header .background-decoration {
  position: absolute;
  top: -50px;
  right: -50px;
  z-index: 1;
  pointer-events: none;
}

.decor-svg {
  width: 300px;
  height: auto;
  opacity: 0.7;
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
  margin: 0 auto;
  padding: 0;
}

.page-header {
  background-color: $secondary-color;
  padding: $spacing-3xl 0;
  margin-bottom: 0;
  text-align: center;
  position: relative;
  overflow: hidden;
}

.header-content {
  margin: 0 auto;
  padding: 0;
}

.header-text {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: $spacing-sm;
}

.category-label {
  font-size: $font-size-sm;
  font-weight: $font-weight-semibold;
  color: $neutral-500;
  text-transform: uppercase;
  letter-spacing: 2px;
}

.page-title {
  font-size: $font-size-6xl;
  font-weight: $font-weight-light;
  color: $neutral-800;
  margin: 0;
  font-family: $font-family-lateef;
  line-height: .9;
}

.page-subtitle {
  font-size: $font-size-base;
  color: $neutral-500;
  margin-top: 0;
}

.content-section {
  max-width: 1000px;
  margin: 0 auto;
  padding: 0;
  
  // Add horizontal padding to content on mobile
  @media (max-width: $breakpoint-md) {
    padding-left: $spacing-lg;
    padding-right: $spacing-lg;
  }
  
  @media (max-width: $breakpoint-sm) {
    padding-left: $spacing-md;
    padding-right: $spacing-md;
  }
}

.content-wrapper {
  background: white;
  border-radius: $border-radius-xl;
  box-shadow: $shadow-sm;
  overflow: hidden;
}

.bill-of-rights-content {
  padding: $spacing-3xl;
}

.policy-section {
  margin-bottom: $spacing-2xl;
  
  &:last-child {
    margin-bottom: 0;
  }
  
  h2 {
    font-size: $font-size-xl;
    font-weight: $font-weight-semibold;
    color: $neutral-800;
    margin: 0 0 $spacing-lg 0;
    padding-top: $spacing-lg;
    border-top: 1px solid $neutral-200;
    
    &:first-child {
      border-top: none;
      padding-top: 0;
    }
  }
  
  p {
    font-size: $font-size-base;
    line-height: 1.6;
    color: $neutral-600;
    margin: 0 0 $spacing-md 0;
    font-weight: $font-weight-medium;
  }
  
  ol {
    margin: $spacing-md 0;
    padding-left: $spacing-lg;
    
    li {
      font-size: $font-size-base;
      line-height: 1.6;
      color: $neutral-600;
      margin-bottom: $spacing-md;
      font-weight: $font-weight-medium;
      
      &:last-child {
        margin-bottom: 0;
      }
    }
  }
}

.link {
  color: $primary-color;
  text-decoration: none;
  transition: color $transition-normal;
  
  &:hover {
    color: color.adjust($primary-color, $lightness: -10%);
    text-decoration: underline;
  }
}

/* Mobile responsive */
@media (max-width: $breakpoint-md) {
  .bill-of-rights-content {
    padding: $spacing-xl;
  }
  
  .page-title {
    font-size: $font-size-3xl;
  }
  
  .policy-section {
    h2 {
      font-size: $font-size-lg;
    }
  }
}

@media (max-width: $breakpoint-sm) {
  .bill-of-rights-content {
    padding: $spacing-lg;
  }
  
  .page-title {
    font-size: $font-size-2xl;
  }
  
  .policy-section {
    h2 {
      font-size: $font-size-base;
    }
  }
}
</style> 