<template>
  <div class="category-page">
    <!-- Header Section - Full Width -->
    <div class="page-header">
      <!-- Background Decoration -->
      <div class="background-decoration">
        <img src="/images/background-decor.svg" alt="Background decoration" class="decor-svg" />
      </div>
      <div class="header-content">
        <div class="header-text">
          <div class="category-label">PRODUCTS</div>
          <h1 class="page-title">{{ category }}</h1>
        </div>
      </div>
    </div>

    <!-- Content Section - With Container Padding -->
    <div class="container">

      <!-- Loading State -->
      <LoadingSpinner v-if="isLoading" message="Loading products..." />

      <!-- Error State -->
      <div v-else-if="hasError" class="error-state">
        <p>Failed to load products. Please try again.</p>
        <button @click="retry" class="retry-button">Retry</button>
      </div>

      <!-- Products Grid -->
      <div v-else-if="filteredProducts.length > 0" class="products-grid">
        <div 
          v-for="product in filteredProducts" 
          :key="product.id" 
          class="product-card"
          @click="navigateToProduct(product)"
        >
          <div class="product-image">
            <img :src="product.imageUrl || '/images/sample-medicine-2.png'" :alt="product.name" />
            <div class="price-tag">$ {{ formatPrice(product.price) }} USD</div>
            <div v-if="product.isSoldOut" class="sold-out-badge">Sold Out</div>
          </div>
          <div class="product-info">
            <h3 class="product-name">{{ product.name }}</h3>
          </div>
        </div>
      </div>

      <!-- No Products State -->
      <div v-else class="no-products-state">
        <p>No products available in this category.</p>
        <div class="category-links">
          <p>Browse other categories:</p>
          <div class="links-grid">
            <NuxtLink 
              v-for="cat in categories" 
              :key="cat"
              :to="`/products/${encodeURIComponent(cat)}`"
              class="category-link"
            >
              {{ cat }}
            </NuxtLink>
          </div>
        </div>
        <NuxtLink to="/products" class="back-link">View All Products</NuxtLink>
      </div>
    </div>


  </div>
</template>

<script setup>
import { useOrganizationState } from '@/composables/useOrganizationState'
import { computed } from 'vue'

// Get route params
const route = useRoute()
const categoryParam = route.params.category

// Decode the category parameter
const category = computed(() => {
  return decodeURIComponent(categoryParam)
})



// Get organization state with caching
const { products, categories, isLoading, hasError, refresh } = useOrganizationState()

// Computed properties
const filteredProducts = computed(() => {
  return products.value.filter(product => product.tag === category.value)
})

// Methods
const formatPrice = (price) => {
  return price.toFixed(2)
}



const retry = () => {
  refresh()
}

const navigateToProduct = (product) => {
  navigateTo(`/products/detail/${product.id}`)
}
</script>

<style lang="scss" scoped>
@use "sass:color";
@use "@/assets/scss/variables" as *;

.category-page {
  padding: 0;
  background-color: $neutral-100;
  min-height: 100vh;
  
  // No horizontal padding on mobile - header should be full width
  @media (max-width: $breakpoint-md) {
    padding-left: 0;
    padding-right: 0;
  }
  
  @media (max-width: $breakpoint-sm) {
    padding-left: 0;
    padding-right: 0;
  }
}

.container {
  margin: 0 auto;
  padding: $spacing-md $spacing-3xl;
  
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

.page-header {
  background-color: $secondary-color;
  padding: $spacing-3xl 0;
  margin-bottom: $spacing-3xl;
  text-align: center;
  position: relative;
  overflow: hidden;
  width: 100vw;
  margin-left: calc(-50vw + 50%);
  margin-right: calc(-50vw + 50%);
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
  font-size: $font-size-8xl;
  font-weight: $font-weight-light;
  color: $neutral-800;
  margin: 0;
  font-family: $font-family-lateef;
  line-height: .9;
}

.loading-state,
.error-state,
.no-products-state {
  text-align: center;
  padding: $spacing-3xl 0;
  max-width: $container-max-width;
  margin-left: auto;
  margin-right: auto;
  
  .spinner {
    width: 40px;
    height: 40px;
    border: 4px solid #f3f3f3;
    border-top: 4px solid #3498db;
    border-radius: 50%;
    animation: spin 1s linear infinite;
    margin: 0 auto 16px;
  }
  
  p {
    color: $neutral-600;
    margin: 0;
  }
  
  .retry-button {
    background-color: $primary-dark;
    color: white;
    border: none;
    padding: $spacing-sm $spacing-lg;
    border-radius: $border-radius-md;
    cursor: pointer;
    font-weight: $font-weight-medium;
    transition: background-color $transition-normal;
    margin-top: $spacing-md;
    
    &:hover {
      background-color: color.adjust($primary-dark, $lightness: -10%);
    }
  }
  
  .back-link {
    display: inline-block;
    color: $primary-dark;
    text-decoration: none;
    font-weight: $font-weight-medium;
    margin-top: $spacing-md;
    
    &:hover {
      text-decoration: underline;
    }
  }
  
  .category-links {
    margin-top: $spacing-lg;
    
    p {
      margin-bottom: $spacing-md;
      color: $neutral-600;
    }
    
    .links-grid {
      display: flex;
      flex-wrap: wrap;
      gap: $spacing-sm;
      justify-content: center;
      margin-bottom: $spacing-lg;
    }
    
    .category-link {
      display: inline-block;
      padding: $spacing-xs $spacing-md;
      background-color: $primary-light;
      color: white;
      text-decoration: none;
      border-radius: $border-radius-full;
      font-size: $font-size-sm;
      font-weight: $font-weight-medium;
      transition: background-color $transition-normal;
      
      &:hover {
        background-color: color.adjust($primary-light, $lightness: -10%);
      }
    }
  }
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: $spacing-xl;
  margin-bottom: $spacing-3xl;
  max-width: $container-max-width;
  margin-left: auto;
  margin-right: auto;
}

.product-card {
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
  
  &:hover {
    box-shadow: $shadow-md;
    transform: translateY(-2px);
  }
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

/* Mobile responsive */
@media (max-width: $breakpoint-md) {
  .page-header {
    width: 100vw;
    margin-left: calc(-50vw + 50%);
    margin-right: calc(-50vw + 50%);
  }
  
  .products-grid {
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
    gap: $spacing-lg;
  }
  
  .page-title {
    font-size: $font-size-4xl;
  }
}

@media (max-width: $breakpoint-sm) {
  .page-header {
    width: 100vw;
    margin-left: calc(-50vw + 50%);
    margin-right: calc(-50vw + 50%);
  }
  
  .products-grid {
    grid-template-columns: 1fr;
  }
  
  .page-title {
    font-size: $font-size-4xl;
  }
}
</style> 