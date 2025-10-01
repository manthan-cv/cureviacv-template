<template>
  <div v-if="!showUserDetailForm && questions && questions.length > 0">
    <transition
      :name="direction === 'back' ? 'slide-back' : 'slide-forward'"
      mode="out-in"
    >
      <div
        v-if="visibleQuestions && visibleQuestions.length > 0"
        :key="visibleQuestions[0].id"
        class="question-container"
      >

        
        <!-- Question Component -->
        <component
          v-if="visibleQuestions[0]"
          :is="getComponent(visibleQuestions[0])"
          :question="visibleQuestions[0]"
          :required="visibleQuestions[0].required"
          :isPHI="visibleQuestions[0].isPHI"
          :hint="visibleQuestions[0].hint"
          :placeholder="visibleQuestions[0].placeholder"
          :renderMode="visibleQuestions[0].renderMode"
          :document="visibleQuestions[0].document"
          :index="visibleQuestions[0].index"
          v-model="responses[visibleQuestions[0].id]"
          v-bind="visibleQuestions[0].options ? { options: visibleQuestions[0].options } : {}"
        />
        
        <!-- Question Hint -->
        <div v-if="visibleQuestions[0].hint" class="question-hint">
          {{ visibleQuestions[0].hint }}
        </div>
        

        
        <div class="navigation-buttons">
          <BaseButton
            v-if="currentIndex > 0"
            variant="secondary"
            size="medium"
            @click="goBack"
          >
            Back
          </BaseButton>
          <BaseButton
            variant="primary"
            size="medium"
            :disabled="!canContinue"
            @click="goContinue"
          >
            Continue
          </BaseButton>
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted, onUnmounted, watchEffect } from "vue";
import BaseButton from "./BaseButton.vue";
import SingleSelect from "./form-fields/SingleSelect.vue";
import MultiSelect from "./form-fields/MultiSelect.vue";
import TextInput from "./form-fields/TextInput.vue";
import DatePicker from "./form-fields/DatePicker.vue";
import BooleanField from "./form-fields/BooleanField.vue";
import Radio from "./form-fields/Radio.vue";
import FileUpload from "./form-fields/FileUpload.vue";
import BMICalculator from "./form-fields/BMICalculator.vue";
import StatePicker from "./form-fields/StatePicker.vue";
import DateRange from "./form-fields/DateRange.vue";
import Statement from "./form-fields/Statement.vue";
import WidgetVisitType from "./form-fields/WidgetVisitType.vue";

const props = defineProps({
  questions: {
    type: Array,
    required: true,
    validator: (questions) => {
      // Validate question structure and handle __typename gracefully
      return questions.every(q => 
        q.id && 
        q.text && 
        q.type && 
        typeof q.required === 'boolean' &&
        typeof q.isPHI === 'boolean'
      );
    }
  },
});
const emit = defineEmits(["update:progress", "form:completed"]);

// Function to clear all form data from localStorage
const clearFormData = () => {
  try {
    localStorage.removeItem("form_responses");
    localStorage.removeItem("form_currentIndex");
    localStorage.removeItem("questions_with_answers");
    
    // Clear file storage for all file questions
    props.questions.forEach(q => {
      if (q.type === "FILE") {
        localStorage.removeItem(`files_${q.id}`);
        // Also clear any document-specific storage
        if (q.document && q.document.storageKey) {
          localStorage.removeItem(`document_${q.document.storageKey}`);
        }
      }
    });
    
    console.log("Form data cleared from localStorage");
  } catch (e) {
    console.error("Error clearing form data:", e);
  }
};

const responses = ref({});

// Calculate progress based on answered questions and current position
const calculateProgress = () => {
  if (!props.questions || props.questions.length === 0) {
    return { current: 0, total: 0, currentQuestion: 0 };
  }

  // Sort questions by index for proper progress calculation
  const sortedQuestions = [...props.questions].sort((a, b) => a.index - b.index);
  
  let answeredCount = 0;
  const totalQuestions = sortedQuestions.length;



  sortedQuestions.forEach((question) => {
    const answer = responses.value[question.id];
    
    // Check if question is answered
    if (answer !== undefined && answer !== null && answer !== '') {
      if (Array.isArray(answer)) {
        // For multi-select questions, check if at least one option is selected
        if (answer.length > 0) {
          answeredCount++;
        }
      } else {
        // For single value questions, check if not empty
        if (answer.toString().trim() !== '') {
          answeredCount++;
        }
      }
    }
  });

  const result = {
    current: answeredCount,
    total: totalQuestions,
    currentQuestion: currentIndex.value + 1
  };
  
  return result;
};

// Watch for changes in responses and update progress
watch(
  () => responses.value,
  () => {
    const progress = calculateProgress();
    emit("update:progress", progress);
    
    // Save to localStorage
    saveResponsesToLocalStorage();
    
    // Save simplified version for backend
    const simplified = props.questions.map((q) => ({
      question: q.text,
      type: q.type,
      options: q.options,
      answer: responses.value[q.id],
    }));

    const bmiQuestion = props?.questions.find((q) => q.type === "WIDGET_BMI");
    const bmiAnswer = responses.value[bmiQuestion?.id];

    if (bmiAnswer) {
      const feet = bmiAnswer?.heightFeet || "0";
      const inches = bmiAnswer?.heightInches || "0";
      const pounds = bmiAnswer?.weight || "0";
      const bmi = bmiAnswer?.bmi || "0";

      simplified.push({
        question: "What is your height and how much do you weigh?",
        answer: `${feet} Feet ${inches} Inches, ${pounds} Pounds${bmi ? `, ${bmi} BMI` : ""}`,
        type: "TEXT",
      });
    }

    localStorage.setItem("questions_with_answers", JSON.stringify(simplified));
  },
  { deep: true }
);

const currentIndex = ref(0);
const direction = ref("forward");

// Initialize progress when component mounts or questions change
watchEffect(() => {
  if (props.questions && props.questions.length > 0) {
    const progress = calculateProgress();
    emit("update:progress", progress);
  }
});

const saveResponsesToLocalStorage = () => {
  try {
    localStorage.setItem("form_responses", JSON.stringify(responses.value));
  } catch (e) {
    console.error("Failed to save responses to localStorage", e);
  }
};

watch(
  () => responses.value,
  () => {
    saveResponsesToLocalStorage();
  },
  { deep: true }
);

watch(
  () => currentIndex.value,
  (val) => {
    try {
      localStorage.setItem("form_currentIndex", val);
    } catch (e) {
      console.error("Failed to save currentIndex to localStorage", e);
    }
  }
);

const visibleQuestions = computed(() => {
  // Sort questions by index for proper ordering
  const sortedQuestions = [...props.questions].sort((a, b) => a.index - b.index);
  
  let idx = currentIndex.value;
  while (idx < sortedQuestions.length) {
    const q = sortedQuestions[idx];
    
    // If no condition, show the question
    if (!q.condition) return [q];

    // Check if condition is met
    const targetQuestion = sortedQuestions.find(
      (ques) => ques.index === q.condition.questionIndex
    );

    if (
      targetQuestion &&
      responses.value[targetQuestion.id] === q.condition.response
    ) {
      return [q];
    }
    idx++;
  }
  return [];
});

const canContinue = computed(() => {
  if (visibleQuestions.value.length === 0) return false;
  
  const question = visibleQuestions.value[0];
  const answer = responses.value[question.id];
  
  // If question is not required, allow continue
  if (!question.required) return true;
  
  // Simple validation: check if answer exists and has content
  if (!answer) return false;
  
  // For strings, check if not empty after trimming
  if (typeof answer === "string") {
    return answer.trim() !== "";
  }
  
  // For arrays, check if has items
  if (Array.isArray(answer)) {
    return answer.length > 0;
  }
  
  // For everything else, just check if it exists
  return answer !== undefined && answer !== null;
});

const showUserDetailForm = computed(() => {
  return currentIndex.value >= props.questions.length;
});

function goContinue() {

  let nextIndex = currentIndex.value + 1;

  while (nextIndex < props.questions.length) {
    const q = props.questions[nextIndex];
    if (!q.condition) break;

    const targetQuestion = props.questions.find(
      (ques) => ques.index === q.condition.questionIndex
    );

    if (!targetQuestion) break;

    if (responses.value[targetQuestion.id] === q.condition.response) break;

    nextIndex++;
  }

  if (nextIndex >= props.questions.length) {
    // Don't clear form data when form is completed - preserve for payment processing
    // clearFormData();
    emit("form:completed", true);
  }
  direction.value = "forward";
  currentIndex.value = nextIndex;
}

function goBack() {
  direction.value = "back";
  let prevIndex = currentIndex.value - 1;
  while (prevIndex >= 0) {
    const q = props.questions[prevIndex];
    if (!q.condition) break;
    const targetQuestion = props.questions.find(
      (ques) => ques.index === q.condition.questionIndex
    );
    if (!targetQuestion) break;
    if (responses.value[targetQuestion.id] === q.condition.response) {
      break;
    }
    prevIndex--;
  }
  if (prevIndex >= 0) {
    currentIndex.value = prevIndex;
  }
}

async function loadFilesFromStorage(questionId) {
  try {
    const stored = localStorage.getItem(`files_${questionId}`);
    return stored ? JSON.parse(stored) : [];
  } catch (e) {
    console.error("Failed to load files from storage", e);
    return [];
  }
}

onMounted(async () => {
  // Check if this is a page refresh and clear data if needed
  const isPageRefresh = performance.navigation.type === 1 || 
                       (window.performance && window.performance.navigation.type === 1);
  
  if (isPageRefresh) {
    console.log("Page refresh detected - clearing form data");
    clearFormData();
    return; // Don't load old data on refresh
  }
  
  try {
    const savedResponses = localStorage.getItem("form_responses");
    const parsed = savedResponses ? JSON.parse(savedResponses) : {};
    const fileQuestions = props.questions.filter((q) => q.type === "FILE");

    for (const q of fileQuestions) {
      const storedFiles = await loadFilesFromStorage(q.id);
      if (storedFiles.length > 0) {
        parsed[q.id] = storedFiles;
      }
    }
    
    responses.value = parsed;

    const savedIndex = localStorage.getItem("form_currentIndex");
    if (savedIndex) currentIndex.value = Number(savedIndex);
  } catch (e) {
    console.error("Error loading saved form data", e);
  }
});

// Clean up localStorage when component unmounts (except on form completion)
onUnmounted(() => {
  // Only clear if form wasn't completed
  if (currentIndex.value < props.questions.length) {
    console.log("Component unmounted without completion - clearing form data");
    clearFormData();
  }
});

// Handle page visibility change (user switches tabs or minimizes browser)
onMounted(() => {
  const handleVisibilityChange = () => {
    if (document.hidden && currentIndex.value < props.questions.length) {
      // User switched away from the form - clear data after a delay
      setTimeout(() => {
        if (document.hidden && currentIndex.value < props.questions.length) {
          console.log("User left form page - clearing data");
          clearFormData();
        }
      }, 30000); // 30 second delay
    }
  };
  
  const handleBeforeUnload = (_event) => {
    if (currentIndex.value < props.questions.length) {
      // User is leaving the page - clear data
      clearFormData();
    }
  };
  
  document.addEventListener('visibilitychange', handleVisibilityChange);
  window.addEventListener('beforeunload', handleBeforeUnload);
  
  // Cleanup event listeners
  onUnmounted(() => {
    document.removeEventListener('visibilitychange', handleVisibilityChange);
    window.removeEventListener('beforeunload', handleBeforeUnload);
  });
});

// Manual reset function that can be called from parent components
const resetForm = () => {
  responses.value = {};
  currentIndex.value = 0;
  direction.value = "forward";
  clearFormData();
  console.log("Form manually reset");
};

// Enhanced document handling for file uploads and document-specific features
const getDocumentConfig = (question) => {
  if (!question.document) return null;
  
  return {
    allowedTypes: question.document.allowedTypes || ['*/*'],
    maxSize: question.document.maxSize || '10MB',
    description: question.document.description || '',
    validationRules: question.document.validationRules || [],
    storageKey: question.document.storageKey || question.id,
    group: question.document.group || null,
    section: question.document.section || null
  };
};

// Expose functions to parent components
defineExpose({
  resetForm,
  getDocumentConfig,
  getCurrentQuestion: () => visibleQuestions.value[0] || null,
  getQuestionMetadata: (questionId) => {
    const question = props.questions.find(q => q.id === questionId);
    if (!question) return null;
    
    return {
      id: question.id,
      text: question.text,
      type: question.type,
      required: question.required,
      isPHI: question.isPHI,
      hint: question.hint,
      placeholder: question.placeholder,
      renderMode: question.renderMode,
      document: question.document,
      index: question.index,
      options: question.options
    };
  }
});

function getComponent(question) {
  switch (question.type) {
    case "SINGLESELECT":
      // Properly handle renderMode for different display styles
      switch (question.renderMode) {
        case "CHECKBOXES":
          return Radio;
        case "DROPDOWN":
        case null:
        case undefined:
        default:
          return SingleSelect;
      }
    case "MULTISELECT":
      // Handle different render modes for multiselect
      switch (question.renderMode) {
        case "CHECKBOXES":
        case null:
        case undefined:
        default:
          return MultiSelect;
      }
    case "TEXT":
      // Handle different render modes for text input
      switch (question.renderMode) {
        case "TEXTAREA":
          return TextArea; // Would need to create this component
        case "PASSWORD":
          return PasswordInput; // Would need to create this component
        case "EMAIL":
          return EmailInput; // Would need to create this component
        case null:
        case undefined:
        default:
          return TextInput;
      }
    case "DATERANGE":
      return DateRange;
    case "WIDGET_VISIT_TYPE":
      return WidgetVisitType;
    case "DATE":
      return DatePicker;
    case "WIDGET_STATE_PICKER":
      return StatePicker;
    case "FILE":
      return FileUpload;
    case "WIDGET_BMI":
      return BMICalculator;
    case "BOOLEAN":
      return BooleanField;
    case "STATEMENT":
      return Statement;
    default:
      return TextInput;
  }
}
</script>

<style lang="scss" scoped>
@use "@/assets/scss/variables" as *;

.dynamic-form {
  max-width: 800px;
  margin: 0 auto;
  padding: $spacing-xl;
  
  @media (max-width: 768px) {
    padding: $spacing-md;
  }
}

.form-header {
  text-align: center;
  margin-bottom: $spacing-xl;
  
  .form-title {
    font-size: $font-size-2xl;
    font-weight: $font-weight-bold;
    color: $neutral-800;
    margin-bottom: $spacing-md;
  }
  
  .form-subtitle {
    font-size: $font-size-lg;
    color: $neutral-600;
    line-height: $line-height-relaxed;
  }
}

.progress-bar {
  margin-bottom: $spacing-xl;
  
  .progress-container {
    background-color: $neutral-200;
    border-radius: $border-radius-full;
    height: 8px;
    overflow: hidden;
    
    .progress-fill {
      background-color: $primary-color;
      height: 100%;
      transition: width 0.3s ease;
    }
  }
  
  .progress-text {
    text-align: center;
    margin-top: $spacing-sm;
    font-size: $font-size-sm;
    color: $neutral-600;
  }
}

.question-container {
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
}



.question-hint {
  margin-top: $spacing-md;
  padding: $spacing-md;
  background-color: $primary-light;
  border-left: 4px solid $primary-color;
  border-radius: $border-radius-md;
  font-size: $font-size-sm;
  color: $neutral-700;
  line-height: $line-height-relaxed;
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

.completion-message {
  text-align: center;
  padding: $spacing-2xl;
  
  .completion-icon {
    font-size: 64px;
    color: $success-color;
    margin-bottom: $spacing-lg;
  }
  
  .completion-title {
    font-size: $font-size-2xl;
    font-weight: $font-weight-bold;
    color: $neutral-800;
    margin-bottom: $spacing-md;
  }
  
  .completion-text {
    font-size: $font-size-lg;
    color: $neutral-600;
    line-height: $line-height-relaxed;
    margin-bottom: $spacing-xl;
  }
}

.error-message {
  background-color: $error-color;
  color: white;
  padding: $spacing-md;
  border-radius: $border-radius-lg;
  margin-bottom: $spacing-lg;
  text-align: center;
}



.mb-4 {
  margin-bottom: $spacing-md;
}

.mt-8 {
  margin-top: $spacing-2xl;
}

.gap-3 {
  gap: $spacing-sm;
}

.flex {
  display: flex;
}

.justify-end {
  justify-content: flex-end;
}

.loading-state {
  text-align: center;
  padding: $spacing-2xl;
  
  .loading-spinner {
    width: 40px;
    height: 40px;
    border: 4px solid $neutral-200;
    border-top: 4px solid $primary-color;
    border-radius: 50%;
    animation: spin 1s linear infinite;
    margin: 0 auto $spacing-md;
  }
  
  p {
    color: $neutral-600;
    font-size: $font-size-base;
  }
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

// Question transition animations - Vertical slide up/down
.slide-forward-enter-active,
.slide-forward-leave-active,
.slide-back-enter-active,
.slide-back-leave-active {
  transition: all 0.4s ease-in-out;
}

.slide-forward-enter-from {
  opacity: 0;
  transform: translateY(30px);
}

.slide-forward-leave-to {
  opacity: 0;
  transform: translateY(-30px);
}

.slide-back-enter-from {
  opacity: 0;
  transform: translateY(-30px);
}

.slide-back-leave-to {
  opacity: 0;
  transform: translateY(30px);
}

.slide-forward-enter-to,
.slide-forward-leave-from,
.slide-back-enter-to,
.slide-back-leave-from {
  opacity: 1;
  transform: translateY(0);
}
</style>
