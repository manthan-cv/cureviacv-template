/**
 * Contact and company constants
 * Centralized location for all contact information and company details
 */

// Default contact information
export const DEFAULT_CONTACT_DETAILS = {
  phoneNumber: '844-357-3601',
  supportEmail: 'support-careglp@carevalidate.com',
  siteName: 'CareGLP'
} as const;

// Contact display formats
export const CONTACT_FORMATS = {
  phoneDisplay: (phone: string) => phone.replace(/(\d{3})(\d{3})(\d{4})/, '$1-$2-$3'),
  phoneLink: (phone: string) => `tel:${phone.replace(/[^\d]/g, '')}`,
  emailLink: (email: string) => `mailto:${email}`
} as const;

// Common validation patterns
export const VALIDATION_PATTERNS = {
  phone: /^[+]?[\d\s\-()]{10,}$/,
  email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
} as const;

// Common error messages
export const ERROR_MESSAGES = {
  phone: {
    required: 'Phone number is required',
    invalid: 'Please enter a valid phone number'
  },
  email: {
    required: 'Email is required',
    invalid: 'Please enter a valid email address',
    tooLong: 'Email address is too long'
  },
  name: {
    required: 'Name is required',
    tooShort: 'Name must be at least 2 characters',
    tooLong: 'Name must be less than 100 characters'
  },
  message: {
    required: 'Message is required',
    tooShort: 'Message must be at least 10 characters',
    tooLong: 'Message must be less than 2000 characters'
  },
  company: {
    tooLong: 'Company name must be less than 100 characters'
  }
} as const;
