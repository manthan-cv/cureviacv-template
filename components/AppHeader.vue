<template>
  <header class="header" :class="{ 'with-border': !isHomePage, 'animate-in': isInView }" ref="headerSection">
    <div class="header-content">
      <a href="/" class="logo">
        <img src="/images/LOGO.png" alt="Logo" />
      </a>
      
      <!-- Mobile Hamburger Menu Button -->
      <button 
        class="hamburger-menu" 
        :class="{ 'active': isMobileMenuOpen }"
        @click="toggleMobileMenu"
        aria-label="Toggle navigation menu"
      >
        <span class="hamburger-line"></span>
        <span class="hamburger-line"></span>
        <span class="hamburger-line"></span>
      </button>
      
      <!-- Desktop Navigation -->
      <nav class="nav desktop-nav">
        <ul class="nav-list">
          <li><a href="/" class="nav-link" :class="{ active: isHomePage }">Home</a></li>
          <li>
            <BaseDropdown>
              <template #trigger>
                <a href="#" class="nav-link" :class="{ active: isProductsPage }">
                  Products
                  <Icon name="heroicons:chevron-down" class="chevron" />
                </a>
              </template>
              <template #content>
                <DropdownContent 
                  :categories="categories" 
                  :is-loading="isLoading"
                  @item-click="handleProductClick"
                />
              </template>
            </BaseDropdown>
          </li>
          <li><a href="/about-us" class="nav-link" :class="{ active: isAboutPage }">About</a></li>
          <li><a href="/contact" class="nav-link" :class="{ active: isContactPage }">Contact</a></li>
        </ul>
      </nav>
      
      <!-- Desktop CTA -->
      <div class="cta desktop-cta">
        <BaseButton variant="primary" @click="scrollToProducts">Get Started</BaseButton>
      </div>
    </div>
  </header>
  
  <!-- Mobile Navigation Overlay - Moved outside header for proper full-screen coverage -->
  <div class="mobile-nav-overlay" :class="{ 'active': isMobileMenuOpen }">
    <nav class="mobile-nav">
      <!-- Close Button -->
      <button class="mobile-close-btn" @click="closeMobileMenu" aria-label="Close navigation">
        <Icon name="heroicons:x-mark" class="close-icon" />
      </button>
      
      <ul class="mobile-nav-list">
        <li>
          <a 
            href="/" 
            class="mobile-nav-link" 
            :class="{ active: isHomePage }"
            @click="closeMobileMenu"
          >
            Home
          </a>
        </li>
        <li class="mobile-products-item">
          <div class="mobile-products-header" @click="toggleMobileProducts">
            <span class="mobile-nav-link" :class="{ active: isProductsPage }">
              Products
            </span>
            <Icon 
              name="heroicons:chevron-down" 
              class="mobile-chevron"
              :class="{ 'rotated': isMobileProductsOpen }"
            />
          </div>
          
          <div class="mobile-products-dropdown" :class="{ 'open': isMobileProductsOpen }">
            <div v-if="isLoading" class="mobile-loading">
              Loading...
            </div>
            <div v-else-if="categories && categories.length > 0" class="mobile-categories">
              <a 
                v-for="category in categories" 
                :key="category"
                :href="`/products/${encodeURIComponent(category)}`"
                class="mobile-category-link"
                @click="handleMobileProductClick(category)"
              >
                {{ category }}
              </a>
            </div>
            <div v-else class="mobile-no-categories">
              No products available
            </div>
          </div>
        </li>
        <li>
          <a 
            href="/about-us" 
            class="mobile-nav-link" 
            :class="{ active: isAboutPage }"
            @click="closeMobileMenu"
          >
            About
          </a>
        </li>
        <li>
          <a 
            href="/contact" 
            class="mobile-nav-link" 
            :class="{ active: isContactPage }"
            @click="closeMobileMenu"
          >
            Contact
          </a>
        </li>
      </ul>
      
      <!-- Mobile CTA -->
      <div class="mobile-cta">
        <BaseButton variant="primary" size="large" @click="handleMobileGetStarted">
          Get Started
        </BaseButton>
      </div>
    </nav>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Icon } from '#components'
import { navigateTo } from '#app'
import BaseButton from './BaseButton.vue'
import BaseDropdown from './BaseDropdown.vue'
import DropdownContent from './DropdownContent.vue'
import { useOrganizationState } from '@/composables/useOrganizationState'
import { useAnimationOnce } from '@/composables/useAnimationOnce'
import { useQualifyClick } from '@/composables/useQualifyClick'

const route = useRoute()
const router = useRouter()
const isHomePage = computed(() => route.path === '/')
const isAboutPage = computed(() => route.path === '/about-us')
const isContactPage = computed(() => route.path === '/contact')
const isProductsPage = computed(() => route.path.startsWith('/products'))

// Animation state
const { isInView, elementRef: headerSection } = useAnimationOnce()

// Fallback to ensure header is visible
onMounted(() => {
  // Ensure header is visible after a reasonable timeout
  setTimeout(() => {
    if (!isInView.value) {
      isInView.value = true
    }
  }, 1000)
})

// Mobile menu state
const isMobileMenuOpen = ref(false)
const isMobileProductsOpen = ref(false)

// Get organization state for product categories
const { categories, isLoading } = useOrganizationState()

const handleProductClick = (item) => {
  if (item.url) {
    navigateTo(item.url)
  }
}

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
  // Prevent body scroll when mobile menu is open
  if (isMobileMenuOpen.value) {
    document.body.style.overflow = 'hidden'
  } else {
    document.body.style.overflow = ''
  }
}

const closeMobileMenu = () => {
  isMobileMenuOpen.value = false
  isMobileProductsOpen.value = false
  document.body.style.overflow = ''
}

const toggleMobileProducts = () => {
  isMobileProductsOpen.value = !isMobileProductsOpen.value
}

const handleMobileProductClick = (category) => {
  closeMobileMenu()
  router.push(`/products/${encodeURIComponent(category)}`)
}

const { handleDefaultQualifyClick, scrollToProducts: centralizedScrollToProducts } = useQualifyClick()

const handleMobileGetStarted = () => {
  closeMobileMenu()
  scrollToProducts()
}

const scrollToProducts = () => {
  // Use the centralized qualify logic
  handleDefaultQualifyClick()
}
</script>

<style lang="scss" scoped>
@use "@/assets/scss/variables" as *;

.header {
  background-color: $neutral-100;
  padding: $spacing-md 0;
  position: sticky;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  font-family: $font-family-primary;
  opacity: 0;
  transform: translateY(-20px);
  transition: all 0.6s ease-out;
  overflow: visible;
  
  &.with-border {
    border-bottom: 1px solid $neutral-300;
  }
  
  &.animate-in {
    opacity: 1;
    transform: translateY(0);
  }
  
  // Ensure header is always visible on mobile
  @media (max-width: $breakpoint-lg) {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

.header-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  max-width: $container-max-width;
  margin: 0 auto;
  padding: 0 $spacing-lg;
  width: 100%;
  box-sizing: border-box;
}

.logo {
  text-decoration: none;
  display: flex;
  align-items: center;
  
  img {
    height: 30px;
    width: auto;
  }
}

// Hamburger Menu Button
.hamburger-menu {
  display: none;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  width: 20px;
  height: 20px;
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;
  z-index: 101;
  position: relative;
  
  .hamburger-line {
    position: absolute;
    width: 100%;
    height: 2px;
    background-color: $neutral-800;
    border-radius: 1px;
    transition: all 0.3s ease;
    transform-origin: center;
    
    &:nth-child(1) {
      top: 0;
    }
    
    &:nth-child(2) {
      top: 50%;
      transform: translateY(-50%);
    }
    
    &:nth-child(3) {
      bottom: 0;
    }
  }
  
  &.active {
    .hamburger-line {
      &:nth-child(1) {
        transform: rotate(45deg);
        top: 50%;
        margin-top: -1.5px;
      }
      
      &:nth-child(2) {
        opacity: 0;
      }
      
      &:nth-child(3) {
        transform: rotate(-45deg);
        top: 50%;
        margin-top: -1.5px;
      }
    }
  }
}

// Desktop Navigation
.desktop-nav {
  display: block;
}

.nav-list {
  display: flex;
  list-style: none;
  margin: 0;
  padding: 0;
  gap: $spacing-xl;
  align-items: center;
}

.nav-link {
  color: $neutral-800;
  text-decoration: none;
  font-weight: $font-weight-normal;
  font-size: $font-size-lg;
  transition: color $transition-normal;
  display: flex;
  align-items: center;
  gap: $spacing-xs;
  
  &:hover {
    color: $primary-color;
  }
  
  &.active {
    color: $primary-color;
    font-weight: $font-weight-semibold;
  }
  
  .chevron {
    width: 16px;
    height: 16px;
    transition: transform $transition-normal;
  }
}

// Desktop CTA
.desktop-cta {
  display: block;
}

// Mobile Navigation Overlay
.mobile-nav-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.7);
  z-index: 9999; // Very high z-index to ensure it's above all content
  opacity: 0;
  visibility: hidden;
  transition: all 0.3s ease;
  pointer-events: none;
  
  &.active {
    opacity: 1;
    visibility: visible;
    pointer-events: auto;
  }
}

.mobile-nav {
  position: fixed;
  top: 0;
  right: -100%;
  width: 300px;
  height: 100vh;
  background-color: $neutral-100;
  padding: $spacing-2xl;
  transition: right 0.3s ease;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  z-index: 10000; // Higher than backdrop
  
  .mobile-nav-overlay.active & {
    right: 0;
  }
}

.mobile-close-btn {
  position: absolute;
  top: $spacing-lg;
  right: $spacing-lg;
  background: none;
  border: none;
  cursor: pointer;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  transition: background-color $transition-normal;
  z-index: 10001;
  display: flex;
  align-items: center;
  justify-content: center;
  
  &:hover {
    background-color: $neutral-200;
  }
  
  .close-icon {
    width: 20px;
    height: 20px;
    color: $neutral-600;
  }
}

.mobile-nav-list {
  list-style: none;
  margin: 0;
  padding: 0;
  width: 100%;
  margin-top: $spacing-3xl;
}

.mobile-nav-link {
  display: block;
  color: $neutral-800;
  text-decoration: none;
  font-weight: $font-weight-normal;
  font-size: $font-size-lg;
  padding: $spacing-md 0;
  border-bottom: 1px solid $neutral-200;
  transition: color $transition-normal;
  
  &:hover {
    color: $primary-color;
  }
  
  &.active {
    color: $primary-color;
    font-weight: $font-weight-semibold;
  }
}

.mobile-cta {
  margin-top: auto;
  padding-top: $spacing-2xl;
  width: 100%;
}

// Mobile Products Dropdown
.mobile-products-item {
  width: 100%;
}

.mobile-products-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  cursor: pointer;
  padding: $spacing-md 0;
  border-bottom: 1px solid $neutral-200;
  
  .mobile-nav-link {
    border-bottom: none;
    padding: 0;
    margin: 0;
  }
  
  .mobile-chevron {
    width: 16px;
    height: 16px;
    color: $neutral-600;
    transition: transform 0.3s ease;
    
    &.rotated {
      transform: rotate(180deg);
    }
  }
}

.mobile-products-dropdown {
  max-height: 0;
  overflow: hidden;
  transition: max-height 0.3s ease;
  border-bottom: 1px solid $neutral-200;
  
  &.open {
    max-height: 300px;
  }
}



.mobile-categories {
  padding: $spacing-sm 0;
}

.mobile-category-link {
  display: block;
  color: $neutral-600;
  text-decoration: none;
  font-size: $font-size-base;
  padding: $spacing-sm $spacing-md;
  border-radius: $border-radius-md;
  transition: all 0.2s ease;
  
  &:hover {
    background-color: $neutral-100;
    color: $primary-color;
  }
}

.mobile-loading,
.mobile-no-categories {
  padding: $spacing-sm $spacing-md;
  color: $neutral-500;
  font-size: $font-size-sm;
  font-style: italic;
}

// Responsive Design
@media (max-width: $breakpoint-lg) {
  .desktop-nav,
  .desktop-cta {
    display: none;
  }
  
  .hamburger-menu {
    display: flex;
  }
}

@media (max-width: $breakpoint-md) {
  .header-content {
    padding: 0 $spacing-md;
  }
  
  .logo img {
    height: 28px;
  }
  
  .hamburger-menu {
    width: 28px;
    height: 22px;
  }
}

@media (max-width: $breakpoint-sm) {
  .mobile-nav {
    width: 280px;
    padding: $spacing-xl;
  }
  
  .mobile-nav-link {
    font-size: $font-size-base;
    padding: $spacing-sm 0;
  }
}
</style>
