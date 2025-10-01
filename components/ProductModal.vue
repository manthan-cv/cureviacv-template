<template>
  <div v-if="isVisible" class="modal-overlay" @click="closeModal">
    <div class="modal-content" @click.stop>
      <!-- Close Button -->
      <button class="close-button" @click="closeModal">
        <Icon name="heroicons:x-mark" />
      </button>
      
      <!-- Product Image -->
      <div class="product-image-container">
        <img 
          :src="product?.imageUrl || '/images/sample-medicine-2.png'" 
          :alt="product?.name" 
          class="product-image"
        />
      </div>
      
      <!-- Product Details -->
      <div class="product-details">
        <h2 class="product-title">{{ product?.name }}</h2>
        
        <div class="product-description">
          <div v-if="product?.description" v-html="formatDescription(product.description)"></div>
          <div v-else>
            <p>Want the benefits of Semaglutide without the injections? Compounded Semaglutide Oral Dissolving Tablets (ODT) offer the same clinically proven weight loss results in an easy-to-take, needle-free option. These sublingual tablets dissolve quickly under your tongue, making them a hassle-free alternative for those who prefer not to take injections.</p>
          </div>
        </div>
        
        <div class="product-price">
          <span class="price-label">You Pay</span>
          <span class="price-amount">$ {{ formatPrice(product?.price) }} USD</span>
        </div>
        
        <button class="cta-button" @click="handleQualifyClick">
          See if I Qualify
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { watch } from 'vue'

const props = defineProps({
  isVisible: {
    type: Boolean,
    default: false
  },
  product: {
    type: Object,
    default: null
  }
})

const emit = defineEmits(['close', 'qualify'])

const closeModal = () => {
  emit('close')
}

const handleQualifyClick = () => {
  emit('qualify', props.product)
}

const formatPrice = (price) => {
  if (!price) return '0.00'
  return price.toFixed(2)
}

const formatDescription = (description) => {
  if (!description) return ''
  return description.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
}

// Prevent background scrolling when modal is open
watch(() => props.isVisible, (isVisible) => {
  if (isVisible) {
    document.body.style.overflow = 'hidden'
  } else {
    document.body.style.overflow = ''
  }
})

// Clean up on component unmount
onUnmounted(() => {
  document.body.style.overflow = ''
})
</script>

<style lang="scss" scoped>
@use "sass:color";
@use "@/assets/scss/variables" as *;

.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: $spacing-lg;
}

.modal-content {
  background: white;
  max-width: 500px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  position: relative;
  box-shadow: $shadow-xl;
  border: 1px solid $primary-light;
  border-radius: $border-radius-7xl;
}

.close-button {
  position: absolute;
  top: $spacing-xl;
  right: $spacing-xl;
  background: $primary-light;
  border: none;
  cursor: pointer;
  width: 30px;
  height: 30px;
  border-radius: $border-radius-full;
  transition: background-color $transition-normal;
  font-size: $font-size-2xl;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: center;
  
  &:hover {
    background-color: color.adjust($primary-light, $lightness: -10%);
  }
  
  svg {
    width: 32px;
    height: 32px;
    color: white;
  }
}

.product-image-container {
  text-align: center;
  padding: $spacing-xl $spacing-xl 0;
  display: flex;
  align-items: center;
  justify-content: center;
  
  .product-image {
    width: 200px;
    height: 200px;
    object-fit: contain;
    border-radius: $border-radius-lg;
    display: block;
    margin: 0 auto;
  }
}

.product-details {
  padding: $spacing-xl;
  text-align: left;
}

.product-title {
  font-size: $font-size-4xl;
  font-weight: $font-weight-light;
  margin-bottom: $spacing-sm;
  color: $neutral-800;
  line-height: .9;
  font-family: $font-family-lateef;
}



.product-description {
  margin-bottom: $spacing-xl;
  
  div {
    font-size: $font-size-base;
    color: $neutral-600;
    line-height: 1.6;
    text-align: left;
    margin-bottom: $spacing-sm;
    
    &:last-child {
      margin-bottom: 0;
    }
  }
  
  p {
    font-size: $font-size-base;
    color: $neutral-600;
    line-height: 1.6;
    text-align: left;
    margin-bottom: $spacing-sm;
  }
  
  strong {
    font-weight: $font-weight-semibold;
    color: $neutral-800;
  }
  
  br {
    margin-bottom: $spacing-xs;
  }
}

.product-price {
  margin-bottom: $spacing-sm;
  text-align: left;
  
  .price-label {
    display: block;
    font-size: $font-size-base;
    color: $neutral-600;
    margin-bottom: 0;
  }
  
  .price-amount {
    display: block;
    font-size: $font-size-2xl;
    font-weight: $font-weight-bold;
    color: $neutral-800;
  }
}

.cta-button {
  width: 100%;
  background-color: $primary-color;
  color: white;
  border: none;
  font-family: $font-family-primary;
  padding: $spacing-md;
  border-radius: $border-radius-full;
  font-size: $font-size-lg;
  font-weight: $font-weight-semibold;
  cursor: pointer;
  transition: background-color $transition-normal;
  
  &:hover {
    background-color: color.adjust($primary-dark, $lightness: -10%);
  }
}

/* Mobile responsive */
@media (max-width: $breakpoint-md) {
  .modal-content {
    max-width: 100%;
    margin: $spacing-md;
  }
  
  .product-image-container {
    padding: $spacing-lg $spacing-lg 0;
    display: flex;
    align-items: center;
    justify-content: center;
    
    .product-image {
      width: 150px;
      height: 150px;
      display: block;
      margin: 0 auto;
    }
  }
  
  .product-details {
    padding: $spacing-lg;
  }
  
  .product-title {
    font-size: $font-size-xl;
  }
  
  .product-subtitle {
    font-size: $font-size-base;
  }
}
</style> 