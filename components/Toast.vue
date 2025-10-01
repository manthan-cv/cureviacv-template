<template>
  <Teleport to="body">
    <div v-if="isVisible" class="toast-container">
      <div
        class="toast"
        :class="[`toast-${type}`, { 'toast-entering': isEntering, 'toast-leaving': isLeaving }]"
      >
        <div class="toast-icon">
          <span v-if="type === 'success'">✅</span>
          <span v-else-if="type === 'error'">⚠️</span>
          <span v-else>ℹ️</span>
        </div>
        <div class="toast-content">
          <div class="toast-title" v-if="title">{{ title }}</div>
          <div class="toast-message">{{ message }}</div>
        </div>
        <button class="toast-close" @click="close">
          <span>×</span>
        </button>
      </div>
    </div>
  </Teleport>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'

const props = defineProps({
  type: {
    type: String,
    default: 'info',
    validator: (value) => ['success', 'error', 'warning', 'info'].includes(value)
  },
  title: {
    type: String,
    default: ''
  },
  message: {
    type: String,
    required: true
  },
  duration: {
    type: Number,
    default: 5000
  },
  visible: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['close'])

const isVisible = ref(false)
const isEntering = ref(false)
const isLeaving = ref(false)
let timeoutId = null

const show = () => {
  isVisible.value = true
  isEntering.value = true

  setTimeout(() => {
    isEntering.value = false
  }, 300)

  if (props.duration > 0) {
    timeoutId = setTimeout(() => {
      close()
    }, props.duration)
  }
}

const close = () => {
  if (timeoutId) {
    clearTimeout(timeoutId)
  }

  isLeaving.value = true

  setTimeout(() => {
    isVisible.value = false
    isLeaving.value = false
    emit('close')
  }, 300)
}

// Watch for visibility changes
watch(() => props.visible, (newValue) => {
  console.log('Toast visibility changed:', newValue)
  if (newValue) {
    show()
  } else {
    close()
  }
})

onMounted(() => {
  console.log('Toast mounted, visible:', props.visible)
  if (props.visible) {
    show()
  }
})
</script>

<style lang="scss" scoped>
@use "@/assets/scss/variables" as *;

.toast-container {
  position: fixed;
  top: 20px;
  right: 20px;
  z-index: 9999;
  pointer-events: none;
}

.toast {
  display: flex;
  align-items: flex-start;
  gap: $spacing-sm;
  min-width: 300px;
  max-width: 400px;
  padding: $spacing-md;
  background: white;
  border-radius: $border-radius-lg;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
  border-left: 4px solid;
  pointer-events: all;
  transform: translateX(100%);
  transition: transform 0.3s ease-out, opacity 0.3s ease-out;

  &.toast-entering {
    animation: slideInRight 0.3s ease-out forwards;
  }

  &.toast-leaving {
    animation: slideOutRight 0.3s ease-out forwards;
  }

  &.toast-success {
    border-left-color: #10b981;

    .toast-icon {
      color: #10b981;
    }
  }

  &.toast-error {
    border-left-color: #ef4444;

    .toast-icon {
      color: #ef4444;
    }
  }

  &.toast-warning {
    border-left-color: #f59e0b;

    .toast-icon {
      color: #f59e0b;
    }
  }

  &.toast-info {
    border-left-color: #3b82f6;

    .toast-icon {
      color: #3b82f6;
    }
  }
}

.toast-icon {
  font-size: 18px;
  line-height: 1;
  margin-top: 2px;
}

.toast-content {
  flex: 1;
  min-width: 0;
}

.toast-title {
  font-weight: $font-weight-semibold;
  font-size: $font-size-sm;
  color: $neutral-900;
  margin-bottom: 2px;
}

.toast-message {
  font-size: $font-size-sm;
  color: $neutral-700;
  line-height: $line-height-relaxed;
}

.toast-close {
  background: none;
  border: none;
  padding: 0;
  margin: 0;
  cursor: pointer;
  color: $neutral-400;
  font-size: 20px;
  line-height: 1;
  transition: color 0.2s ease;

  &:hover {
    color: $neutral-600;
  }
}

@keyframes slideInRight {
  from {
    transform: translateX(100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}

@keyframes slideOutRight {
  from {
    transform: translateX(0);
    opacity: 1;
  }
  to {
    transform: translateX(100%);
    opacity: 0;
  }
}

@media (max-width: $breakpoint-sm) {
  .toast-container {
    top: 10px;
    right: 10px;
    left: 10px;
  }

  .toast {
    min-width: auto;
    max-width: none;
    width: 100%;
  }
}
</style>