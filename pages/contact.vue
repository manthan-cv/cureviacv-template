<template>
  <div class="contact-page">
    <!-- Contact Section -->
    <section class="contact-section">
      <!-- Background Decoration -->
      <div class="background-decoration">
        <img
          src="/images/background-decor.svg"
          alt="Background decoration"
          class="decor-svg"
        />
      </div>
      <div class="container">
        <div class="contact-content">
          <!-- Left Side - Contact Information -->
          <div class="contact-info">
            <div class="contact-badge">
              <span class="badge-line" />
              CONTACT US
            </div>

            <h1 class="contact-title">
              Get in <span class="highlight">touch</span> today!
            </h1>

            <p class="contact-description">
              Have questions or need assistance? We're here to help! Fill out
              the form or reach us directly via email or text, and we'll get
              back to you shortly.
            </p>

            <div class="contact-details">
              <!-- <div class="contact-item">
                <div class="contact-icon">
                  <Icon name="heroicons:envelope" />
                </div>
                <a
                  :href="CONTACT_FORMATS.emailLink(supportEmail)"
                  class="contact-text"
                  >Email: {{ supportEmail }}</a
                >
              </div> -->

              <div class="contact-item">
                <div class="contact-icon">
                  <Icon name="heroicons:device-phone-mobile" />
                </div>
                <a
                  :href="CONTACT_FORMATS.phoneLink(phoneNumber)"
                  class="contact-text"
                  >Text: {{ CONTACT_FORMATS.phoneDisplay(phoneNumber) }}</a
                >
              </div>
            </div>
          </div>

          <!-- Right Side - Contact Form -->
          <div class="contact-form-container">
            <form class="contact-form" @submit.prevent="handleSubmit">
              <div class="form-row">
                <div class="form-group">
                  <div class="input-wrapper">
                    <Icon name="heroicons:user" class="input-icon" />
                    <input
                      v-model="formData.name"
                      type="text"
                      placeholder="Name"
                      class="form-input"
                      :class="{ error: fieldErrors.name }"
                      required
                      @blur="validateField('name', formData.name)"
                      @input="clearStatus()"
                    />
                  </div>
                  <div v-if="fieldErrors.name" class="field-error">
                    {{ fieldErrors.name }}
                  </div>
                </div>

                <div class="form-group">
                  <div class="input-wrapper">
                    <Icon name="heroicons:at-symbol" class="input-icon" />
                    <input
                      v-model="formData.email"
                      type="email"
                      placeholder="Email"
                      class="form-input"
                      :class="{ error: fieldErrors.email }"
                      required
                      @blur="validateField('email', formData.email)"
                      @input="clearStatus()"
                    />
                  </div>
                  <div v-if="fieldErrors.email" class="field-error">
                    {{ fieldErrors.email }}
                  </div>
                </div>
              </div>

              <div class="form-row">
                <div class="form-group">
                  <div class="input-wrapper">
                    <Icon
                      name="heroicons:device-phone-mobile"
                      class="input-icon"
                    />
                    <input
                      v-model="formData.phone"
                      type="tel"
                      placeholder="Phone"
                      class="form-input"
                      :class="{ error: fieldErrors.phone }"
                      required
                      @blur="validateField('phone', formData.phone)"
                      @input="clearStatus()"
                    />
                  </div>
                  <div v-if="fieldErrors.phone" class="field-error">
                    {{ fieldErrors.phone }}
                  </div>
                </div>

                <div class="form-group">
                  <div class="input-wrapper">
                    <Icon name="heroicons:building-office" class="input-icon" />
                    <input
                      v-model="formData.company"
                      type="text"
                      placeholder="Company"
                      class="form-input"
                      :class="{ error: fieldErrors.company }"
                      @blur="validateField('company', formData.company)"
                      @input="clearStatus()"
                    />
                  </div>
                  <div v-if="fieldErrors.company" class="field-error">
                    {{ fieldErrors.company }}
                  </div>
                </div>
              </div>

              <div class="form-group message-group">
                <label class="form-label">Message *</label>
                <textarea
                  v-model="formData.message"
                  placeholder="Tell us how we can help you..."
                  class="form-textarea"
                  :class="{ error: fieldErrors.message }"
                  rows="4"
                  required
                  @blur="validateField('message', formData.message)"
                  @input="clearStatus()"
                ></textarea>
                <div v-if="fieldErrors.message" class="field-error">
                  {{ fieldErrors.message }}
                </div>
              </div>

              <!-- Status Message -->
              <div
                v-if="statusMessage"
                class="status-message"
                :class="submitStatus"
              >
                <Icon
                  v-if="submitStatus === 'success'"
                  name="heroicons:check-circle"
                  class="status-icon"
                />
                <Icon
                  v-else-if="submitStatus === 'error'"
                  name="heroicons:exclamation-circle"
                  class="status-icon"
                />
                {{ statusMessage }}
              </div>

              <button
                type="submit"
                class="submit-button"
                :disabled="isSubmitting || !isFormValid"
              >
                <span v-if="isSubmitting" class="button-content">
                  <Icon name="heroicons:arrow-path" class="loading-icon" />
                  Sending...
                </span>
                <span v-else class="button-content">
                  <span class="desktop-text">Send Message</span>
                  <span class="mobile-text">Send</span>
                </span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>

    <!-- FAQ Section -->
    <ContactFAQ />
  </div>
</template>

<script setup>
import { ref, computed } from "vue";
import ContactFAQ from "@/components/ContactFAQ.vue";
import {
  DEFAULT_CONTACT_DETAILS,
  CONTACT_FORMATS,
  VALIDATION_PATTERNS,
  ERROR_MESSAGES,
} from "@/constants/contact";

// Get runtime config for contact information
const config = useRuntimeConfig();
const phoneNumber =
  config.public.phoneNumber || DEFAULT_CONTACT_DETAILS.phoneNumber;

// Form data
const formData = ref({
  name: "",
  email: "",
  phone: "",
  company: "",
  message: "",
});

const isSubmitting = ref(false);
const submitStatus = ref("idle");
// const submitStatus = ref<'idle' | 'success' | 'error'>('idle')
const statusMessage = ref("");
const fieldErrors = ref({});

// Validation functions
const validateName = (name) => {
  if (!name.trim()) return ERROR_MESSAGES.name.required;
  if (name.trim().length < 2) return ERROR_MESSAGES.name.tooShort;
  if (name.trim().length > 100) return ERROR_MESSAGES.name.tooLong;
  return "";
};

const validateEmail = (email) => {
  if (!email.trim()) return ERROR_MESSAGES.email.required;
  if (!VALIDATION_PATTERNS.email.test(email))
    return ERROR_MESSAGES.email.invalid;
  if (email.length > 254) return ERROR_MESSAGES.email.tooLong;
  return "";
};

const validatePhone = (phone) => {
  if (!phone.trim()) return ERROR_MESSAGES.phone.required;
  if (!VALIDATION_PATTERNS.phone.test(phone))
    return ERROR_MESSAGES.phone.invalid;
  return "";
};

const validateMessage = (message) => {
  if (!message.trim()) return ERROR_MESSAGES.message.required;
  if (message.trim().length < 10) return ERROR_MESSAGES.message.tooShort;
  if (message.trim().length > 2000) return ERROR_MESSAGES.message.tooLong;
  return "";
};

const validateCompany = (company) => {
  if (company && company.length > 100) return ERROR_MESSAGES.company.tooLong;
  return "";
};

// Real-time validation
const validateField = (field, value) => {
  let error = "";
  switch (field) {
    case "name":
      error = validateName(value);
      break;
    case "email":
      error = validateEmail(value);
      break;
    case "phone":
      error = validatePhone(value);
      break;
    case "company":
      error = validateCompany(value);
      break;
    case "message":
      error = validateMessage(value);
      break;
  }

  if (error) {
    fieldErrors.value[field] = error;
  } else {
    const { [field]: removed, ...rest } = fieldErrors.value;
    fieldErrors.value = rest;
  }
};

// Form validation
const isFormValid = computed(() => {
  const errors = {
    name: validateName(formData.value.name),
    email: validateEmail(formData.value.email),
    phone: validatePhone(formData.value.phone),
    company: validateCompany(formData.value.company),
    message: validateMessage(formData.value.message),
  };

  return !Object.values(errors).some((error) => error !== "");
});

const handleSubmit = async () => {
  // Clear previous status
  submitStatus.value = "idle";
  statusMessage.value = "";

  // Validate all fields
  validateField("name", formData.value.name);
  validateField("email", formData.value.email);
  validateField("phone", formData.value.phone);
  validateField("company", formData.value.company);
  validateField("message", formData.value.message);

  if (!isFormValid.value) {
    submitStatus.value = "error";
    statusMessage.value = "Please fix the errors above before submitting.";
    return;
  }

  try {
    isSubmitting.value = true;

    // Send form data to the contact API endpoint
    const response = await $fetch("/api/contact", {
      method: "POST",
      body: formData.value,
    });

    // Check if the API response indicates success
    if (response?.ok === true && response?.code === "OK") {
      // Show success status
      submitStatus.value = "success";
      statusMessage.value =
        "Thank you for your message! We'll get back to you soon. You should also receive a confirmation email shortly.";

      // Reset form on success
      formData.value = {
        name: "",
        email: "",
        phone: "",
        company: "",
        message: "",
      };

      // Clear field errors
      fieldErrors.value = {};
    } else {
      console.log("❌ API returned error:", response);
      // Handle API errors
      submitStatus.value = "error";

      if (response?.code === "VALIDATION_ERROR" && response?.errors) {
        // Handle validation errors
        fieldErrors.value = response.errors;
        statusMessage.value = "Please fix the errors and try again.";
      } else if (response?.message) {
        statusMessage.value = response.message;
      } else {
        statusMessage.value =
          "There was an error sending your message. Please try again later.";
      }
    }
  } catch (error) {
    console.error("🔥 Error submitting form:", error);
    submitStatus.value = "error";

    // Handle different error types
    if (error.status === 429) {
      statusMessage.value =
        "Too many requests. Please wait a few minutes before trying again.";
    } else if (error.status === 400 && error.data) {
      console.log("🔍 400 Error data:", error.data);
      if (error.data.code === "VALIDATION_ERROR" && error.data.errors) {
        fieldErrors.value = error.data.errors;
        statusMessage.value = "Please fix the errors and try again.";
      } else {
        statusMessage.value =
          error.data.message || "Please check your input and try again.";
      }
    } else {
      statusMessage.value =
        "There was an error sending your message. Please try again later.";
    }
  } finally {
    isSubmitting.value = false;
  }
};

// Clear status when user starts typing
const clearStatus = () => {
  if (submitStatus.value !== "idle") {
    submitStatus.value = "idle";
    statusMessage.value = "";
  }
};
</script>

<style lang="scss" scoped>
@use "@/assets/scss/variables" as *;

.contact-page {
  min-height: 100vh;
  position: relative;

  // No horizontal padding on mobile - header should be full width
  @media (max-width: $breakpoint-md) {
    padding-left: 0;
    padding-right: 0;
  }

  @media (max-width: $breakpoint-sm) {
    padding-left: 0;
    padding-right: 0;
  }
}

.contact-section .background-decoration {
  position: absolute;
  top: -50px;
  right: -50px;
  z-index: 1;
  pointer-events: none;
}

.contact-section .background-decoration-white {
  position: absolute;
  top: -30px;
  left: -30px;
  z-index: 1;
  pointer-events: none;
}

.decor-svg {
  width: 300px;
  height: auto;
  opacity: 1;
  filter: brightness(1.8);
  animation: rotate 100s linear infinite;
  will-change: transform;
  backface-visibility: hidden;
  transform: translateZ(0);
}

.decor-svg-white {
  width: 250px;
  height: auto;
  opacity: 1;
  animation: rotate 120s linear infinite reverse;
  will-change: transform;
  backface-visibility: hidden;
  transform: translateZ(0);
  filter: brightness(1.3) drop-shadow(0 0 15px rgba(255, 255, 255, 0.5));
}

@keyframes rotate {
  from {
    transform: rotate(0turn);
  }
  to {
    transform: rotate(1turn);
  }
}

.contact-section {
  padding: $spacing-xl 0;
  background: linear-gradient(
    90deg,
    $secondary-color 0%,
    $secondary-color 50%,
    $primary-dark 50%,
    $primary-dark 100%
  );
  position: relative;
  margin-bottom: 0;

  &::before {
    content: "";
    position: absolute;
    top: 0;
    right: 0;
    width: 50%;
    height: 100%;
    background-size: contain;
    opacity: 0.1;
    pointer-events: none;

    @media (max-width: $breakpoint-md) {
      background: url("/images/background-decor.svg") no-repeat top right;
      background-size: 200px;
      opacity: 0.3;
    }
  }
}

.container {
  max-width: $container-max-width;
  margin: 0 auto;
  padding: 0;
  position: relative;
  z-index: 1;

  // Add horizontal padding to content on mobile
  @media (max-width: $breakpoint-md) {
    padding-left: $spacing-lg;
    padding-right: $spacing-lg;
  }

  @media (max-width: $breakpoint-sm) {
    padding-left: $spacing-md;
    padding-right: $spacing-md;
  }
}

.contact-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: $spacing-4xl;
  align-items: start;
}

.contact-info {
  padding: $spacing-2xl $spacing-xl;
}

.contact-badge {
  display: flex;
  align-items: center;
  gap: $spacing-sm;
  margin-bottom: $spacing-xs;

  .badge-line {
    width: 20px;
    height: 2px;
    background-color: $neutral-400;
  }

  font-size: $font-size-xs;
  font-weight: $font-weight-medium;
  color: $neutral-500;
  text-transform: uppercase;
  letter-spacing: 1px;

  @media (max-width: $breakpoint-md) {
    justify-content: center;
    margin-bottom: $spacing-sm;
  }
}

.contact-title {
  font-size: $font-size-4xl;
  font-weight: $font-weight-light;
  color: $neutral-800;
  margin-bottom: $spacing-md;
  margin-top: 0;
  line-height: 1.1;
  font-family: $font-family-lateef;

  .highlight {
    color: $primary-color;
  }
}

.contact-description {
  font-size: $font-size-base;
  color: $neutral-600;
  line-height: 1.6;
  margin-top: $spacing-xs;
  margin-bottom: $spacing-lg;
  max-width: 500px;
}

.contact-details {
  display: flex;
  flex-direction: column;
  gap: $spacing-lg;
}

.contact-item {
  display: flex;
  align-items: center;
  gap: $spacing-md;
}

.contact-icon {
  width: 40px;
  height: 40px;
  background-color: $primary-dark;
  border-radius: $border-radius-full;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;

  svg {
    width: 20px;
    height: 20px;
  }
}

.contact-text {
  font-size: $font-size-base;
  color: $neutral-700;
  font-weight: $font-weight-medium;
}

.contact-form-container {
  display: flex;
  justify-content: center;
  align-items: start;
  padding: $spacing-xl 0;
}

.contact-form {
  background: white;
  padding: $spacing-xl;
  border-radius: $border-radius-2xl;
  box-shadow: $shadow-xl;
  width: 100%;
  max-width: 500px;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: $spacing-md;
  margin-bottom: $spacing-md;
}

.form-group {
  margin-bottom: 0;
}

.form-group:last-child {
  margin-bottom: $spacing-md;
}

.message-group {
  margin-bottom: $spacing-lg;
}

.form-label {
  display: block;
  font-size: $font-size-sm;
  font-weight: $font-weight-medium;
  color: $neutral-700;
  margin-bottom: $spacing-xs;
  font-family: $font-family-primary;
}

.input-wrapper {
  position: relative;
  display: flex;
  align-items: center;
}

.input-icon {
  position: absolute;
  left: $spacing-md;
  color: $neutral-600;
  width: 20px;
  height: 20px;
  z-index: 1;

  @media (max-width: $breakpoint-md) {
    display: none;
  }
}

.form-input {
  width: 100%;
  font-family: $font-family-primary;
  padding: $spacing-md;
  border: 1px solid $neutral-300;
  border-radius: $border-radius-lg;
  font-size: $font-size-base;
  color: $neutral-800;
  background: white;
  transition: all $transition-normal;

  @media (min-width: $breakpoint-lg) {
    padding: $spacing-md $spacing-md $spacing-md $spacing-2xl;
  }

  @media (min-width: $breakpoint-md) {
    padding: $spacing-md $spacing-md $spacing-md $spacing-2xl;
  }

  &::placeholder {
    color: $neutral-600;
    opacity: 1;
  }

  &:focus {
    outline: none;
    border-color: $primary-color;
    box-shadow: 0 0 0 3px rgba($primary-color, 0.1);
  }
}

.required-indicator {
  position: absolute;
  right: $spacing-md;
  top: 50%;
  transform: translateY(-50%);
}

.dots {
  display: flex;
  gap: 2px;

  span {
    width: 4px;
    height: 4px;
    background-color: $primary-color;
    border-radius: $border-radius-full;
  }
}

.form-textarea {
  width: 100%;
  padding: $spacing-md;
  border: 1px solid $neutral-300;
  border-radius: $border-radius-lg;
  font-size: $font-size-base;
  color: $neutral-800;
  background: white;
  resize: vertical;
  min-height: 80px;
  font-family: inherit;
  transition: all $transition-normal;

  &::placeholder {
    color: $neutral-600;
    opacity: 1;
  }

  &:focus {
    outline: none;
    border-color: $primary-color;
    box-shadow: 0 0 0 3px rgba($primary-color, 0.1);
  }

  @media (max-width: $breakpoint-md) {
    padding: $spacing-lg;
    min-height: 100px;
  }

  @media (max-width: $breakpoint-sm) {
    padding: $spacing-md;
    min-height: 80px;
  }
}

.submit-button {
  width: fit-content;
  margin-top: $spacing-md;
  background-color: $primary-color;
  color: white;
  border: none;
  padding: $spacing-sm $spacing-xl;
  border-radius: $border-radius-full;
  font-size: $font-size-base;
  font-weight: $font-weight-normal;
  font-family: $font-family-primary;
  cursor: pointer;
  transition: all $transition-normal;

  &:hover:not(:disabled) {
    background-color: $primary-dark;
    transform: translateY(-1px);
    box-shadow: $shadow-md;
  }

  &:disabled {
    opacity: 0.7;
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
  }
}

.button-content {
  display: flex;
  align-items: center;
  gap: $spacing-sm;
  justify-content: center;
}

.desktop-text {
  display: block;

  @media (max-width: $breakpoint-md) {
    display: none;
  }
}

.mobile-text {
  display: none;

  @media (max-width: $breakpoint-md) {
    display: block;
  }
}

.loading-icon {
  width: 16px;
  height: 16px;
  animation: spin 1s linear infinite;
}

.send-icon {
  width: 16px;
  height: 16px;
  transition: transform $transition-normal;
}

.submit-button:hover .send-icon {
  transform: translateX(2px);
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

/* Validation and status styles */
.form-input.error,
.form-textarea.error {
  border-color: #dc2626;
  box-shadow: 0 0 0 3px rgba(220, 38, 38, 0.1);
}

.field-error {
  color: #dc2626;
  font-size: $font-size-xs;
  margin-top: $spacing-xs;
  font-family: $font-family-primary;
  display: flex;
  align-items: center;
  gap: $spacing-xs;
}

.status-message {
  padding: $spacing-md;
  border-radius: $border-radius-lg;
  margin: $spacing-md 0;
  display: flex;
  align-items: center;
  gap: $spacing-sm;
  font-size: $font-size-sm;
  font-family: $font-family-primary;

  &.success {
    background-color: #dcfce7;
    color: #166534;
    border: 1px solid #bbf7d0;
  }

  &.error {
    background-color: #fef2f2;
    color: #991b1b;
    border: 1px solid #fecaca;
  }
}

.status-icon {
  width: 20px;
  height: 20px;
  flex-shrink: 0;
}

.submit-button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  transform: none !important;
  box-shadow: none !important;
}

/* Mobile responsive styles */
@media (max-width: $breakpoint-lg) {
  .contact-section {
    background: $secondary-color;

    &::before {
      display: none;
    }
  }

  .contact-content {
    grid-template-columns: 1fr;
    gap: $spacing-2xl;
  }

  .contact-form-container {
    justify-content: center;
  }

  .contact-form {
    margin-left: 0;
    max-width: 100%;
  }
}

@media (max-width: $breakpoint-md) {
  .contact-section {
    padding: $spacing-xl 0;
  }

  .contact-content {
    gap: $spacing-xl;
  }

  .contact-info {
    padding: $spacing-xl 0;
    text-align: center;
  }

  .contact-title {
    font-size: $font-size-4xl;
    margin-bottom: $spacing-sm;
  }

  .contact-description {
    font-size: $font-size-sm;
    margin-bottom: $spacing-md;
    max-width: 100%;
  }

  .contact-details {
    align-items: center;
    gap: $spacing-md;
  }

  .contact-item {
    flex-direction: column;
    text-align: center;
    gap: $spacing-sm;
  }

  .contact-icon {
    width: 48px;
    height: 48px;

    svg {
      width: 24px;
      height: 24px;
    }
  }

  .contact-text {
    font-size: $font-size-sm;
  }

  .contact-form-container {
    padding: $spacing-xl 0;
    margin: 0 $spacing-sm;
  }

  .contact-form {
    padding: $spacing-2xl;
    margin: 0 $spacing-md;
    border-radius: $border-radius-2xl;
    box-shadow: $shadow-lg;
  }

  .form-row {
    grid-template-columns: 1fr;
    gap: $spacing-md;
    margin-bottom: $spacing-md;
  }

  .form-group:last-child {
    margin-bottom: $spacing-md;
  }

  .form-input,
  .form-textarea {
    font-size: $font-size-base;
    padding: $spacing-lg;
    border-radius: $border-radius-lg;
    border: 1px solid $neutral-300;
    transition: all $transition-normal;

    &:focus {
      border-color: $primary-color;
      box-shadow: 0 0 0 3px rgba($primary-color, 0.1);
    }
  }

  .submit-button {
    width: 100%;
    padding: $spacing-lg $spacing-xl;
    font-size: $font-size-base;
    margin-top: $spacing-lg;
    border-radius: $border-radius-full;
    font-weight: $font-weight-medium;
    box-shadow: $shadow-sm;

    &:hover:not(:disabled) {
      transform: translateY(-2px);
      box-shadow: $shadow-md;
    }
  }
}

@media (max-width: $breakpoint-sm) {
  .contact-section {
    padding: $spacing-lg 0;
  }

  .contact-content {
    gap: $spacing-lg;
  }

  .contact-info {
    padding: $spacing-lg 0;
  }

  .contact-title {
    font-size: $font-size-4xl;
  }

  .contact-description {
    font-size: $font-size-xs;
    line-height: 1.5;
  }

  .contact-icon {
    width: 40px;
    height: 40px;

    svg {
      width: 20px;
      height: 20px;
    }
  }

  .contact-form-container {
    padding: $spacing-lg 0;
    margin: 0 $spacing-xs;
  }

  .contact-form {
    padding: $spacing-xl;
    margin: 0 $spacing-sm;
    border-radius: $border-radius-2xl;
    box-shadow: $shadow-md;
  }

  .form-input,
  .form-textarea {
    font-size: $font-size-sm;
    padding: $spacing-md;
    border-radius: $border-radius-md;
    border: 1px solid $neutral-300;
    transition: all $transition-normal;

    &:focus {
      border-color: $primary-color;
      box-shadow: 0 0 0 3px rgba($primary-color, 0.1);
    }
  }

  .submit-button {
    padding: $spacing-md $spacing-lg;
    font-size: $font-size-sm;
    margin-top: $spacing-md;
    border-radius: $border-radius-full;
    font-weight: $font-weight-medium;
    box-shadow: $shadow-sm;

    &:hover:not(:disabled) {
      transform: translateY(-1px);
      box-shadow: $shadow-md;
    }
  }

  .form-label {
    font-size: $font-size-xs;
    margin-bottom: $spacing-xs;
  }

  .message-group {
    margin-bottom: $spacing-md;
  }

  .button-content {
    gap: $spacing-xs;
  }

  .loading-icon,
  .send-icon {
    width: 14px;
    height: 14px;
  }
}
</style>
