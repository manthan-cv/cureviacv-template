<template>
  <div class="dropdown-content-wrapper">
    <!-- Dynamic Categories Section (Left) -->
    <div class="categories-section">
      <!-- Loading State -->
      <div v-if="isLoading" class="loading-state">
        <span>Loading products...</span>
      </div>
      
      <!-- Categories List -->
      <ul v-else-if="categories.length > 0" class="categories-list">
        <li 
          v-for="category in categories" 
          :key="category"
          class="category-item"
          @click="handleCategoryClick(category)"
        >
          {{ formatCategoryName(category) }}
        </li>
      </ul>
      
      <!-- Empty State -->
      <div v-else class="empty-state">
        <span>No products found.</span>
      </div>
    </div>
    
    <!-- Coming Soon Section (Right) -->
    <div class="coming-soon-section">
      <h3 class="coming-soon-title">Coming Soon!</h3>
      <ul class="coming-soon-list">
        <li v-for="item in comingSoonItems" :key="item" class="coming-soon-item">
          {{ item }}
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup>
defineProps({
  categories: {
    type: Array,
    default: () => []
  },
  isLoading: {
    type: Boolean,
    default: false
  },
  comingSoonItems: {
    type: Array,
    default: () => ['Hormones', 'Mood']
  }
})

const emit = defineEmits(['item-click'])

const formatCategoryName = (category) => {
  return category
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}

const handleCategoryClick = (category) => {
  emit('item-click', { name: formatCategoryName(category), url: `/products/${encodeURIComponent(category)}` })
}
</script>

<style lang="scss" scoped>
@use "@/assets/scss/variables" as *;

.dropdown-content-wrapper {
  display: flex;
  gap: $spacing-md;
  min-width: 400px;
  font-family: $font-family-primary;
}

.categories-section {
  flex: 1;
  padding: $spacing-md;
  
  .loading-state {
    text-align: center;
    color: $neutral-600;
    font-size: $font-size-sm;
    padding: $spacing-md 0;
  }
  
  .categories-list {
    list-style: none;
    margin: 0;
    padding: 0;
    
    .category-item {
      padding: $spacing-sm 0;
      color: $neutral-800;
      font-size: $font-size-base;
      cursor: pointer;
      transition: color $transition-fast;
      border-bottom: 1px solid transparent;
      
      &:last-child {
        border-bottom: none;
      }
      
      &:hover {
        color: $primary-color;
      }
    }
  }
  
  .empty-state {
    text-align: center;
    color: $neutral-600;
    font-size: $font-size-sm;
    padding: $spacing-md 0;
  }
}

.coming-soon-section {
  flex: 1;
  border: 1px solid $primary-color;
  border-radius: $border-radius-lg;
  padding: $spacing-md;
  background-color: $secondary-color;
  
  .coming-soon-title {
    color: $primary-color;
    font-weight: $font-weight-semibold;
    font-size: $font-size-lg;
    margin: 0 0 $spacing-md 0;
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }
  
  .coming-soon-list {
    list-style: none;
    margin: 0;
    padding: 0;
    
    .coming-soon-item {
      padding: $spacing-sm 0;
      color: $neutral-600;
      font-size: $font-size-base;
    }
  }
}
</style> 