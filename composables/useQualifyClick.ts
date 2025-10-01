import { useOrganizationState } from './useOrganizationState'
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'

// Type definitions
interface Product {
  id: string
  name?: string
  price?: number
  isSoldOut?: boolean
  [key: string]: any
}

interface UseQualifyClickReturn {
  handleQualifyClick: (product?: Product | null) => void
  handleProductQualifyClick: (product: Product) => void
  handleDefaultQualifyClick: () => void
  handleSeeIfQualifyClick: (product?: Product | null) => void
  scrollToProducts: (navigateToHomeFirst?: boolean) => Promise<void>
  scrollToProductCarousel: () => void
}

/**
 * Centralized logic for handling qualify button clicks
 * Supports different scenarios:
 * 1. With specific product - navigates to questionnaire for that product
 * 2. With default product bundle - navigates to questionnaire for default product
 * 3. Fallback - scrolls to products section
 * 
 * Used by: "Get Started", "Qualify Now", and "See If You Qualify" buttons
 */
export const useQualifyClick = (): UseQualifyClickReturn => {
  // Get organization state with caching
  const { organizationData } = useOrganizationState()

  // Get route and router information at composable level
  const route = useRoute()
  const router = useRouter()
  const isHomePage = computed(() => route.path === '/')

  /**
   * Scrolls to the product carousel specifically
   */
  const scrollToProductCarousel = (): void => {
    // Find the ProductCarousel component and scroll to it
    const productCarousel = document.querySelector('.product-carousel') || 
                           document.querySelector('[data-section="products"]') ||
                           document.querySelector('.products-section')

    if (productCarousel) {
      productCarousel.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      })
    } else {
      // Fallback: scroll down to a reasonable position
      window.scrollTo({
        top: window.innerHeight * 5, // Scroll down further since products are lower on the page
        behavior: 'smooth'
      })
    }
  }

  /**
   * Scrolls to the products section, with home page navigation if needed
   */
  const scrollToProducts = async (navigateToHomeFirst: boolean = false): Promise<void> => {
    if (navigateToHomeFirst) {
      // If not on home page, navigate to home first
      if (!isHomePage.value) {
        await router.push('/')
        // Wait a bit for the page to load and then scroll
        setTimeout(() => {
          scrollToProductCarousel()
        }, 100)
      } else {
        // Already on home page, just scroll
        scrollToProductCarousel()
      }
    } else {
      // Direct scroll without navigation
      scrollToProductCarousel()
    }
  }

  /**
   * Handles qualify click with optional product parameter
   */
  const handleQualifyClick = (product: Product | null = null): void => {
    let productId: string | null = null

    // Priority 1: Use provided product
    if (product && product.id) {
      productId = product.id
    }
    // Priority 2: Use default product bundle from organization
    else if (organizationData.value?.defaultProductBundle?.id) {
      productId = organizationData.value.defaultProductBundle.id
    }

    // Navigate to questionnaire if we have a product ID
    if (productId) {
      try {
        router.push(`/questionnaire/${productId}`)
      } catch (error) {
        console.error('Navigation error:', error)
        scrollToProducts()
      }
    } else {
      // Fallback: scroll to products section
      scrollToProducts()
    }
  }

  /**
   * Handles qualify click specifically for a product (useful for product carousels/modals)
   */
  const handleProductQualifyClick = (product: Product): void => {
    if (!product || !product.id) {
      console.warn('handleProductQualifyClick called without valid product')
      scrollToProducts()
      return
    }

    try {
      router.push(`/questionnaire/${product.id}`)
    } catch (error) {
      console.error('Navigation error:', error)
      scrollToProducts()
    }
  }

  /**
   * Handles qualify click using default product bundle (useful for general CTAs)
   */
  const handleDefaultQualifyClick = (): void => {
    handleQualifyClick()
  }

  /**
   * Handles "See If You Qualify" button clicks - same logic as qualify clicks
   */
  const handleSeeIfQualifyClick = (product?: Product | null): void => {
    handleQualifyClick(product)
  }

  return {
    handleQualifyClick,
    handleProductQualifyClick,
    handleDefaultQualifyClick,
    handleSeeIfQualifyClick,
    scrollToProducts,
    scrollToProductCarousel
  }
}