<template>
  <div class="product-detail-page">
    <div class="container">
      <!-- Loading State -->
      <LoadingSpinner v-if="isLoading" message="Loading product details..." />

      <!-- Error State -->
      <div v-else-if="hasError" class="error-state">
        <p>Failed to load product details. Please try again.</p>
        <button @click="retry" class="retry-button">Retry</button>
      </div>

      <!-- Product Detail Content -->
      <div v-else-if="product" class="product-detail-content">
        <!-- Product Image Section -->
        <div class="product-image-section">
          <div class="product-image-container">
            <img 
              :src="product.imageUrl || '/images/sample-medicine-2.png'" 
              :alt="product.name" 
              class="product-image"
            />
            <!-- Sold Out Badge -->
            <div v-if="product.isSoldOut" class="sold-out-badge">
              <span class="sold-out-text">{{ product.soldOutListText || 'Sold Out' }}</span>
            </div>
          </div>
        </div>

        <!-- Product Details Section -->
        <div class="product-details-section">
          <!-- Product Header -->
          <div class="product-header">
            <h1 class="product-title">{{ product.name }}</h1>
            <div v-if="product.tag" class="category-badge">
              <span class="category-text">{{ formatCategoryName(product.tag) }}</span>
            </div>
          </div>

          <!-- Product Description -->
          <div v-if="product.description" class="product-description">
            <div v-html="formatDescription(product.description)"></div>
          </div>

          <!-- Product Price -->
          <div class="product-price">
            <span class="price-label">Price</span>
            <span class="price-amount">$ {{ formatPrice(product.price) }} USD</span>
          </div>

          <!-- Product Actions -->
          <div class="product-actions">
            <button 
              v-if="!product.isSoldOut" 
              class="qualify-button" 
              @click="handleQualifyClick"
            >
              See if I Qualify
            </button>
            <button 
              v-else 
              class="sold-out-button" 
              disabled
            >
              Currently Unavailable
            </button>
          </div>
        </div>
      </div>

      <!-- More Products Section -->
      <div v-if="product && shouldShowMoreProducts" class="more-products-section">
        <div class="section-header">
          <h2 class="section-title">More products</h2>
          <NuxtLink to="/products" class="browse-all-button">
            Browse all products
          </NuxtLink>
        </div>
        
        <div class="products-grid">
          <div 
            v-for="relatedProduct in relatedProducts" 
            :key="relatedProduct.id" 
            class="product-card"
            @click="navigateToProduct(relatedProduct)"
          >
            <div class="product-image">
              <img :src="relatedProduct.imageUrl || '/images/sample-medicine-2.png'" :alt="relatedProduct.name" />
              <div class="price-tag">$ {{ formatPrice(relatedProduct.price) }} USD</div>
              <div v-if="relatedProduct.isSoldOut" class="sold-out-badge">Sold Out</div>
            </div>
            <div class="product-info">
              <h3 class="product-name">{{ relatedProduct.name }}</h3>
            </div>
          </div>
        </div>
      </div>

      <!-- No Product Found -->
      <div v-else class="no-product-state">
        <p>Product not found.</p>
        <NuxtLink to="/products" class="back-link">Back to Products</NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useOrganizationState } from '@/composables/useOrganizationState'
import { useQualifyClick } from '@/composables/useQualifyClick'

// Get route params
const route = useRoute()
const productId = route.params.id

// Get organization state
const { products, isLoading, hasError, refresh } = useOrganizationState()

// Find the specific product
const product = computed(() => {
  return products.value.find(p => p.id === productId)
})

// Get related products (same category first, then random category)
const relatedProducts = computed(() => {
  if (!products.value.length || !product.value) return []
  
  const currentProduct = product.value
  const otherProducts = products.value.filter(p => p.id !== productId)
  
  // First, try to get products from the same category
  const sameCategoryProducts = otherProducts.filter(p => p.tag === currentProduct.tag)
  
  if (sameCategoryProducts.length > 0) {
    // If we have products from same category, return all of them
    return sameCategoryProducts
  } else {
    // If no products from same category, get products from a random category
    const categories = [...new Set(otherProducts.map(p => p.tag).filter(Boolean))]
    if (categories.length === 0) return []
    
    const randomCategory = categories[Math.floor(Math.random() * categories.length)]
    const randomCategoryProducts = otherProducts.filter(p => p.tag === randomCategory)
    
    return randomCategoryProducts
  }
})

// Check if we should show the more products section
const shouldShowMoreProducts = computed(() => {
  return relatedProducts.value.length > 0
})

// Methods
const formatPrice = (price) => {
  if (!price) return '0.00'
  return price.toFixed(2)
}

const formatDescription = (description) => {
  if (!description) return ''
  return description.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
}

const formatCategoryName = (category) => {
  return category
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}

// Use centralized qualify click logic
const { handleProductQualifyClick, handleSeeIfQualifyClick } = useQualifyClick()

const handleQualifyClick = () => {
  if (product.value) {
    handleSeeIfQualifyClick(product.value)
  } else {
    handleSeeIfQualifyClick()
  }
}

const retry = () => {
  refresh()
}

const navigateToProduct = (product) => {
  if (product?.id) {
    navigateTo(`/products/detail/${product.id}`)
  }
}
</script>

<style lang="scss" scoped>
@use "sass:color";
@use "@/assets/scss/variables" as *;

.product-detail-page {
  background-color: $neutral-100;
  min-height: 100vh;
  padding: $spacing-3xl 0;
}

.container {
  max-width: $container-max-width;
  margin: 0 auto;
  padding: 0 $container-padding;
}

.loading-state,
.error-state,
.no-product-state {
  text-align: center;
  padding: $spacing-4xl 0;
  
  .spinner {
    width: 40px;
    height: 40px;
    border: 4px solid $neutral-300;
    border-top: 4px solid $primary-color;
    border-radius: 50%;
    animation: spin 1s linear infinite;
    margin: 0 auto 16px;
  }
  
  p {
    color: $neutral-600;
    margin: 0 0 $spacing-md 0;
    font-size: $font-size-lg;
  }
  
  .retry-button {
    background-color: $primary-dark;
    color: white;
    border: none;
    padding: $spacing-sm $spacing-lg;
    border-radius: $border-radius-full;
    cursor: pointer;
    font-weight: $font-weight-medium;
    transition: background-color $transition-normal;
    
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
}

.product-detail-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-template-rows: auto auto;
  background: white;
  border-radius: $border-radius-2xl;
  overflow: hidden;
  border: 1px solid $neutral-300;
}

.product-image-section {
  padding: $spacing-3xl;
  background: $secondary-color;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  height: 100%;
}

.product-image-container {
  position: relative;
  width: 100%;
  max-width: 600px;
  aspect-ratio: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: auto;
}

.product-image {
  width: 100%;
  height: 100%;
  object-fit: contain;
  border-radius: $border-radius-xl;
}



.sold-out-badge {
  position: absolute;
  top: $spacing-md;
  right: $spacing-md;
  background: $neutral-500;
  color: white;
  padding: $spacing-xs $spacing-sm;
  border-radius: $border-radius-full;
  font-size: $font-size-xs;
  font-weight: $font-weight-medium;
}



.product-details-section {
  padding: $spacing-3xl;
  display: flex;
  flex-direction: column;
}

.product-header {
  .product-title {
    font-size: $font-size-6xl;
    font-weight: $font-weight-light;
    color: $neutral-800;
    margin: 0;
    line-height: 1.2;
    font-family: $font-family-lateef;
  }
  
  .category-badge {
    background: $secondary-color;
    border: 1px solid $neutral-300;
    text-wrap: nowrap;
    color: $neutral-800;
    padding: $spacing-xs $spacing-sm;
    border-radius: $border-radius-full;
    font-size: $font-size-sm;
    font-weight: $font-weight-medium;
    display: inline-block;
    margin-bottom: $spacing-md;
  }
  
  .product-subtitle {
    font-size: $font-size-lg;
    color: $neutral-600;
    line-height: 1.5;
  }
}

.product-description {
  color: $neutral-700;
  line-height: 1.6;
  font-size: $font-size-base;
  margin-bottom: $spacing-md;
  
  :deep(p) {
    margin-bottom: $spacing-sm;
    
    &:last-child {
      margin-bottom: 0;
    }
  }
  
  :deep(strong) {
    font-weight: $font-weight-semibold;
    color: $neutral-800;
  }
}

.product-price {
  display: flex;
  flex-direction: column;
  gap: $spacing-xs;
  margin-top: $spacing-md;
  margin-bottom: $spacing-md;
  
  .price-label {
    font-size: $font-size-sm;
    color: $neutral-600;
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }
  
  .price-amount {
    font-size: $font-size-2xl;
    font-weight: $font-weight-bold;
    color: $neutral-800;
  }
}

.product-info-grid {
  display: flex;
  flex-direction: column;
  gap: $spacing-lg;
}

.info-section {
  .section-title {
    font-size: $font-size-lg;
    font-weight: $font-weight-semibold;
    color: $neutral-800;
    margin: 0 0 $spacing-sm 0;
  }
}

.price-info {
  display: flex;
  flex-direction: column;
  gap: $spacing-sm;
}

.price-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: $spacing-sm 0;
  border-bottom: 1px solid $neutral-200;
  
  &:last-child {
    border-bottom: none;
  }
  
  &.discount {
    color: $success-color;
    font-weight: $font-weight-semibold;
  }
}

.price-label {
  font-size: $font-size-sm;
  color: $neutral-600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.price-amount {
  font-size: $font-size-xl;
  font-weight: $font-weight-bold;
  color: $neutral-800;
}

.price-unit {
  font-size: $font-size-base;
  color: $neutral-700;
}

.discount-amount {
  font-size: $font-size-lg;
  font-weight: $font-weight-semibold;
  color: $success-color;
}

.product-contents {
  display: flex;
  flex-direction: column;
  gap: $spacing-md;
}

.content-item {
  padding: $spacing-md;
  background: $neutral-100;
  border-radius: $border-radius-lg;
  border: 1px solid $neutral-200;
}

.item-name {
  font-size: $font-size-base;
  font-weight: $font-weight-medium;
  color: $neutral-800;
  display: block;
  margin-bottom: $spacing-xs;
}

.item-categories {
  display: flex;
  flex-wrap: wrap;
  gap: $spacing-xs;
}

.category-tag {
  background: $primary-light;
  color: $primary-dark;
  padding: $spacing-xs $spacing-sm;
  border-radius: $border-radius-full;
  font-size: $font-size-xs;
  font-weight: $font-weight-medium;
}

.product-id {
  font-family: $font-family-mono;
  font-size: $font-size-sm;
  color: $neutral-600;
  background: $neutral-100;
  padding: $spacing-sm;
  border-radius: $border-radius-md;
  border: 1px solid $neutral-200;
}

.sold-out-message {
  padding: $spacing-lg;
  background: $neutral-100;
  border-radius: $border-radius-lg;
  border: 1px solid $neutral-300;
  
  p {
    color: $neutral-600;
    margin: 0;
    font-size: $font-size-base;
  }
}

.product-actions {
  margin-top: auto;
  
  .qualify-button {
    width: 100%;
    background-color: $primary-color;
    font-family: $font-family-primary;
    color: white;
    border: none;
    padding: $spacing-md $spacing-lg;
    border-radius: $border-radius-full;
    font-size: $font-size-lg;
    font-weight: $font-weight-semibold;
    cursor: pointer;
    transition: background-color $transition-normal;
    
    &:hover {
      background-color: color.adjust($primary-dark, $lightness: -10%);
    }
  }
  
  .sold-out-button {
    width: 100%;
    background-color: $neutral-400;
    color: $neutral-600;
    border: none;
    padding: $spacing-lg $spacing-xl;
    border-radius: $border-radius-full;
    font-size: $font-size-lg;
    font-weight: $font-weight-semibold;
    cursor: not-allowed;
  }
}

.more-products-section {
  padding: $spacing-4xl 0;
  background: white;
  border-top: 1px solid $neutral-200;
  
  .section-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: $spacing-md;
    
    .section-title {
      font-size: $font-size-5xl;
      font-weight: $font-weight-light;
      font-family: $font-family-lateef;
      color: $neutral-800;
      margin: 0;
    }
    
    .browse-all-button {
      background-color: $primary-color;
      color: white;
      text-decoration: none;
      padding: $spacing-sm $spacing-lg;
      border-radius: $border-radius-full;
      font-weight: $font-weight-medium;
      transition: background-color $transition-normal;
      
      &:hover {
        background-color: color.adjust($primary-color, $lightness: -10%);
      }
    }
  }
  
  .products-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 350px));
    gap: $spacing-xl;
    justify-content: start;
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
    max-height: 400px; /* Add max height for consistent sizing */
    width: 100%; /* Allow cards to fill their grid cell */
    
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
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

/* Mobile responsive */
@media (max-width: $breakpoint-lg) {
  .product-detail-content {
    grid-template-columns: 1fr;
    grid-template-rows: auto auto;
    gap: $spacing-xl;
  }
  
  .product-image-section,
  .product-details-section {
    padding: $spacing-xl;
  }
  
  .product-image-container {
    max-width: 400px;
  }
}

@media (max-width: $breakpoint-md) {
  .product-detail-page {
    padding: $spacing-2xl 0;
  }
  
  .product-header .product-title {
    font-size: $font-size-3xl;
  }
  
  .price-amount {
    font-size: $font-size-lg;
  }
  
  .more-products-section {
    .products-grid {
      grid-template-columns: repeat(auto-fit, minmax(280px, 320px));
      gap: $spacing-lg;
    }
  }
}

@media (max-width: $breakpoint-sm) {
  .container {
    padding: 0 $spacing-md;
  }
  
  .product-image-section,
  .product-details-section {
    padding: $spacing-lg;
  }
  
  .product-header .product-title {
    font-size: $font-size-2xl;
  }
  
  .more-products-section {
    .products-grid {
      grid-template-columns: 1fr;
      gap: $spacing-lg;
    }
    
    .product-card {
      max-width: 100%;
    }
  }
}
</style> 