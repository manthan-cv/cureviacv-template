<template>
  <div class="animated-check-icon" :style="{ marginLeft: offsetLeftValue }">
    <div ref="lottieContainer" :style="{ width: sizeValue, height: sizeValue }"></div>
  </div>
</template>

<script setup>
import { computed, ref, onMounted, onUnmounted, nextTick } from 'vue'
import lottie from 'lottie-web'

const props = defineProps({
  size: {
    type: String,
    default: 'medium',
    validator: (value) => ['small', 'medium', 'large'].includes(value)
  },
  color: {
    type: String,
    default: null // Will use SCSS variable
  },
  // Negative or positive left margin (e.g., -4, '-4px', ' -0.25rem')
  offsetLeft: {
    type: [Number, String],
    default: 0
  }
})

const lottieContainer = ref(null)
let animationInstance = null

const sizeValue = computed(() => {
  const sizes = {
    small: '24px',
    medium: '32px',
    large: '48px'
  }
  return sizes[props.size]
})

const offsetLeftValue = computed(() => {
  const value = props.offsetLeft
  if (typeof value === 'number') return `${value}px`
  if (typeof value === 'string') return value
  return '0px'
})

onMounted(async () => {
  try {
    await nextTick()
    if (!lottieContainer.value) return

    const response = await fetch('/animations/check-animation.json', { cache: 'force-cache' })
    if (!response.ok) throw new Error(`HTTP ${response.status}`)
    const animationData = await response.json()

    // Derive primary color from CSS variable (fallback to SCSS value)
    const rootStyles = getComputedStyle(document.documentElement)
    const cssPrimary = rootStyles.getPropertyValue('--primary-color').trim() || '#c46164'

    const hexToLottieRGBA = (hex) => {
      const normalized = hex.replace('#', '')
      const bigint = parseInt(normalized.length === 3
        ? normalized.split('').map((c) => c + c).join('')
        : normalized, 16)
      const r = (bigint >> 16) & 255
      const g = (bigint >> 8) & 255
      const b = bigint & 255
      return [r / 255, g / 255, b / 255, 1]
    }

    const primaryRGBA = hexToLottieRGBA(cssPrimary)

    // Mutate colors in lottie JSON to ensure consistent theming on canvas renderer
    const updateColors = (node) => {
      if (!node || typeof node !== 'object') return
      // Update fill/stroke color objects
      if (node.c && typeof node.c === 'object') {
        if (Array.isArray(node.c.k) && node.c.k.length >= 3) {
          node.c.k = primaryRGBA
          if ('x' in node.c) delete node.c.x
        }
      }
      // Recurse
      for (const key in node) {
        if (Object.prototype.hasOwnProperty.call(node, key)) {
          const value = node[key]
          if (Array.isArray(value)) value.forEach(updateColors)
          else if (value && typeof value === 'object') updateColors(value)
        }
      }
    }

    updateColors(animationData)

    const rawStart = typeof animationData?.ip === 'number' ? animationData.ip : 0
    const rawEnd = typeof animationData?.op === 'number' ? animationData.op : 0
    // Keep consistent framing and avoid seam frames
    const startFrame = Math.max(1, rawStart)
    const endFrame = Math.max(startFrame + 1, rawEnd - 2)

    // Increase sharpness on high-DPI screens
    lottie.setQuality('high')
    const dpr = Math.min(Math.max(window.devicePixelRatio || 1, 1), 3)

    animationInstance = lottie.loadAnimation({
      container: lottieContainer.value,
      renderer: 'canvas',
      loop: true,
      autoplay: true,
      animationData,
      initialSegment: [startFrame, endFrame],
      rendererSettings: {
        // Canvas renderer avoids SVG DOM swaps that can flicker
        clearCanvas: true,
        progressiveLoad: false,
        preserveAspectRatio: 'xMidYMid meet',
        className: 'animated-check-lottie',
        hideOnTransparent: false,
        // Use full comp bounds so the visible content changes don't re-center
        viewBoxOnly: false,
        dpr
      }
    })

    // Lock the canvas element size to prevent relayout on content changes
    const canvas = lottieContainer.value.querySelector('canvas')
    if (canvas) {
      canvas.style.objectFit = 'contain'
      canvas.style.width = '100%'
      canvas.style.height = '100%'
      canvas.style.display = 'block'
    }
  } catch (error) {
    console.error('Error loading animation:', error)
  }
})

onUnmounted(() => {
  if (animationInstance) {
    animationInstance.destroy()
    animationInstance = null
  }
})
</script>

<style lang="scss" scoped>
@use "@/assets/scss/variables" as *;

.animated-check-icon {
  display: inline-block;
  position: relative;
  line-height: 0;
  
  // Force primary color with CSS overrides
  :deep(svg) {
    color: $primary-color !important;
    shape-rendering: geometricPrecision;
    text-rendering: geometricPrecision;
    image-rendering: -webkit-optimize-contrast;
    transform: translateZ(0);
    backface-visibility: hidden;
  }

  :deep(canvas) {
    position: absolute;
    inset: 0;
    image-rendering: -webkit-optimize-contrast;
    image-rendering: crisp-edges;
  }
  
  :deep(*) {
    fill: $primary-color !important;
    stroke: $primary-color !important;
  }
}
</style> 