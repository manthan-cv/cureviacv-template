<template>
  <section class="product-carousel">
    <div class="container">
      <!-- Header Section -->
      <div class="carousel-header">
        <div class="header-text">
          <div class="badge">
            <span class="badge-line" />
            PERSONALIZED CARE
          </div>
          <h2 class="main-title">
            Medically supervised <span class="highlight">weight loss</span> made easy.<br>
            Done from <span class="highlight">home</span>, delivered to your <span class="highlight">door</span>.
          </h2>
          <p class="description">Reduce appetite, curb cravings, lose weight.</p>
        </div>
      </div>

      <!-- Navigation Tabs -->
      <div v-if="hasCategories" class="nav-tabs">
        <!-- <button 
          class="nav-tab" 
          :class="{ active: selectedCategory === 'all' }"
          @click="selectCategory('all')"
        >
          All Products
        </button> -->
        <button 
          v-for="category in categories" 
          :key="category"
          class="nav-tab" 
          :class="{ active: (selectedCategory || firstCategory) === category }"
          @click="selectCategory(category)"
        >
          {{ formatCategoryName(category) }}
        </button>
      </div>

      <!-- Loading State -->
      <LoadingSpinner v-if="isLoading" message="Loading products..." />

      <!-- Error State -->
      <div v-else-if="hasError" class="error-state">
        <p>Failed to load products. Please try again.</p>
        <button @click="retry" class="retry-button">Retry</button>
      </div>

      <!-- Product Carousel -->
      <div 
        v-else-if="filteredProducts.length > 0"
        class="carousel-container"
        @mouseenter="handleMouseEnter"
        @mouseleave="handleMouseLeave"
      >
        <div class="carousel-fade-left" v-if="needsNavigation" />
        <div class="carousel-fade-right" v-if="needsNavigation" />
        
        <button v-if="needsNavigation" class="carousel-arrow left" @click="previousSlide">
          <Icon name="heroicons:chevron-left" />
        </button>
        
        <div ref="carouselTrack" class="carousel-track" :class="{ 'no-navigation': !needsNavigation }">
          <div 
            v-for="product in filteredProducts" 
            :key="product.id" 
            class="product-card"
            @click="openProductModal(product)"
          >
            <div class="product-image">
              <img :src="product.imageUrl || 'https://via.placeholder.com/300x300/4F46E5/FFFFFF?text=Product'" :alt="product.name" />
              <div class="price-tag">$ {{ formatPrice(product.price) }} USD</div>
              <div v-if="product.isSoldOut" class="sold-out-badge">Sold Out</div>
            </div>
            <div class="product-info">
              <h3 class="product-name">{{ product.name }}</h3>
            </div>
          </div>
        </div>

        <button v-if="needsNavigation" class="carousel-arrow right" @click="nextSlide">
          <Icon name="heroicons:chevron-right" />
        </button>
      </div>

      <!-- No Products State -->
      <div v-else class="no-products-state">
        <p>No products available in this category.</p>
      </div>
    </div>

    <!-- Product Modal -->
    <ProductModal 
      :is-visible="isModalVisible"
      :product="selectedProduct"
      @close="closeProductModal"
      @qualify="handleQualifyClick"
    />
  </section>
</template>

<script setup>
import { useOrganizationState } from '@/composables/useOrganizationState'
import { useQualifyClick } from '@/composables/useQualifyClick'
import ProductModal from './ProductModal.vue'
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'

const carouselTrack = ref(null)
const currentIndex = ref(0)
const autoSlideInterval = ref(null)
const isModalVisible = ref(false)
const selectedProduct = ref(null)
const selectedCategory = ref('')
const isMobile = ref(false)

// Get organization state with caching
const { products, categories, isLoading, error, refresh } = useOrganizationState()

// Computed properties
const hasError = computed(() => !!error.value)

// Computed properties
const hasCategories = computed(() => categories.value.length > 0)

const filteredProducts = computed(() => {
  // Commented out 'all' products logic for future use
  // if (selectedCategory.value === 'all') {
  //   return products.value
  // }
  const activeCategory = selectedCategory.value || firstCategory.value
  return products.value.filter(product => product.tag === activeCategory)
})

// Check if carousel navigation is needed
const needsNavigation = computed(() => {
  // On mobile, don't show navigation if only one product
  if (isMobile.value) {
    return filteredProducts.value.length > 1
  }
  
  // Calculate how many products can fit in the visible area
  const cardWidth = 300 // Card width
  const gap = 24 // Gap between cards
  const containerWidth = 1200 // Approximate container width
  const visibleCards = Math.floor(containerWidth / (cardWidth + gap))
  
  return filteredProducts.value.length > visibleCards
})

// Methods
const selectCategory = (category) => {
  selectedCategory.value = category
  currentIndex.value = 0 // Reset carousel position
  updateCarousel()
}

const formatCategoryName = (category) => {
  return category
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}

const formatPrice = (price) => {
  return price.toFixed(2)
}

const openProductModal = (product) => {
  selectedProduct.value = product
  isModalVisible.value = true
}

const closeProductModal = () => {
  isModalVisible.value = false
  selectedProduct.value = null
}

// Use centralized qualify click logic at setup level
const { handleProductQualifyClick } = useQualifyClick()

const handleQualifyClick = (product) => {
  closeProductModal()
  
  // Use centralized qualify click logic
  handleProductQualifyClick(product)
}

const retry = () => {
  refresh()
}

const nextSlide = () => {
  if (currentIndex.value < filteredProducts.value.length - 1) {
    currentIndex.value++
  } else {
    currentIndex.value = 0 // Loop back to first slide
  }
  updateCarousel()
}

const previousSlide = () => {
  if (currentIndex.value > 0) {
    currentIndex.value--
  } else {
    currentIndex.value = filteredProducts.value.length - 1 // Loop to last slide
  }
  updateCarousel()
}

const updateCarousel = () => {
  if (carouselTrack.value) {
    // On mobile, show the current product by updating the display
    if (isMobile.value) {
      // Hide all products except the current one
      const productCards = carouselTrack.value.querySelectorAll('.product-card')
      productCards.forEach((card, index) => {
        if (index === currentIndex.value) {
          card.style.display = 'block'
        } else {
          card.style.display = 'none'
        }
      })
      return
    }
    
    const cardWidth = 300 // Card width
    const gap = 24 // Gap between cards
    const translateX = -(currentIndex.value * (cardWidth + gap))
    carouselTrack.value.style.transform = `translateX(${translateX}px)`
  }
}

const checkMobile = () => {
  isMobile.value = window.innerWidth <= 1024
}

const startAutoSlide = () => {
  if (filteredProducts.value.length > 1 && needsNavigation.value) {
    autoSlideInterval.value = setInterval(() => {
      nextSlide()
    }, 3000)
  }
}

const stopAutoSlide = () => {
  if (autoSlideInterval.value) {
    clearInterval(autoSlideInterval.value)
    autoSlideInterval.value = null
  }
}

const handleMouseEnter = () => {
  if (needsNavigation.value) {
    stopAutoSlide()
  }
}

const handleMouseLeave = () => {
  if (needsNavigation.value) {
    startAutoSlide()
  }
}

// Computed property to get the first category or empty string
const firstCategory = computed(() => {
  return categories.value.length > 0 ? categories.value[0] : ''
})

// Watch for categories changes to set default selected category
watch(categories, (newCategories) => {
  if (newCategories.length > 0 && !selectedCategory.value) {
    selectedCategory.value = newCategories[0]
  }
}, { immediate: true })

// Watch for filtered products changes to reset carousel
watch(filteredProducts, () => {
  currentIndex.value = 0
  updateCarousel()
  stopAutoSlide()
  startAutoSlide()
})

// Start auto-sliding when component mounts
onMounted(() => {
  checkMobile()
  window.addEventListener('resize', checkMobile)
  startAutoSlide()
})

// Clean up interval when component unmounts
onUnmounted(() => {
  stopAutoSlide()
  window.removeEventListener('resize', checkMobile)
})
</script>

<style lang="scss" scoped>
@use "sass:color";
@use "@/assets/scss/variables" as *;

.product-carousel {
  padding: $spacing-2xl 0;
  background-color: $neutral-100;
}

.container {
  max-width: $container-max-width;
  margin: 0 auto;
  padding: 0 $container-padding;
}

.carousel-header {
  text-align: center;
  margin-bottom: $spacing-2xl;
}

.header-text {
  max-width: 1000px;
  margin: 0 auto;
}

.badge {
  display: inline-flex;
  align-items: center;
  gap: $spacing-sm;
  color: $neutral-500;
  padding: $spacing-xs $spacing-md;
  font-size: $font-size-sm;
  font-weight: $font-weight-semibold;
  text-transform: uppercase;
  letter-spacing: 2px;
  
  .badge-line {
    width: 2.5rem;
    height: 2px;
    background-color: $neutral-400;
    border-radius: $border-radius-full;
  }
  
  .highlight-number {
    color: $neutral-800;
    padding: 0;
  }
}

.main-title {
  font-size: $font-size-4xl;
  color: $neutral-800;
  margin-bottom: $spacing-md;
  margin-top: $spacing-md;
  font-family: $font-family-lateef;
  font-size: $font-size-7xl;
  font-weight: $font-weight-light;
  line-height: .9;
}

.subtitle {
  font-size: $font-size-xl;
  color: $neutral-700;
  margin-bottom: $spacing-sm;
  line-height: 1.4;
}

.description {
  font-size: $font-size-lg;
  font-weight: $font-weight-medium;
  color: $neutral-600;
  margin-bottom: $spacing-md;
}

.highlight {
  color: $primary-dark;
}

.nav-tabs {
  display: flex;
  justify-content: center;
  gap: $spacing-md;
  margin-bottom: $spacing-2xl;
  flex-wrap: wrap;
}

.nav-tab {
  padding: $spacing-sm $spacing-lg;
  border: none;
  background: none;
  color: $neutral-700;
  font-size: $font-size-base;
  font-weight: $font-weight-medium;
  font-family: $font-family-primary;
  cursor: pointer;
  border-radius: $border-radius-full;
  transition: all $transition-normal;
  
  &:hover {
    color: $neutral-800;
  }
  
  &.active {
    background-color: $primary-dark;
    color: white;
  }
}

.error-state,
.no-products-state {
  text-align: center;
  padding: $spacing-2xl 0;
  
  .retry-button {
    background-color: $primary-dark;
    color: white;
    border: none;
    padding: $spacing-sm $spacing-lg;
    border-radius: $border-radius-md;
    cursor: pointer;
    font-weight: $font-weight-medium;
    transition: background-color $transition-normal;
    
    &:hover {
      background-color: color.adjust($primary-dark, $lightness: -10%);
    }
  }
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.carousel-container {
  position: relative;
  display: flex;
  align-items: center;
  gap: $spacing-lg;
  overflow: hidden;
  max-width: 100%;
  width: 100%;
  padding: 0 $spacing-3xl;
}

.carousel-track {
  display: flex;
  gap: $spacing-lg;
  transition: transform $transition-normal;
  width: 100%;
  
  &.no-navigation {
    justify-content: center;
    transform: none !important;
  }
}

.product-card {
  flex: 1 0 300px;
  background: white;
  border: 1px solid $neutral-300;
  border-radius: $border-radius-xl;
  text-align: center;
  box-shadow: $shadow-sm;
  transition: all $transition-normal;
  position: relative;
  display: flex;
  flex-direction: column;
  cursor: pointer;
  max-height: 400px; /* Add max height for consistent sizing */
  max-width: 350px; /* Add max width for consistent sizing */
}

.product-image {
  position: relative;
  width: 100%;
  aspect-ratio: 1;
  overflow: hidden;
  border-radius: $border-radius-lg;
  display: flex;
  align-items: center;
  justify-content: center;
  
  img {
    width: 100%;
    height: 100%;
    object-fit: contain;
    border-radius: $border-radius-lg;
    transition: transform $transition-normal;
  }
  
  &:hover img {
    transform: scale(1.1);
  }
}

.price-tag {
  position: absolute;
  top: $spacing-md;
  right: $spacing-md;
  background-color: white;
  color: $neutral-700;
  padding: $spacing-xs $spacing-sm;
  border: 1px solid $neutral-300;
  border-radius: $border-radius-full;
  font-size: $font-size-base;
  font-weight: $font-weight-normal;
}

.sold-out-badge {
  position: absolute;
  top: $spacing-md;
  left: $spacing-md;
  background-color: $neutral-500;
  color: white;
  padding: $spacing-xs $spacing-sm;
  border-radius: $border-radius-full;
  font-size: $font-size-sm;
  font-weight: $font-weight-medium;
}

.product-info {
  padding: $spacing-lg;
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
}

.product-name {
  font-size: $font-size-base;
  font-weight: $font-weight-medium;
  color: $neutral-800;
  line-height: 1.4;
  margin-bottom: $spacing-sm;
}

.product-description {
  font-size: $font-size-sm;
  color: $neutral-600;
  line-height: 1.4;
  margin-bottom: $spacing-sm;
}

.product-category {
  font-size: $font-size-xs;
  color: $neutral-500;
  text-transform: uppercase;
  letter-spacing: 1px;
  font-weight: $font-weight-medium;
}

.carousel-fade-left,
.carousel-fade-right {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 80px;
  z-index: 5;
  pointer-events: none;
}

.carousel-fade-left {
  left: 0;
  background: linear-gradient(to right, rgba(255, 255, 255, 1) 0%, rgba(255, 255, 255, 0.8) 50%, rgba(255, 255, 255, 0) 100%);
}

.carousel-fade-right {
  right: 0;
  background: linear-gradient(to left, rgba(255, 255, 255, 1) 0%, rgba(255, 255, 255, 0.8) 50%, rgba(255, 255, 255, 0) 100%);
}

.carousel-arrow {
  position: absolute;
  top: 50%;
  background: white;
  border: 1px solid $neutral-300;
  border-radius: $border-radius-full;
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all $transition-normal;
  z-index: 10;
  
  &:hover {
    background-color: $neutral-100;
    border-color: $neutral-400;
  }
  
  &.left {
    left: $spacing-lg;
    transform: translateY(-50%);
  }
  
  &.right {
    right: $spacing-lg;
    transform: translateY(-50%);
  }
  
  svg {
    width: 20px;
    height: 20px;
    color: $neutral-600;
  }
}

/* Mobile responsive */
@media (max-width: $breakpoint-lg) {
  .product-carousel {
    padding: $spacing-2xl 0;
  }

  .carousel-header {
    margin-bottom: $spacing-xl;
    text-align: center;
  }
  
  .header-text {
    max-width: 1000px;
    margin: 0 auto;
    text-align: center;
  }
  
  .main-title {
    font-size: $font-size-4xl;
    text-align: center;
  }
  
  .subtitle {
    font-size: $font-size-lg;
    text-align: center;
  }
  
  .description {
    font-size: $font-size-base;
    text-align: center;
  }
  
  .badge {
    font-size: $font-size-xs;
  }
  
  .nav-tabs {
    gap: $spacing-sm;
  }
  
  .nav-tab {
    padding: $spacing-xs $spacing-md;
    font-size: $font-size-sm;
  }
  
  .carousel-container {
    padding: 0 $spacing-lg;
    flex-direction: column;
    align-items: center;
  }
  
  .carousel-track {
    justify-content: center;
    width: 100%;
    max-width: 350px;
    margin: 0 auto;
    overflow: visible;
  }
  
  .product-card {
    flex: 0 0 100%;
    max-width: 350px;
    width: 100%;
    display: none;
    
    &:first-child {
      display: block;
    }
  }
  
  .carousel-arrow {
    position: static !important;
    transform: none !important;
    margin: 0 $spacing-sm;
    
    &.left {
      left: auto !important;
      transform: none !important;
    }
    
    &.right {
      right: auto !important;
      transform: none !important;
    }
  }
  
  .carousel-fade-left,
  .carousel-fade-right {
    display: none;
  }
}

@media (max-width: $breakpoint-md) {
  .main-title {
    font-size: $font-size-4xl;
  }

  .carousel-container {
    gap: $spacing-md;
    flex-direction: column;
    align-items: center;
  }
  
  .carousel-track {
    max-width: 320px;
  }
  
  .product-card {
    flex: 0 0 100%;
    max-width: 320px;
    width: 100%;
  }
  
  .carousel-arrow {
    width: 40px;
    height: 40px;
    margin: 0 $spacing-sm;
  }
}

@media (max-width: $breakpoint-sm) {
  .main-title {
    font-size: $font-size-4xl;
  }
  
  .subtitle {
    font-size: $font-size-base;
  }
  
  .description {
    font-size: $font-size-sm;
  }
  
  .carousel-track {
    max-width: 280px;
  }
  
  .product-card {
    flex: 0 0 100%;
    max-width: 280px;
    width: 100%;
  }
  
  .carousel-arrow {
    width: 36px;
    height: 36px;
    margin: 0 $spacing-xs;
  }
}
</style> 