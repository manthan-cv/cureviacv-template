import { ref, onMounted, onUnmounted } from 'vue'

/**
 * Standard animation composable for components that should animate only once when they first come into view
 * Use this for all components that need scroll-triggered animations
 */
export function useAnimationOnce() {
  const isInView = ref(false)
  const hasAnimated = ref(false)
  const elementRef = ref<HTMLElement | null>(null)

  const handleScroll = () => {
    if (!elementRef.value) return
    
    const rect = elementRef.value.getBoundingClientRect()
    const windowHeight = window.innerHeight
    
    // Check if component is in view
    const buffer = 50
    const newIsInView = rect.top < windowHeight - buffer && rect.bottom > buffer
    
    // Only animate once - never animate again after first time
    if (newIsInView && !isInView.value && !hasAnimated.value) {
      setTimeout(() => {
        isInView.value = true
        hasAnimated.value = true
        
        // Remove scroll listener once animation has played
        window.removeEventListener('scroll', handleScroll)
      }, 600)
    }
  }

  onMounted(() => {
    window.addEventListener('scroll', handleScroll)
    handleScroll() // Check initial position
  })

  onUnmounted(() => {
    window.removeEventListener('scroll', handleScroll)
  })

  return {
    isInView,
    hasAnimated,
    elementRef
  }
}
