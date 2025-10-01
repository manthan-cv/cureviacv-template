<template>
  <section class="newsletter-section" ref="newsletterSection">
    <!-- Background Decoration -->
    <div class="background-decoration">
      <img src="/images/background-decor-white.svg" alt="Background decoration" class="decor-svg" />
    </div>

    <div class="container">
      <div class="newsletter-content" :class="{ 'animate-in': isInView }">
        <!-- Content -->
        <div class="newsletter-text">
          <h2 class="newsletter-title">
            <span class="highlight">Stay</span> in the <span class="highlight">Loop</span> on Health
            <br>& Wellness.
          </h2>

          <p class="newsletter-description">
            Be the first to know about new product launches, health & wellness updates and cost savings opportunities.
            Sign up today!
          </p>
        </div>

        <!-- Email Signup Form -->
        <div class="newsletter-form">
          <div class="form-group">
            <ClientOnly>
              <input type="email" placeholder="Enter your email" class="email-input" v-model="email"
                @input="handleEmailInput" @keyup.enter="handleSubmit" :disabled="isSubmitting" />
              <button class="signup-button" @click="handleSubmit" :disabled="isSubmitDisabled">
                <span v-if="!isSubmitting">Sign Up</span>
                <span v-else class="loading-text">Signing up...</span>
              </button>
            </ClientOnly>
          </div>

          <!-- Simple message below form -->
          <div v-if="message" class="simple-message" :class="messageType">
            {{ message }}
          </div>
        </div>
      </div>
    </div>

  </section>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useAnimationOnce } from '@/composables/useAnimationOnce'

const email = ref('')
const isSubmitting = ref(false)
const message = ref('')
const messageType = ref('success')

const { isInView, elementRef: newsletterSection } = useAnimationOnce()

// Email validation
const isValidEmail = computed(() => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return email.value && emailRegex.test(email.value.trim())
})

const isSubmitDisabled = computed(() => {
  return !email.value.trim() || !isValidEmail.value || isSubmitting.value
})

const showMessage = (type, text) => {
  messageType.value = type
  message.value = text

  // Auto-hide success messages after 5 seconds
  if (type === 'success') {
    setTimeout(() => {
      message.value = ''
    }, 5000)
  }
}

// Reset message when user starts typing
const handleEmailInput = () => {
  if (message.value) {
    message.value = ''
  }
}

const handleSubmit = async () => {
  if (isSubmitDisabled.value) {
    return
  }

  isSubmitting.value = true
  message.value = '' // Clear any existing message

  try {
    const response = await $fetch('/api/newsletter', {
      method: 'POST',
      body: {
        email: email.value.trim()
      }
    })

    if (response.ok) {
      showMessage('success', 'Thank you! Check your email for confirmation.')
      email.value = ''
    } else {
      if (response.code === 'VALIDATION_ERROR' && response.errors) {
        const errorMsg = response.errors.email || 'Please check your email address.'
        showMessage('error', errorMsg)
      } else {
        showMessage('error', response.message || 'Something went wrong. Please try again.')
      }
    }
  } catch (error) {
    console.error('Newsletter signup error:', error)
    showMessage('error', 'Network error. Please check your connection and try again.')
  } finally {
    isSubmitting.value = false
  }
}
</script>

<style lang="scss" scoped>
@use "@/assets/scss/variables" as *;

.newsletter-section {
  background-color: $primary-light;
  padding: $spacing-4xl 0;
  position: relative;
  overflow: hidden;
}

.background-decoration {
  position: absolute;
  top: -50%;
  left: 0%;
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

.container {
  max-width: $container-max-width;
  margin: 0 auto;
  padding: 0 $spacing-lg;

  @media (max-width: $breakpoint-lg) {
    padding: 0 $spacing-lg;
  }

  @media (max-width: $breakpoint-md) {
    padding: 0 $spacing-lg;
  }

  @media (max-width: $breakpoint-sm) {
    padding: 0 $spacing-lg;
  }
}

.newsletter-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: $spacing-4xl;
  align-items: center;
  position: relative;
  z-index: 2;
  opacity: 0;
  transform: translateY(40px);
  transition: all 0.5s ease-out;
  /* Faster transition */

  &.animate-in {
    opacity: 1;
    transform: translateY(0);
  }
}

.newsletter-title {
  font-family: $font-family-lateef;
  font-size: $font-size-7xl;
  font-weight: $font-weight-light;
  color: $neutral-800;
  margin-bottom: $spacing-sm;
  margin-top: 0;
  line-height: 1.2;

  .highlight {
    color: $primary-color;
  }
}

.newsletter-description {
  font-family: $font-family-primary;
  font-size: $font-size-lg;
  color: white;
  line-height: $line-height-relaxed;
  margin: 0;
}

.newsletter-form {
  display: flex;
  justify-content: flex-end;
  flex-direction: column;
}

.form-group {
  display: flex;
  max-width: 500px;
  width: 100%;
  background-color: white;
  border-radius: $border-radius-full;
  overflow: hidden;
  box-shadow: $shadow-sm;
  border: 1px solid $neutral-200;
}

.email-input {
  flex: 1;
  padding: $spacing-md;
  border: none;
  font-size: $font-size-base;
  font-family: $font-family-primary;
  background-color: transparent;
  color: $neutral-800;
  outline: none;

  &::placeholder {
    color: $neutral-400;
  }

  &:focus {
    outline: none;
  }
}

.signup-button {
  padding: $spacing-md;
  background-color: $primary-dark;
  color: white;
  border: none;
  font-size: $font-size-base;
  font-weight: $font-weight-semibold;
  font-family: $font-family-primary;
  cursor: pointer;
  transition: background-color 0.2s ease;
  white-space: nowrap;
  position: relative;

  &:hover:not(:disabled) {
    background-color: $primary-dark;
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  .loading-text {
    display: inline-flex;
    align-items: center;
    gap: 8px;

    &::after {
      content: "";
      width: 12px;
      height: 12px;
      border: 2px solid transparent;
      border-top: 2px solid currentColor;
      border-radius: 50%;
      animation: spin 1s linear infinite;
    }
  }
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }

  to {
    transform: rotate(360deg);
  }
}

// Simple message below form
.simple-message {
  margin-top: $spacing-sm;
  padding: $spacing-xs $spacing-sm;
  border-radius: $border-radius-md;
  font-size: $font-size-sm;
  font-family: $font-family-primary;
  text-align: center;
  animation: fadeIn 0.3s ease-out;

  &.success {
    background-color: rgba(34, 197, 94, 0.1);
    color: #15803d;
    border: 1px solid rgba(34, 197, 94, 0.3);
  }

  &.error {
    background-color: rgba(239, 68, 68, 0.1);
    color: #dc2626;
    border: 1px solid rgba(239, 68, 68, 0.3);
  }
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(-5px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Mobile responsive */
@media (max-width: $breakpoint-lg) {
  .newsletter-content {
    grid-template-columns: 1fr;
    gap: $spacing-3xl;
    text-align: center;
    flex-direction: column;
  }

  .newsletter-title {
    font-size: $font-size-6xl;
    text-align: center;
  }

  .newsletter-description {
    text-align: center;
  }

  .newsletter-form {
    justify-content: center;
    width: 100%;
  }

  .form-group {
    flex-direction: row;
    max-width: none;
    width: 100%;
    border-radius: $border-radius-full;
  }

  .email-input {
    border-radius: $border-radius-lg 0 0 $border-radius-lg;
    border-right: 1px solid $neutral-200;
  }

  .signup-button {
    width: auto;
    border-radius: 0 $border-radius-lg $border-radius-lg 0;
  }
}

@media (max-width: $breakpoint-md) {
  .newsletter-section {
    padding: $spacing-3xl 0;
  }

  .newsletter-title {
    font-size: $font-size-6xl;
  }

  .newsletter-description {
    font-size: $font-size-base;
  }
}

@media (max-width: $breakpoint-sm) {
  .newsletter-section {
    padding: $spacing-2xl 0;
  }

  .newsletter-title {
    font-size: $font-size-4xl;
  }

  .form-group {
    max-width: none;
    width: 100%;
  }
}
</style>