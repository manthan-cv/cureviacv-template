
import { defineNuxtConfig } from 'nuxt/config'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },

  // Configure server directory and build preset
  nitro: {
    awsAmplify: {
      imageSettings: {
        dangerouslyAllowSVG: true,
      },
    },
  },

  // Enable SSR for dynamic content
  ssr: true,

  // Runtime config for environment variables
  runtimeConfig: {
    public: {
      stripePublishableKey: process.env.NUXT_PUBLIC_STRIPE_PUBLISHABLE_KEY,
      siteName: process.env.NUXT_PUBLIC_SITE_NAME,
      phoneNumber: process.env.NUXT_PUBLIC_COMPANY_CONTACT_NUMBER,
      supportEmail: process.env.NUXT_PUBLIC_COMPANY_CONTACT_EMAIL
    },
    // Server-side only environment variables
    hostName: process.env.NUXT_SMTP_HOST || process.env.SMTP_HOST,
    portName: process.env.NUXT_SMTP_PORT || process.env.SMTP_PORT,
    userId: process.env.NUXT_SMTP_USER || process.env.SMTP_USER,
    password: process.env.NUXT_SMTP_PASS || process.env.SMTP_PASS,
    organizationKey: process.env.NUXT_PUBLIC_ORGANIZATION_KEY,
    organizationLinkName: process.env.NUXT_PUBLIC_ORGANIZATION_LINK_NAME || process.env.NUXT_ORGANIZATION_LINK_NAME || process.env.ORGANIZATION_LINK_NAME,
    organizationId: process.env.NUXT_PUBLIC_ORGANIZATION_ID || process.env.NUXT_ORGANIZATION_ID || process.env.ORGANIZATION_ID,
    graphQl: process.env.NUXT_PUBLIC_GRAPHQL_API,
    supportTo: process.env.SUPPORT_TO,
    supportSubject: process.env.SUPPORT_SUBJECT,
    confirmSubject: process.env.CONFIRM_SUBJECT
  },

  modules: [
    '@nuxt/eslint',
    '@nuxt/fonts',
    '@nuxt/icon',
    '@nuxt/image',
    '@nuxt/test-utils'
  ]
})
