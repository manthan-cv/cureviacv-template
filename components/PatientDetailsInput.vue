<template>
  <div class="patient-details-input">
    <!-- Personal Information -->
    <div class="form-section">
      <h3 class="section-title">Personal Information</h3>
      
      <div class="form-row">
        <div class="form-group">
          <label for="finalFirstName">First Name</label>
          <input 
            id="finalFirstName"
            v-model="formData.firstName"
            type="text"
            placeholder="First Name"
            :class="{ 'error': errors.firstName }"
            @input="validateFirstName"
            @blur="validateFirstName"
            required
          />
          <span v-if="errors.firstName" class="error-message">
            {{ errors.firstName }}
          </span>
        </div>
        
        <div class="form-group">
          <label for="finalLastName">Last Name</label>
          <input 
            id="finalLastName"
            v-model="formData.lastName"
            type="text"
            placeholder="Last Name"
            :class="{ 'error': errors.lastName }"
            @input="validateLastName"
            @blur="validateLastName"
            required
          />
          <span v-if="errors.lastName" class="error-message">
            {{ errors.lastName }}
          </span>
        </div>
      </div>
      
      <div class="form-row">
        <div class="form-group">
          <label for="finalEmail">Email</label>
          <input 
            id="finalEmail"
            v-model="formData.email"
            type="email"
            placeholder="Email"
            :class="{ 'error': errors.email }"
            @input="validateEmail"
            @blur="validateEmail"
            required
          />
          <span v-if="errors.email" class="error-message">
            {{ errors.email }}
          </span>
        </div>
        
        <div class="form-group">
          <label for="finalPhoneNumber">Phone No. in US Format</label>
          <input 
            id="finalPhoneNumber"
            v-model="formData.phoneNumber"
            type="tel"
            placeholder="(555) 123-4567"
            :class="{ 'error': errors.phoneNumber }"
            @input="formatPhoneNumber"
            @blur="validatePhoneNumber"
            maxlength="14"
            required
          />
          <span v-if="errors.phoneNumber" class="error-message">
            {{ errors.phoneNumber }}
          </span>
        </div>
      </div>
    </div>
    
    <!-- Date of Birth -->
    <div class="form-section">
      <h3 class="section-title">Your date of birth</h3>
      <div class="dob-row">
        <div class="form-group">
          <label for="finalDobYear">Year</label>
          <select 
            id="finalDobYear"
            v-model="formData.dobYear"
            :class="{ 'error': errors.dob }"
            @change="validateDateOfBirth"
            required
          >
            <option value="">YYYY</option>
            <option v-for="year in 124" :key="year" :value="new Date().getFullYear() - year + 1">
              {{ new Date().getFullYear() - year + 1 }}
            </option>
          </select>
        </div>
        
        <div class="form-group">
          <label for="finalDobMonth">Month</label>
          <select 
            id="finalDobMonth"
            v-model="formData.dobMonth"
            :class="{ 'error': errors.dob }"
            @change="validateDateOfBirth"
            required
          >
            <option value="">MM</option>
            <option v-for="month in 12" :key="month" :value="month">
              {{ month.toString().padStart(2, '0') }}
            </option>
          </select>
        </div>
        
        <div class="form-group">
          <label for="finalDobDay">Day</label>
          <select 
            id="finalDobDay"
            v-model="formData.dobDay"
            :class="{ 'error': errors.dob }"
            @change="validateDateOfBirth"
            required
          >
            <option value="">DD</option>
            <option v-for="day in 31" :key="day" :value="day">
              {{ day.toString().padStart(2, '0') }}
            </option>
          </select>
        </div>
      </div>
      <span v-if="errors.dob" class="error-message">
        {{ errors.dob }}
      </span>
    </div>
    
    <!-- Gender -->
    <div class="form-section">
      <h3 class="section-title">What was your gender assigned at birth?*</h3>
      <div class="form-group">
        <select 
          v-model="formData.gender"
          :class="{ 'error': errors.gender }"
          @change="validateGender"
        >
          <option value="">Gender at Birth</option>
          <option value="MALE">Male</option>
          <option value="FEMALE">Female</option>
        </select>
        <span v-if="errors.gender" class="error-message">
          {{ errors.gender }}
        </span>
      </div>
    </div>
    
    <!-- Consent and Agreement -->
    <div class="form-section">
      <div class="consent-group">
        <label class="checkbox-label">
          <input 
            type="checkbox"
            v-model="formData.consent"
            :class="{ 'error': errors.consent }"
            @change="validateConsent"
          />
          <span class="checkbox-text">
            I expressly consent to receive emails & text messages in accordance with these 
            <a href="#" class="link">TCPA</a> terms.
          </span>
        </label>
        <span v-if="errors.consent" class="error-message">
          {{ errors.consent }}
        </span>
      </div>
      
      <p class="agreement-text">
        By using the CareValidate platform you agree to our 
        <a href="#" class="link">Terms of Service</a> and 
        <a href="#" class="link">Privacy Policy</a>.
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  modelValue: {
    type: Object,
    default: () => ({
      firstName: '',
      lastName: '',
      email: '',
      phoneNumber: '',
      dobYear: '',
      dobMonth: '',
      dobDay: '',
      gender: '',
      consent: false
    })
  },
  errors: {
    type: Object,
    default: () => ({})
  }
})

const emit = defineEmits(['update:modelValue'])

const formData = ref({ ...props.modelValue })

// Validation functions
const validateFirstName = () => {
  if (!formData.value.firstName?.trim()) {
    emit('update:modelValue', { ...formData.value, _firstNameError: 'First Name is required' })
    return false
  }
  if (formData.value.firstName.trim().length < 2) {
    emit('update:modelValue', { ...formData.value, _firstNameError: 'First Name must be at least 2 characters' })
    return false
  }
  emit('update:modelValue', { ...formData.value, _firstNameError: null })
  return true
}

const validateLastName = () => {
  if (!formData.value.lastName?.trim()) {
    emit('update:modelValue', { ...formData.value, _lastNameError: 'Last Name is required' })
    return false
  }
  if (formData.value.lastName.trim().length < 2) {
    emit('update:modelValue', { ...formData.value, _lastNameError: 'Last Name must be at least 2 characters' })
    return false
  }
  emit('update:modelValue', { ...formData.value, _lastNameError: null })
  return true
}

const validateEmail = () => {
  if (!formData.value.email?.trim()) {
    emit('update:modelValue', { ...formData.value, _emailError: 'Email is required' })
    return false
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(formData.value.email.trim())) {
    emit('update:modelValue', { ...formData.value, _emailError: 'Please enter a valid email address' })
    return false
  }
  emit('update:modelValue', { ...formData.value, _emailError: null })
  return true
}

const validateDateOfBirth = () => {
  if (!formData.value.dobYear || !formData.value.dobMonth || !formData.value.dobDay) {
    emit('update:modelValue', { ...formData.value, _dobError: 'Date of birth is required' })
    return false
  }
  
  const year = parseInt(formData.value.dobYear)
  const month = parseInt(formData.value.dobMonth)
  const day = parseInt(formData.value.dobDay)
  
  if (year < 1900 || year > new Date().getFullYear()) {
    emit('update:modelValue', { ...formData.value, _dobError: 'Please enter a valid year' })
    return false
  }
  if (month < 1 || month > 12) {
    emit('update:modelValue', { ...formData.value, _dobError: 'Please enter a valid month' })
    return false
  }
  if (day < 1 || day > 31) {
    emit('update:modelValue', { ...formData.value, _dobError: 'Please enter a valid day' })
    return false
  }
  
  // Check if date is valid (e.g., February 30th doesn't exist)
  const date = new Date(year, month - 1, day)
  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) {
    emit('update:modelValue', { ...formData.value, _dobError: 'Please enter a valid date' })
    return false
  }
  
  emit('update:modelValue', { ...formData.value, _dobError: null })
  return true
}

const validateGender = () => {
  if (!formData.value.gender) {
    emit('update:modelValue', { ...formData.value, _genderError: 'Gender is required' })
    return false
  }
  emit('update:modelValue', { ...formData.value, _genderError: null })
  return true
}

const validateConsent = () => {
  if (!formData.value.consent) {
    emit('update:modelValue', { ...formData.value, _consentError: 'You must agree to receive emails and text messages' })
    return false
  }
  emit('update:modelValue', { ...formData.value, _consentError: null })
  return true
}

const formatPhoneNumber = (event) => {
  let value = event.target.value.replace(/\D/g, '') // Remove non-digits
  
  if (value.length > 0) {
    if (value.length <= 3) {
      value = `(${value}`
    } else if (value.length <= 6) {
      value = `(${value.slice(0, 3)}) ${value.slice(3)}`
    } else {
      value = `(${value.slice(0, 3)}) ${value.slice(3, 6)}-${value.slice(6, 10)}`
    }
  }
  
  formData.value.phoneNumber = value
  updateFormData()
}

const validatePhoneNumber = () => {
  const phoneRegex = /^\(\d{3}\) \d{3}-\d{4}$/
  const isValid = phoneRegex.test(formData.value.phoneNumber)
  
  if (!isValid && formData.value.phoneNumber) {
    // Add error to parent component
    emit('update:modelValue', { 
      ...formData.value, 
      _phoneError: 'Please enter a valid US phone number (e.g., (555) 123-4567)' 
    })
    return false
  } else {
    // Clear error
    emit('update:modelValue', { 
      ...formData.value, 
      _phoneError: null 
    })
    return true
  }
}

// Helper function to convert formatted phone to international format
const getInternationalPhoneNumber = () => {
  if (!formData.value.phoneNumber) return ''
  
  // Extract digits from formatted phone number
  const digits = formData.value.phoneNumber.replace(/\D/g, '')
  
  if (digits.length === 10) {
    return `+1${digits}` // US format: +1XXXXXXXXXX
  }
  
  return formData.value.phoneNumber
}

const updateFormData = () => {
  // Include both formatted and international versions
  emit('update:modelValue', { 
    ...formData.value,
    phoneNumberInternational: getInternationalPhoneNumber()
  })
}

watch(() => props.modelValue, (newValue) => {
  formData.value = { ...newValue }
}, { deep: true })
</script>

<style lang="scss" scoped>
@use "sass:color";
@use "@/assets/scss/variables" as *;

.patient-details-input {
  .form-section {
    margin-bottom: $spacing-xl;

    .section-title {
      font-size: $font-size-lg;
      font-weight: $font-weight-semibold;
      color: $neutral-800;
      margin-bottom: $spacing-sm;
      margin-top: 0;
    }

    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: $spacing-md;
      margin-bottom: $spacing-md;

      @media (max-width: 768px) {
        grid-template-columns: 1fr;
      }
    }

    .form-group {
      label {
        display: block;
        font-size: $font-size-sm;
        font-weight: $font-weight-medium;
        color: $neutral-700;
        margin-bottom: $spacing-xs;
      }

      input,
      select {
        width: 100%;
        padding: .8rem;
        border: 1px solid $neutral-400;
        border-radius: $border-radius-lg;
        font-size: $font-size-base;
        font-family: $font-family-primary;
        appearance: none;
        -webkit-appearance: none;
        -moz-appearance: none;
        
        &:focus {
          outline: none;
          border-color: $primary-color;
          box-shadow: 0 0 0 3px rgba($primary-color, 0.1);
        }

        &.error {
          border-color: $error-color;
          box-shadow: 0 0 0 3px rgba($error-color, 0.1);
        }
      }

      select {
        padding-right: 2.5rem;
        background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6,9 12,15 18,9'%3e%3c/polyline%3e%3c/svg%3e");
        background-repeat: no-repeat;
        background-position: right 0.75rem center;
        background-size: 1em;
      }

      .error-message {
        color: $error-color;
        font-size: $font-size-sm;
        margin-top: $spacing-xs;
      }
    }

    .dob-row {
      display: grid;
      grid-template-columns: 1fr 1fr 1fr;
      gap: $spacing-md;
      margin-bottom: $spacing-sm;

      @media (max-width: 768px) {
        grid-template-columns: 1fr;
      }
    }

    .consent-group {
      margin-bottom: $spacing-md;

      .checkbox-label {
        display: flex;
        align-items: center;
        gap: $spacing-sm;
        cursor: pointer;
        font-family: $font-family-primary;
        
        input[type="checkbox"] {
          width: auto;
          margin: 0;
          appearance: none;
          -webkit-appearance: none;
          -moz-appearance: none;
          width: 16px;
          height: 16px;
          padding: .5rem;
          border-radius: $border-radius-sm;
          border: 2px solid $neutral-400;
          background-color: white;
          cursor: pointer;
          position: relative;
          
          &:checked {
            background-color: $primary-color;
            border-color: $primary-color;
            
            &::after {
              content: '✓';
              position: absolute;
              top: 50%;
              left: 50%;
              transform: translate(-50%, -50%);
              color: white;
              font-size: 12px;
              font-weight: bold;
            }
          }
          
          &:hover {
            border-color: $primary-color;
          }

          &.error {
            border-color: $error-color;
          }
        }
        
        .checkbox-text {
          font-size: $font-size-base;
          color: $neutral-700;
          line-height: 1.4;
          font-family: $font-family-primary;
        }
      }
    }

    .agreement-text {
      font-size: $font-size-sm;
      color: $neutral-600;
      line-height: 1.4;
      margin-top: $spacing-md;
    }

    .link {
      color: $primary-color;
      text-decoration: underline;
      
      &:hover {
        color: $primary-dark;
      }
    }
  }
}
</style> 