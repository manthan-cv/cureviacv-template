<template>
  <div class="payment-component">
    <!-- Payment Processing State -->
    <div v-if="isProcessing" class="payment-processing">
      <div class="processing-content">
        <h2>Processing Payment...</h2>
        <p>Please complete your payment to continue.</p>
        <LoadingSpinner message="Processing payment..." />
      </div>
    </div>

    <!-- Payment Error State -->
    <div v-else-if="error" class="payment-error">
      <div class="error-content">
        <h2>Payment Error</h2>
        <p>{{ error }}</p>
        <button @click="retryPayment" class="retry-button">Try Again</button>
      </div>
    </div>

    <!-- Payment Form -->
    <div class="payment-form" :class="{ hidden: isProcessing || error }">
      <div class="payment-header">
        <h2>Complete Payment</h2>
        <p class="payment-subtitle">
          Please provide your payment information to complete your order.
        </p>
      </div>

      <div class="payment-content">
        <!-- Shipping Address -->
        <div class="shipping-section">
          <h3>Shipping Address</h3>
          <p>If prescribed, where would you like us to send your treatment?</p>
          <div id="address-element" class="stripe-element"></div>
        </div>

        <!-- Payment Method -->
        <div class="payment-section">
          <h3>Payment Method</h3>
          <div id="payment-element" class="stripe-element"></div>
          <p class="payment-notice">
            You will be charged once we ship the medication
          </p>
        </div>

        <!-- Promo Code -->
        <div class="promo-section">
          <h3>Promo Code (Optional)</h3>
          <input
            v-model="promoCode"
            type="text"
            placeholder="Enter promo code"
            class="promo-input"
          />
        </div>

        <!-- Submit Button -->
        <div class="payment-actions">
          <button
            @click="handleSubmitPayment"
            :disabled="isSubmitting"
            class="submit-payment-button"
          >
            {{ isSubmitting ? "Processing..." : "Submit Payment" }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, computed } from "vue";
import LoadingSpinner from "./LoadingSpinner.vue";
import { useRoute } from "vue-router";
import { useOrganizationState } from "@/composables/useOrganizationState";

const route = useRoute();
const productId = route.params.productId;

const props = defineProps({
  amount: {
    type: Number,
    required: true,
  },
  formData: {
    type: Object,
    required: true,
  },
});

const emit = defineEmits(["success", "error"]);

// State
const isProcessing = ref(false);
const isSubmitting = ref(false);
const error = ref("");
const promoCode = ref("");
const stripeInstance = ref(null);
const stripeElements = ref(null);
const addressElement = ref(null);
const paymentElement = ref(null);
const clientSecret = ref("");
let shippingAddress = null;
let productName = ref("");
const { products } = useOrganizationState();

// Initialize payment
const initializePayment = async () => {
  try {
    isProcessing.value = true;
    error.value = "";

    // Step 1: Initiate payment
    const response = await $fetch("/api/payment/initiate", {
      method: "POST",
      body: { amount: props.amount },
    });

    if (!response.paymentSecret) {
      throw new Error("No payment secret received");
    }

    clientSecret.value = response.paymentSecret;

    // Step 2: Load Stripe
    const { loadStripe } = await import("@stripe/stripe-js");
    const config = useRuntimeConfig();

    if (!config.public.stripePublishableKey) {
      console.error(
        "Stripe publishable key not configured. Please set NUXT_STRIPE_PUBLISHABLE_KEY environment variable."
      );
      throw new Error(
        "Stripe publishable key not configured. Please set NUXT_STRIPE_PUBLISHABLE_KEY environment variable."
      );
    }

    stripeInstance.value = await loadStripe(config.public.stripePublishableKey);

    if (!stripeInstance.value) {
      throw new Error("Failed to load Stripe instance");
    }

    // Step 3: Create elements
    stripeElements.value = stripeInstance.value.elements({
      clientSecret: clientSecret.value,
      appearance: {
        theme: "stripe",
        variables: {
          colorPrimary: "#c46164",
          colorBackground: "#ffffff",
          colorText: "#1f2023",
          colorDanger: "#dc3545",
          fontFamily:
            'Outfit, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
          spacingUnit: "4px",
          borderRadius: "8px",
        },
      },
    });

    // Step 4: Create and mount elements
    addressElement.value = stripeElements.value.create("address", {
      mode: "shipping",
      allowedCountries: ["US"],
    });
    addressElement.value.on("change", (e) => {
      if (e.complete && e.value?.address) {
        const a = e.value.address;
        shippingAddress = {
          addressLine1: a.line1,
          addressLine2: a.line2,
          city: a.city,
          state: a.state,
          country: a.country,
          postalCode: a.postal_code,
        };
      }
    });

    paymentElement.value = stripeElements.value.create("payment", {
      layout: {
        type: "tabs",
        defaultCollapsed: false,
      },
      fields: {
        billingDetails: {
          name: "auto",
          email: "auto",
          phone: "auto",
          address: "auto",
        },
      },
      business: {
        name: "CAREVALIDATE",
      },
    });

    // Wait for Vue to update the DOM
    await nextTick();

    // Use a more reliable way to check for elements
    const waitForElements = () => {
      return new Promise((resolve, reject) => {
        let attempts = 0;
        const maxAttempts = 100; // 5 seconds with 50ms intervals

        const checkElements = () => {
          attempts++;
          const addressElementEl = document.getElementById("address-element");
          const paymentElementEl = document.getElementById("payment-element");

          if (addressElementEl && paymentElementEl) {
            resolve();
          } else if (attempts >= maxAttempts) {
            reject(
              new Error(
                `Payment form elements not found in DOM after ${maxAttempts} attempts`
              )
            );
          } else {
            // Try again after a short delay
            setTimeout(checkElements, 50);
          }
        };

        // Start checking
        checkElements();
      });
    };

    // Wait for elements to be available
    await waitForElements();

    // Mount elements
    addressElement.value.mount("#address-element");
    paymentElement.value.mount("#payment-element");
  } catch (err) {
    console.error("Payment initialization error:", err);
    error.value = err.message || "Failed to initialize payment";
    emit("error", error.value);
  } finally {
    isProcessing.value = false;
  }
};

// Handle payment submission
const handleSubmitPayment = async () => {
  try {
    isSubmitting.value = true;
    error.value = "";
    const product = computed(() =>
      products.value.find((b) => b.id === productId)
    );

    productName = computed(() => product.value?.name ?? "");

    if (!stripeInstance.value || !stripeElements.value) {
      throw new Error("Payment not initialized");
    }

    // Confirm payment
    const result = await stripeInstance.value.confirmSetup({
      elements: stripeElements.value,
      redirect: "if_required",
    });

    if (result.error) {
      throw new Error(result.error.message);
    }

    // Create patient case
    const patientCaseResult = await createPatientCase(
      props.formData,
      props.amount,
      result.setupIntent.id
    );

    // Only emit success if both payment and patient case creation succeed
    if (patientCaseResult) {
      emit("success", result.setupIntent);
    } else {
      throw new Error("Patient case creation failed");
    }
  } catch (err) {
    console.error("Payment submission error:", err);

    // Handle specific error messages
    let errorMessage = "Something went wrong while creating patient case";
    let errorType = "patientCase";

    if (err.data?.error) {
      errorMessage = err.data.error;
    } else if (err.statusMessage) {
      errorMessage = err.statusMessage;
    } else if (err.message && !err.message.includes("patient case")) {
      errorMessage = err.message;
    }

    // Check if it's a payment error vs patient case error
    if (
      err.message &&
      (err.message.includes("Payment") ||
        err.message.includes("Stripe") ||
        err.message.includes("card"))
    ) {
      errorType = "payment";
      errorMessage = err.message || "Payment failed. Please try again.";
    }

    error.value = errorMessage;
    emit("error", { message: errorMessage, type: errorType });
  } finally {
    isSubmitting.value = false;
  }
};

// Format phone number to meet API requirements (max 15 characters)
const formatPhoneNumber = (phoneNumber) => {
  if (!phoneNumber) return null;

  // Remove all non-digit characters except +
  let cleaned = phoneNumber.replace(/[^\d+]/g, "");

  // If it starts with +1, keep it, otherwise add +1
  if (!cleaned.startsWith("+")) {
    cleaned = "+1" + cleaned;
  }

  // Ensure it doesn't exceed 15 characters
  if (cleaned.length > 15) {
    cleaned = cleaned.substring(0, 15);
  }

  return cleaned;
};

// Create patient case
const createPatientCase = async (formData, amount, stripeSetupId) => {
  // Get the current route to extract productId

  // Get the questions from the form state for reference
  const { questions: formQuestions } = useFormState(productId);

  // Prepare questions array from form data
  const questions = [];

  // Extract questionnaire responses from formData
  // formData contains the actual responses with question IDs as keys
  if (formQuestions.value && formQuestions.value.length > 0) {
    formQuestions.value.forEach((question) => {
      const answer = formData[question.id];

      // Skip if no answer or question is not required
      if (!answer || (Array.isArray(answer) && answer.length === 0)) {
        return;
      }
      let formattedAnswer = answer;
      if (question.type === "WIDGET_BMI" && typeof answer === "object") {
        // Format BMI object to string: "Height: 5'10, Weight: 180lbs, BMI: 24"
        const feet = answer.heightFeet || "";
        const inches = answer.heightInches || "0";
        const weight = answer.weight || "";
        const bmi = answer.bmi || "";
        formattedAnswer = {
          height: `${feet}'${inches}`,
          weight: weight,
          bmi: bmi,
        };
      } else {
        formattedAnswer = Array.isArray(answer) ? answer : String(answer);
      }
      // Create question object based on the expected payload structure
      const questionObj = {
        question: question.text,
        answer: formattedAnswer,
        type: question.type || "TEXT",
      };

      // Add options if they exist
      if (question.options && question.options.length > 0) {
        questionObj.options = question.options;
      }

      // Add required flag if needed
      if (question.required) {
        questionObj.required = true;
      }

      // Add phi flag if needed
      if (question.isPHI) {
        questionObj.phi = true;
      }

      questions.push(questionObj);
    });
  }

  // Add patient details as a separate question if available
  if (
    formData.firstName ||
    formData.lastName ||
    formData.email ||
    formData.phoneNumber ||
    formData.dob ||
    formData.gender
  ) {
    questions.push({
      question: "Patient Details",
      answer: `${formData.firstName || ""} ${formData.lastName || ""}`.trim(),
      type: "TEXT",
    });
  }

  // Prepare patient case data according to the expected payload structure
  const patientCaseData = {
    firstName: formData.firstName || "John",
    lastName:
      formData.lastName ||
      "Test this must include the word Test until after both implementation and compliance review are complete",
    email: formData.email || "brand-new-email-every-time@example.com",
    phoneNumber: formatPhoneNumber(formData.phoneNumber) || "+10123456789",
    dob: formData.dob || "1990-01-01",
    gender: formData.gender || "FEMALE",
    paymentDescription: productName.value,
    paymentAmount: amount,
    stripeSetupId: stripeSetupId,
    shippingAddress: shippingAddress,
    formTitle: "GLP Weight Loss Intake Form",
    formDescription: "Some form description",
    promoCodes: promoCode.value ? { Promo: promoCode.value } : {},
    productBundleId: productId, // Use the productId from the route
    questions: questions,
  };

  // Call the patient case creation API through our server endpoint
  const response = await $fetch("/api/patient-case/create", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: { patientCaseData },
  });

  // Check if the response indicates success
  if (!response || response.error || response.status === "error") {
    throw new Error("Patient case creation failed");
  }

  return response;
};

// Retry payment
const retryPayment = () => {
  error.value = "";
  initializePayment();
};

// Lifecycle
onMounted(() => {
  initializePayment();
});

onUnmounted(() => {
  // Clean up Stripe elements
  if (addressElement.value) {
    addressElement.value.destroy();
  }
  if (paymentElement.value) {
    paymentElement.value.destroy();
  }
});
</script>

<style lang="scss" scoped>
@use "sass:color";
@use "@/assets/scss/variables" as *;

.payment-component {
  margin: 0 auto;
  margin-bottom: $spacing-2xl;
  padding: $spacing-2xl;
  background-color: $secondary-color;
  border-radius: $border-radius-xl;
  border: 1px solid $neutral-300;

  .payment-form {
    &.hidden {
      display: none;
    }
  }

  .payment-header {
    text-align: start;
    margin-bottom: $spacing-md;

    h2 {
      font-size: $font-size-2xl;
      font-weight: $font-weight-bold;
      color: $neutral-800;
      margin-bottom: 0;
      margin-top: 0;
    }

    .payment-subtitle {
      font-size: $font-size-base;
      color: $neutral-600;
      margin-top: 0;
      margin-bottom: 0;
      line-height: 1.5;
    }
  }

  .payment-content {
    .shipping-section,
    .payment-section {
      margin-bottom: $spacing-2xl;
      background-color: $secondary-color;

      h3 {
        font-size: $font-size-lg;
        font-weight: $font-weight-semibold;
        color: $neutral-800;
        margin-bottom: $spacing-xs;
      }

      p {
        font-size: $font-size-sm;
        color: $neutral-600;
        margin-bottom: $spacing-md;
      }

      .payment-notice {
        font-size: $font-size-sm;
        color: $neutral-700;
        font-weight: $font-weight-semibold;
        margin-top: $spacing-md;
        margin-bottom: 0;
        padding: $spacing-sm;
        background-color: color.adjust($primary-color, $lightness: 45%);
        border-left: 3px solid $primary-color;
        border-radius: $border-radius-sm;
      }
    }

    .promo-section {
      margin-bottom: $spacing-2xl;
      background-color: $secondary-color;

      h3 {
        font-size: $font-size-lg;
        font-weight: $font-weight-semibold;
        color: $neutral-800;
        margin-bottom: $spacing-xs;
      }

      .promo-input {
        width: 100%;
        padding: $spacing-md;
        border: 1px solid $neutral-300;
        border-radius: $border-radius-md;
        font-size: $font-size-base;
        font-family: $font-family-primary;
        background-color: white;
        transition: border-color 0.2s;

        &:focus {
          outline: none;
          border-color: $primary-color;
        }

        &::placeholder {
          color: $neutral-400;
        }
      }
    }

    .stripe-element {
      margin-bottom: $spacing-lg;
    }

    .payment-actions {
      text-align: center;
      margin-top: $spacing-2xl;

      .submit-payment-button {
        background-color: $primary-color;
        font-family: $font-family-primary;
        color: white;
        border: none;
        padding: $spacing-md $spacing-3xl;
        border-radius: $border-radius-full;
        font-size: $font-size-lg;
        font-weight: $font-weight-normal;
        cursor: pointer;
        transition: background-color 0.2s;

        &:hover:not(:disabled) {
          background-color: $primary-dark;
        }

        &:disabled {
          background-color: $neutral-400;
          cursor: not-allowed;
        }
      }
    }
  }

  .payment-processing,
  .payment-error {
    text-align: center;
    padding: $spacing-4xl 0;

    .processing-content,
    .error-content {
      margin: 0 auto;

      h2 {
        font-size: $font-size-2xl;
        font-weight: $font-weight-bold;
        color: $neutral-800;
        margin-bottom: $spacing-lg;
      }

      p {
        font-size: $font-size-base;
        color: $neutral-700;
        line-height: 1.6;
        margin-bottom: $spacing-md;
      }

      .retry-button {
        background-color: $primary-color;
        color: white;
        border: none;
        padding: $spacing-md $spacing-2xl;
        border-radius: $border-radius-full;
        font-size: $font-size-base;
        font-weight: $font-weight-semibold;
        cursor: pointer;
        transition: background-color 0.2s;

        &:hover {
          background-color: $primary-dark;
        }
      }
    }
  }

  .payment-error {
    .error-content {
      h2 {
        color: $error-color;
      }
    }
  }
}

// Responsive design
@media (max-width: $breakpoint-md) {
  .payment-component {
    padding: $spacing-xl;
    margin: 0 $spacing-md;

    .payment-header {
      h2 {
        font-size: $font-size-xl;
      }
    }

    .payment-content {
      .payment-actions {
        .submit-payment-button {
          width: 100%;
          padding: $spacing-md $spacing-xl;
        }
      }
    }
  }
}
</style>
