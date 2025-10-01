<template>
  <section class="lifestyle-section">
    <div class="container">
      <div class="lifestyle-content">
        <div class="lifestyle-text">
          <div class="lifestyle-badge">
            <span class="badge-line" />
            LONG LASTING BENEFITS
          </div>
          
          <h2 class="lifestyle-title">
            Resources for Your <span class="highlight">Healthy Living Journey</span>
          </h2>
          
          <div class="lifestyle-list">
            <div class="lifestyle-item">
              <div class="lifestyle-number">1</div>
              <div class="lifestyle-item-content">
                <h3 class="lifestyle-item-title">Build Better Habits</h3>
                <p class="lifestyle-item-description">Practical tips to create and sustain habits that support your weight loss goals.</p>
              </div>
            </div>
            
            <div class="lifestyle-item">
              <div class="lifestyle-number">2</div>
              <div class="lifestyle-item-content">
                <h3 class="lifestyle-item-title">Plan for a Healthy Future</h3>
                <p class="lifestyle-item-description">Tools and guidance for setting realistic, actionable goals to achieve long-term success.</p>
              </div>
            </div>
            
            <div class="lifestyle-item">
              <div class="lifestyle-number">3</div>
              <div class="lifestyle-item-content">
                <h3 class="lifestyle-item-title">Maximize GLP-1 Benefits</h3>
                <p class="lifestyle-item-description">Learn how simple changes in lifestyle can amplify the effects of GLP-1 medication.</p>
              </div>
            </div>
          </div>
          
          <div class="lifestyle-footer">
            <p class="footer-text">
              LifeStyle Resources are provided by a nationally recognized source and cover many health-related topics.
            </p>
          </div>
        </div>
        
        <!-- Right Image -->
        <div class="lifestyle-image">
          <img 
            src="/images/lifestyle-section-photo.jpg" 
            alt="Couple in kitchen with healthy food" 
            class="lifestyle-img"
          />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
</script>

<style lang="scss" scoped>
@use "@/assets/scss/variables" as *;

.lifestyle-section {
  background-color: white;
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

.lifestyle-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: $spacing-3xl;
  align-items: center;
  padding: $spacing-6xl 0;
}

.lifestyle-text {
  max-width: 600px;
}

.lifestyle-badge {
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

.lifestyle-title {
  font-family: $font-family-lateef;
  font-weight: $font-weight-light;
  font-size: $font-size-7xl;
  color: $neutral-800;
  margin-bottom: $spacing-xl;
  margin-top: $spacing-sm;
  line-height: .9;
  
  .highlight {
    color: $primary-dark;
  }
}

.lifestyle-list {
  display: flex;
  flex-direction: column;
  gap: $spacing-xl;
  margin-bottom: $spacing-sm;
}

.lifestyle-item {
  display: flex;
  align-items: flex-start;
  gap: $spacing-lg;
}

.lifestyle-number {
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

.lifestyle-item-content {
  flex: 1;
}

.lifestyle-item-title {
  font-size: $font-size-2xl;
  font-weight: $font-weight-bold;
  color: $neutral-800;
  margin-bottom: 0;
  margin-top: 0;
  line-height: 1.3;
}

.lifestyle-item-description {
  font-size: $font-size-lg;
  color: $neutral-600;
  margin-top: $spacing-sm;
  line-height: $line-height-relaxed;
}



.lifestyle-footer {
  margin-top: $spacing-lg;
}

.footer-text {
  font-size: $font-size-sm;
  color: $neutral-500;
  line-height: $line-height-relaxed;
  margin: 0;
}

.lifestyle-image {
  display: flex;
  justify-content: center;
  align-items: center;
}

.lifestyle-img {
  width: 100%;
  aspect-ratio: 6/7;
  height: auto;
  object-fit: cover;
  border-radius: $border-radius-xl;
  box-shadow: $shadow-lg;
}

/* Mobile responsive */
@media (max-width: $breakpoint-lg) {
  .lifestyle-content {
    grid-template-columns: 1fr;
    padding: $spacing-2xl 0;
    gap: $spacing-2xl;
  }
  
  .lifestyle-text {
    max-width: none;
  }

  .lifestyle-title {
    font-size: $font-size-4xl;
    text-align: center;
  }
  
  .lifestyle-badge {
    font-size: $font-size-xs;
    padding: 0;
    text-align: center;
    justify-content: center;
    display: flex;
    margin: 0 auto;
    margin-bottom: $spacing-md;
  }
  
  .lifestyle-number {
    width: 3rem;
    height: 3rem;
    font-size: $font-size-lg;
  }
  
  .lifestyle-item-title {
    font-size: $font-size-lg;
  }
  
  .lifestyle-item-description {
    font-size: $font-size-base;
  }

  .lifestyle-item {
    justify-content: flex-start;
  }
}

@media (max-width: $breakpoint-md) {
  .lifestyle-content {
    padding: $spacing-3xl 0;
  }

  .lifestyle-title {
    font-size: $font-size-4xl;
    text-align: center;
  }
  
  .lifestyle-number {
    width: 2.5rem;
    height: 2.5rem;
    font-size: $font-size-base;
  }
  
  .lifestyle-item-title {
    font-size: $font-size-base;
  }
  
  .lifestyle-item-description {
    font-size: $font-size-sm;
  }
}

@media (max-width: $breakpoint-sm) {
  .lifestyle-content {
    padding: $spacing-2xl 0;
  }
  
  .lifestyle-title {
    font-size: $font-size-4xl;
    text-align: center;
  }
  
  .lifestyle-number {
    width: 2.5rem;
    height: 2.5rem;
    font-size: $font-size-base;
  }
  
  .lifestyle-item-title {
    font-size: $font-size-base;
  }
  
  .lifestyle-item-description {
    font-size: $font-size-sm;
  }
}
</style> 