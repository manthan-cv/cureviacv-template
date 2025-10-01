<template>
  <div class="dropdown-grid">
    <!-- Empty State Section -->
    <div class="dropdown-section empty-state">
      <div class="empty-content">
        <span>{{ emptyMessage || 'No items found.' }}</span>
      </div>
    </div>
    
    <!-- Coming Soon Section -->
    <div class="dropdown-section coming-soon">
      <h3 class="coming-soon-title">{{ comingSoonTitle || 'Coming Soon!' }}</h3>
      <ul class="coming-soon-list">
        <li v-for="item in comingSoonItems" :key="item">{{ item }}</li>
      </ul>
    </div>
  </div>
</template>

<script setup>
defineProps({
  emptyMessage: {
    type: String,
    default: 'No items found.'
  },
  comingSoonTitle: {
    type: String,
    default: 'Coming Soon!'
  },
  comingSoonItems: {
    type: Array,
    default: () => ['Hormones', 'Mood']
  }
})
</script>

<style lang="scss" scoped>
@use "@/assets/scss/variables" as *;

.dropdown-grid {
  display: flex;
  gap: $spacing-md;
  font-family: $font-family-primary;
  min-width: 400px;
  border-radius: $border-radius-2xl;
  overflow: hidden;
}

.dropdown-section {
  flex: 1;
}

.empty-state {
  .empty-content {
    background-color: $neutral-200;
    padding: $spacing-xl $spacing-md;
    border-radius: $border-radius-xl;
    text-align: center;
    color: $neutral-600;
    font-size: $font-size-sm;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
  }
}

.coming-soon {
  border: 1px solid $primary-color;
  border-radius: $border-radius-xl;
  padding: $spacing-md;
  
  .coming-soon-title {
    color: $primary-color;
    font-weight: $font-weight-semibold;
    font-size: $font-size-base;
    margin: 0 0 $spacing-md 0;
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }
  
  .coming-soon-list {
    list-style: none;
    margin: 0;
    padding: 0;
    
    li {
      padding: $spacing-sm 0;
      color: $neutral-800;
      font-size: $font-size-sm;
      border-bottom: 1px solid $neutral-200;
      
      &:last-child {
        border-bottom: none;
      }
      
      &:hover {
        color: $primary-color;
        cursor: pointer;
      }
    }
  }
}
</style> 