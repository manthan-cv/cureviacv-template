<template>
  <div class="questionnaire-page">
    <!-- Header -->
    <QuestionnaireHeader @show-help="showHelpModal = true" @go-back="goBack" />

    <!-- Help Modal -->
    <HelpModal
      :is-visible="showHelpModal"
      :phone-number="helpPhoneNumber"
      @close="showHelpModal = false"
    />

    <!-- Main Content - Only show when no payment status is displayed -->
    <main class="questionnaire-main">
      <div class="container">
        <div
          v-if="!isPatientCaseCreated && !paymentError && !patientCaseError"
          class="main-content"
        >
          <!-- Title -->
          <h1 v-if="!showPayment" class="page-title">Patient Intake</h1>

          <!-- Instructions -->
          <div v-if="!showPayment" class="instructions">
            <p class="instruction-text">
              Please fill out the information below. This information will help
              your physician decide on the best treatment for you. It is
              important that you are as truthful and complete as possible as
              this information will be used to determine the safety of different
              options of treatment. If you are missing some information, such as
              the names and dosages of all medications you are currently taking,
              please come back and fill out the information after you have
              gathered all the details.
            </p>

            <div class="phi-notice">
              <img
                src="/images/Group_1Group.png"
                alt="PHI Icon"
                class="phi-icon"
              />
              <span class="phi-text">
                These answers to questions might contain
                <span class="phi-highlight">Protected Health Information</span>
                data (restricted access by {{ siteName }} team)
              </span>
            </div>
          </div>

          <!-- Progress Indicator -->
          <div
            v-if="
              !showPayment &&
              !showPatientDetails &&
              regularQuestions &&
              regularQuestions.length > 0 &&
              formProgress.total > 0
            "
            class="progress-indicator"
          >
            <div class="progress-text">
              {{ formProgress.current || 1 }}/{{ formProgress.total }}
            </div>
            <div class="progress-bar">
              <div
                class="progress-fill"
                :style="{
                  width: `${Math.min(
                    ((formProgress.current || 1) / formProgress.total) * 100,
                    100
                  )}%`,
                }"
              ></div>
            </div>
          </div>

          <!-- Payment Component -->
          <div v-if="showPayment" class="payment-section">
            <PaymentComponent
              :amount="productAmount"
              :form-data="completeFormData"
              @success="handlePaymentSuccess"
              @error="handlePaymentError"
            />
          </div>

          <!-- Questionnaire Form -->
          <div
            v-else-if="
              !isLoading &&
              sortedQuestions &&
              sortedQuestions.length > 0 &&
              regularQuestions &&
              regularQuestions.length > 0
            "
            class="questionnaire-form"
          >
            <!-- Dynamic Form for Regular Questions -->
            <DynamicForm
              v-if="!showPatientDetails"
              :questions="regularQuestions"
              @update:progress="updateProgress"
              @form:completed="handleFormCompleted"
            />

            <!-- Patient Details Form -->
            <div v-else class="patient-details-section">
              <div class="question-header">
                <h3 class="question-text">
                  {{ sortedQuestions[sortedQuestions.length - 1].text }}
                  <span
                    v-if="sortedQuestions[sortedQuestions.length - 1].required"
                    class="required-indicator"
                    >*</span
                  >
                  <img
                    v-if="sortedQuestions[sortedQuestions.length - 1].isPHI"
                    src="/images/Group_1Group.png"
                    alt="PHI Icon"
                    class="phi-icon-small"
                  />
                </h3>

                <p
                  v-if="sortedQuestions[sortedQuestions.length - 1].hint"
                  class="question-hint"
                >
                  {{ sortedQuestions[sortedQuestions.length - 1].hint }}
                </p>
              </div>

              <PatientDetailsInput
                v-model="patientDetailsData"
                :errors="patientDetailsErrors"
              />

              <!-- Navigation for Patient Details -->
              <div class="navigation-buttons">
                <BaseButton
                  variant="secondary"
                  size="medium"
                  @click="goBackToQuestions"
                >
                  Back
                </BaseButton>
                <BaseButton
                  variant="primary"
                  size="medium"
                  :disabled="!isPatientDetailsComplete()"
                  @click="handlePatientDetailsSubmit"
                >
                  Continue
                </BaseButton>
              </div>
            </div>
          </div>

          <!-- Loading State -->
          <LoadingSpinner
            v-if="isLoading || !sortedQuestions || sortedQuestions.length === 0"
            message="Loading questionnaire..."
          />
        </div>
      </div>
    </main>

    <!-- Success State - Only show when both payment and patient case creation succeed -->
    <div v-if="isPatientCaseCreated" class="patient-case-success">
      <div class="success-content">
        <div class="success-icon">
          <svg
            width="64"
            height="64"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle
              cx="12"
              cy="12"
              r="10"
              stroke="#10B981"
              stroke-width="2"
              fill="none"
            />
            <path
              d="M9 12l2 2 4-4"
              stroke="#10B981"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </div>
        <h2>Patient Case Created Successfully!</h2>
        <p>
          Your payment has been processed and your patient case has been created
          successfully.
        </p>
        <p>We will review your information and contact you soon.</p>
        <button @click="goBack" class="back-button">Back to Home</button>
      </div>
    </div>

    <!-- Payment Error State -->
    <div v-else-if="paymentError" class="error-state">
      <div class="error-content">
        <div class="error-icon">
          <svg
            width="64"
            height="64"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle
              cx="12"
              cy="12"
              r="10"
              stroke="#EF4444"
              stroke-width="2"
              fill="none"
            />
            <path
              d="M15 9l-6 6M9 9l6 6"
              stroke="#EF4444"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </div>
        <h2>Payment Failed</h2>
        <p>{{ paymentError }}</p>
        <div class="error-actions">
          <button @click="retryPayment" class="retry-button">Try Again</button>
          <button @click="goBack" class="back-button">Back to Home</button>
        </div>
      </div>
    </div>

    <!-- Patient Case Creation Error State -->
    <div v-else-if="patientCaseError" class="error-state">
      <div class="error-content">
        <div class="error-icon">
          <svg
            width="64"
            height="64"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle
              cx="12"
              cy="12"
              r="10"
              stroke="#EF4444"
              stroke-width="2"
              fill="none"
            />
            <path
              d="M15 9l-6 6M9 9l6 6"
              stroke="#EF4444"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </div>
        <h2>Patient Case Creation Failed</h2>
        <p class="error-note">
          Your payment was successful, but we encountered an issue creating your
          patient case. Please contact support.
        </p>
        <div class="error-actions">
          <button @click="contactSupport" class="support-button">
            Contact Support
          </button>
          <button @click="goBack" class="back-button">Back to Home</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watchEffect, onMounted } from "vue";
import { useOrganizationState } from "@/composables/useOrganizationState";
import { useFormState } from "@/composables/useFormState";
import { DEFAULT_CONTACT_DETAILS } from "@/constants/contact";
import QuestionnaireHeader from "@/components/QuestionnaireHeader.vue";
import HelpModal from "@/components/HelpModal.vue";
import PatientDetailsInput from "@/components/PatientDetailsInput.vue";
import PaymentComponent from "@/components/PaymentComponent.vue";
import LoadingSpinner from "@/components/LoadingSpinner.vue";
import DynamicForm from "@/components/DynamicForm.vue";
import BaseButton from "@/components/BaseButton.vue";

// Route and router
const route = useRoute();
const router = useRouter();
const productId = route.params.productId;

// State
const showHelpModal = ref(false);
const formData = ref({});
const isPaymentComplete = ref(false);
const isPatientCaseCreated = ref(false);
const showPayment = ref(false);
const showPatientDetails = ref(false);
const paymentError = ref("");
const patientCaseError = ref("");
const formProgress = ref({ current: 0, total: 0 });
const patientDetailsData = ref({
  firstName: "",
  lastName: "",
  email: "",
  phoneNumber: "",
  dobYear: "",
  dobMonth: "",
  dobDay: "",
  gender: "",
  consent: false,
});

const patientDetailsErrors = ref({});

// Get organization data
const { organizationData } = useOrganizationState();

// Get runtime config for site name
const config = useRuntimeConfig();
const siteName = config.public.siteName || DEFAULT_CONTACT_DETAILS.siteName;

// Get form data with SSR
const { questions, isLoading } = useFormState(productId);

// Computed properties
const sortedQuestions = computed(() => {
  if (!questions.value) return [];
  const baseQuestions = [...questions.value].sort(
    (a, b) => (a.index || 0) - (b.index || 0)
  );

  // Add final patient details question at the end
  const finalQuestion = {
    id: "patient-details-final",
    text: "Patient Details",
    type: "PATIENT_DETAILS",
    required: true,
    index: baseQuestions.length,
    isPHI: true,
    hint: "Please provide your personal information to complete the questionnaire.",
  };

  return [...baseQuestions, finalQuestion];
});

// Regular questions (excluding patient details)
const regularQuestions = computed(() => {
  if (!questions.value) return [];
  return [...questions.value].sort((a, b) => (a.index || 0) - (b.index || 0));
});

// Product amount
const productAmount = computed(() => {
  const product = organizationData.value?.productBundles?.find(
    (bundle) => bundle.id === productId
  );
  return product?.price || 0;
});

// Complete form data
const completeFormData = computed(() => {
  const baseData = { ...formData.value };

  // Add patient details
  if (patientDetailsData.value.firstName) {
    baseData.firstName = patientDetailsData.value.firstName;
    baseData.lastName = patientDetailsData.value.lastName;
    baseData.email = patientDetailsData.value.email;
    baseData.phoneNumber =
      patientDetailsData.value.phoneNumberInternational ||
      patientDetailsData.value.phoneNumber;
    baseData.dob = `${
      patientDetailsData.value.dobYear
    }-${patientDetailsData.value.dobMonth
      .toString()
      .padStart(2, "0")}-${patientDetailsData.value.dobDay
      .toString()
      .padStart(2, "0")}`;
    baseData.gender = patientDetailsData.value.gender;
  }

  return baseData;
});

// Help modal state
const helpPhoneNumber = computed(() => {
  return (
    organizationData.value?.phoneNumber ||
    config.public.phoneNumber ||
    DEFAULT_CONTACT_DETAILS.phoneNumber
  );
});

// Methods
const goBack = () => {
  router.back();
};

// Dynamic form handlers
const updateProgress = (progress) => {
  console.log("DynamicForm progress update:", progress);
  // Update progress indicator
  formProgress.value = progress;
};

const handleFormCompleted = () => {
  showPatientDetails.value = true;
  // Reset progress for patient details
  formProgress.value = {
    current: 0,
    total: 1,
  };
};

const handlePatientDetailsSubmit = () => {
  if (isPatientDetailsComplete()) {
    // Merge dynamic form responses with patient details
    const dynamicFormResponses = JSON.parse(
      localStorage.getItem("form_responses") || "{}"
    );
    formData.value = { ...dynamicFormResponses };

    // Add patient details
    if (patientDetailsData.value.firstName) {
      formData.value.firstName = patientDetailsData.value.firstName;
      formData.value.lastName = patientDetailsData.value.lastName;
      formData.value.email = patientDetailsData.value.email;
      formData.value.phoneNumber =
        patientDetailsData.value.phoneNumberInternational ||
        patientDetailsData.value.phoneNumber;
      formData.value.dob = `${
        patientDetailsData.value.dobYear
      }-${patientDetailsData.value.dobMonth
        .toString()
        .padStart(2, "0")}-${patientDetailsData.value.dobDay
        .toString()
        .padStart(2, "0")}`;
      formData.value.gender = patientDetailsData.value.gender;
    }

    // Update progress to show completion
    formProgress.value = {
      current: 1,
      total: 1,
    };

    // Proceed to payment
    showPayment.value = true;
  }
};

const goBackToQuestions = () => {
  showPatientDetails.value = false;
  // Restore progress to dynamic form
  if (questions.value && questions.value.length > 0) {
    formProgress.value = {
      current: 0,
      total: questions.value.length,
    };
  }
};

const isPatientDetailsComplete = () => {
  return (
    patientDetailsData.value.firstName?.trim() &&
    patientDetailsData.value.lastName?.trim() &&
    patientDetailsData.value.email?.trim() &&
    patientDetailsData.value.phoneNumber?.trim() &&
    patientDetailsData.value.dobYear &&
    patientDetailsData.value.dobMonth &&
    patientDetailsData.value.dobDay &&
    patientDetailsData.value.gender &&
    patientDetailsData.value.consent
  );
};

// Payment handlers
const handlePaymentSuccess = async (setupIntent) => {
  console.log("Payment and patient case creation successful:", setupIntent);
  isPatientCaseCreated.value = true;
  showPayment.value = false;
  isPaymentComplete.value = false;
  paymentError.value = "";
  patientCaseError.value = "";

  // Scroll to top to show success message
  window.scrollTo({ top: 0, behavior: "smooth" });
};

const handlePaymentError = (error) => {
  console.error("Payment error:", error);
  if (error.type === "payment") {
    // Payment failed - show payment error
    paymentError.value = error.message || "Payment failed. Please try again.";
    showPayment.value = false;
    isPaymentComplete.value = false;
    isPatientCaseCreated.value = false;
  } else if (error.type === "patientCase") {
    // Payment succeeded but patient case creation failed
    patientCaseError.value =
      error.message ||
      "Something went wrong while creating patient case. Please contact support.";
    showPayment.value = false;
    isPaymentComplete.value = false;
    isPatientCaseCreated.value = false;
  } else {
    // Handle other types of errors
    paymentError.value =
      error.message || "An error occurred. Please try again.";
    showPayment.value = false;
    isPaymentComplete.value = false;
    isPatientCaseCreated.value = false;
  }

  // Scroll to top to show error message
  window.scrollTo({ top: 0, behavior: "smooth" });
};

const retryPayment = () => {
  paymentError.value = "";
  showPayment.value = true;
  isPaymentComplete.value = false;
};

const contactSupport = () => {
  // You can implement this to open a support modal or redirect to contact page
  window.open(
    `mailto:${
      organizationData.value?.email ||
      config.public.supportEmail ||
      DEFAULT_CONTACT_DETAILS.supportEmail
    }?subject=Patient Case Creation Issue`,
    "_blank"
  );
};

// Initialize form data when questions load
watchEffect(() => {
  if (questions.value && questions.value.length > 0) {
    questions.value.forEach((question) => {
      if (!(question.id in formData.value)) {
        if (question.type === "MULTISELECT") {
          formData.value[question.id] = [];
        } else {
          formData.value[question.id] = "";
        }
      }
    });
  }
});

// Initialize progress when questions are loaded
onMounted(() => {
  if (questions.value && questions.value.length > 0) {
    formProgress.value.total = questions.value.length;
  }
});

// Watch for questions changes to update progress
watchEffect(() => {
  if (questions.value && questions.value.length > 0) {
    // Only set total if it hasn't been set by DynamicForm yet
    if (formProgress.value.total === 0) {
      formProgress.value.total = questions.value.length;
    }
  }
});
</script>

<style lang="scss" scoped>
@use "sass:color";
@use "@/assets/scss/variables" as *;

.questionnaire-page {
  min-height: 100vh;
  background-color: white;
  width: 100%;
  max-width: 100vw;
  overflow-x: hidden;
}

.questionnaire-main {
  padding-top: $spacing-2xl;
  width: 100%;
  max-width: 100vw;
  overflow-x: hidden;

  .container {
    max-width: 800px;
    margin: 0 auto;
    padding: 0 $spacing-md;

    @media (max-width: $breakpoint-md) {
      padding: 0 $spacing-md;
    }

    @media (max-width: $breakpoint-sm) {
      padding: 0 $spacing-md;
    }
  }

  .page-title {
    font-size: $font-size-3xl;
    font-weight: $font-weight-bold;
    color: $neutral-800;
    margin-bottom: $spacing-xs;
    margin-top: 0;
  }

  .instructions {
    margin-bottom: $spacing-lg;

    .instruction-text {
      font-size: $font-size-base;
      color: $neutral-600;
      line-height: 1.6;
      margin-bottom: $spacing-lg;
      margin-top: $spacing-xs;
      max-width: 800px;
      margin-left: auto;
      margin-right: auto;
    }

    .phi-notice {
      display: flex;
      align-items: center;
      gap: $spacing-sm;
      justify-content: center;
      padding: $spacing-md;
      background-color: $secondary-color;
      border: 1px solid $neutral-300;
      border-radius: $border-radius-lg;
      max-width: 800px;
      margin: 0 auto;

      .phi-icon {
        height: 20px;
        width: auto;
      }

      .phi-text {
        font-size: $font-size-sm;
        color: $neutral-600;

        .phi-highlight {
          color: $primary-color;
          font-weight: $font-weight-semibold;
        }
      }
    }
  }

  .no-questions-state {
    text-align: center;
    padding: $spacing-4xl 0;
  }
}

.progress-indicator {
  max-width: 800px;
  margin: 0 auto $spacing-2xl;

  .progress-text {
    font-size: $font-size-sm;
    color: $neutral-600;
    margin-bottom: $spacing-sm;
    text-align: center;
  }

  .progress-bar {
    width: 100%;
    height: 4px;
    background-color: $neutral-200;
    border-radius: $border-radius-full;
    overflow: hidden;

    .progress-fill {
      height: 100%;
      background-color: $primary-color;
      transition: width 0.3s ease-in-out;
    }
  }
}

.questionnaire-form {
  max-width: 800px;
  margin: 0 auto;
  width: 100%;
  max-width: 100vw;
  overflow-x: hidden;

  .question-section {
    margin-bottom: $spacing-2xl;
  }

  .question-card {
    background-color: $secondary-color;
    border: 1px solid $neutral-300;
    border-radius: $border-radius-xl;
    padding: $spacing-md $spacing-xl $spacing-xl $spacing-xl;
    font-family: $font-family-primary;

    .question-header {
      margin-bottom: $spacing-lg;
    }

    .question-text {
      font-size: $font-size-lg;
      font-weight: $font-weight-semibold;
      color: $neutral-800;
      margin-bottom: $spacing-xs;
      line-height: 1.4;
      font-family: $font-family-primary;

      .required-indicator {
        color: $primary-color;
      }
    }

    .phi-icon-small {
      width: 16px;
      height: 18px;
      margin-left: $spacing-xs;
      vertical-align: middle;
    }

    .question-hint {
      font-size: $font-size-sm;
      color: $neutral-600;
      margin-top: $spacing-xs;
      margin-bottom: $spacing-lg;
      font-family: $font-family-primary;
      font-style: italic;
    }
  }
}

// Fade transition
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease-in-out, transform 0.3s ease-in-out;
}

.fade-enter-from {
  opacity: 0;
  transform: translateY(20px);
}

.fade-leave-to {
  opacity: 0;
  transform: translateY(-20px);
}

// Success and Error States
.success-state,
.payment-processing-state,
.payment-error-state,
.patient-case-success,
.error-state {
  text-align: center;
  padding: $spacing-4xl 0;

  .success-content,
  .payment-content,
  .error-content {
    max-width: 600px;
    margin: 0 auto;

    .success-icon,
    .error-icon {
      margin-bottom: $spacing-lg;

      svg {
        width: 64px;
        height: 64px;
        margin: 0 auto;
      }
    }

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

    .error-note {
      font-size: $font-size-sm;
      color: $neutral-600;
      font-style: italic;
      margin-bottom: $spacing-lg;
    }

    .patient-case-status {
      margin-top: $spacing-xl;

      .status-indicator {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: $spacing-sm;
        color: $neutral-600;
        font-size: $font-size-base;

        .spinner {
          width: 20px;
          height: 20px;
          border: 2px solid $neutral-200;
          border-top: 2px solid $primary-color;
          border-radius: 50%;
          animation: spin 1s linear infinite;
        }
      }
    }

    .error-actions {
      display: flex;
      gap: $spacing-md;
      justify-content: center;
      margin-top: $spacing-xl;

      @media (max-width: $breakpoint-md) {
        flex-direction: column;
        align-items: center;
      }
    }

    .back-button,
    .retry-button,
    .support-button {
      background-color: $primary-color;
      font-family: $font-family-primary;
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

    .retry-button {
      background-color: $primary-color;
    }

    .support-button {
      background-color: $secondary-color;
      color: $neutral-800;
      border: 1px solid $neutral-300;

      &:hover {
        background-color: $neutral-200;
      }
    }

    .continue-button {
      background-color: $primary-color;
      font-family: $font-family-primary;
      color: white;
      border: none;
      padding: $spacing-md $spacing-2xl;
      border-radius: $border-radius-full;
      font-size: $font-size-base;
      font-weight: $font-weight-semibold;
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

.payment-error-state,
.error-state {
  .error-content {
    h2 {
      color: $error-color;
    }
  }
}

// Spinner animation
@keyframes spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}

// Patient details section
.patient-details-section {
  background-color: $secondary-color;
  border: 1px solid $neutral-300;
  border-radius: $border-radius-xl;
  padding: $spacing-xl;
  margin-bottom: $spacing-2xl;
  font-family: $font-family-primary;

  @media (max-width: $breakpoint-md) {
    padding: $spacing-lg;
    margin-bottom: $spacing-xl;
  }

  .question-header {
    margin-bottom: $spacing-lg;

    .question-text {
      font-size: $font-size-lg;
      font-weight: $font-weight-semibold;
      color: $neutral-800;
      line-height: 1.4;
      margin-bottom: $spacing-xs;
      font-family: $font-family-primary;

      .required-indicator {
        color: $primary-color;
      }
    }

    .phi-icon-small {
      width: 16px;
      height: 18px;
      margin-left: $spacing-xs;
      vertical-align: middle;
    }

    .question-hint {
      color: $neutral-600;
      font-size: $font-size-sm;
      margin-top: $spacing-xs;
      margin-bottom: $spacing-lg;
      font-family: $font-family-primary;
      line-height: 1.5;
    }
  }

  .navigation-buttons {
    display: flex;
    gap: $spacing-sm;
    justify-content: flex-end;
    margin-top: $spacing-2xl;

    @media (max-width: $breakpoint-md) {
      flex-direction: column;
    }
  }
}

// Responsive design
@media (max-width: $breakpoint-md) {
  .questionnaire-main {
    padding: $spacing-lg 0;
    width: 100%;
    overflow-x: hidden;

    .page-title {
      font-size: $font-size-3xl;
    }

    .instructions {
      .instruction-text {
        font-size: $font-size-sm;
      }
    }
  }

  .questionnaire-form {
    .question-card {
      padding: $spacing-xl;

      .question-text {
        font-size: $font-size-base;
      }
    }
  }

  .patient-details-section {
    padding: $spacing-lg;

    .question-header {
      .question-text {
        font-size: $font-size-lg;
      }
    }

    .navigation-buttons {
      flex-direction: column;

      .back-button,
      .continue-button {
        width: 100%;
        margin-bottom: $spacing-sm;
      }
    }
  }
}
</style>
