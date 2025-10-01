# Webflow-Nuxt Template - Nuxt.js

A comprehensive, production-ready webflow-nuxt template built with Nuxt.js and Vue.js. This template provides a complete solution for healthcare providers to showcase products, manage patient intake forms, and process payments through an integrated questionnaire and payment flow.

## 📋 Table of Contents

- [🏥 Overview](#-overview)
- [🚀 Quick Start](#-quick-start)
  - [Prerequisites](#prerequisites)
  - [Clone the Template](#1-clone-the-template)
  - [Environment Configuration](#2-environment-configuration)
  - [Local Development](#3-local-development)
- [📁 Project Structure](#-project-structure)
- [🎨 Design System](#-design-system)
- [🔧 Configuration](#-configuration)
  - [Environment Variables](#environment-variables)
  - [Nuxt Configuration](#nuxt-configuration)
- [⚙️ How to Configure the Template](#️-how-to-configure-the-template)
- [Step 1: Brand Customization](#step-1-brand-customization)
- [Step 2: API Configuration](#step-2-api-configuration)
- [Step 3: Deployment](#step-3-deployment)
- [Step 4: Testing & Validation](#step-4-testing--validation)
- [Infrastructure Setup](#infrastructure-setup)
- [🔄 User Flow](#-user-flow)
  - [1. Landing Page](#1-landing-page)
  - [2. Product Browsing](#2-product-browsing)
  - [3. Patient Intake](#3-patient-intake)
  - [4. Payment Processing](#4-payment-processing)
  - [5. Case Creation](#5-case-creation)
- [📊 Data Architecture](#-data-architecture)
  - [Dynamic Content (API-Driven)](#dynamic-content-api-driven)
  - [Static Content (Hardcoded)](#static-content-hardcoded)
  - [Brand Customization](#brand-customization)
- [🛠️ Customization](#️-customization)
  - [Adding New Product Categories](#adding-new-product-categories)
  - [Modifying Questionnaires](#modifying-questionnaires)
  - [Logo Customization](#logo-customization)
  - [Styling Customization](#styling-customization)
- [🧪 Testing](#-testing)
  - [Local Testing](#local-testing)
  - [Production Testing](#production-testing)
- [🐛 Troubleshooting](#-troubleshooting)
  - [Common Issues](#common-issues)
  - [Debug Mode](#debug-mode)
- [📚 API Documentation](#-api-documentation)
  - [Form API](#form-api)
  - [Organization API](#organization-api)
  - [Payment API](#payment-api)
  - [Patient Case API](#patient-case-api)
- [🔒 Security Considerations](#-security-considerations)
- [📈 Performance Optimization](#-performance-optimization)
- [🔗 Additional Resources](#-additional-resources)

## 🏥 Overview

This template is designed for healthcare websites that offer various medical products and services. It includes:

- **Product Categories**: Wellness, hair growth, men's health, weight loss, and more
- **Dynamic Product Listings**: Fetched from external APIs
- **Patient Intake Forms**: Dynamic questionnaires based on product selection
- **Payment Processing**: Integrated Stripe payment system
- **Patient Case Creation**: Automated case creation after successful payment
- **Responsive Design**: Mobile-first approach with SCSS design system
- **SEO Optimized**: Server-side rendering with proper meta tags

## 🚀 Quick Start

### Prerequisites

- Node.js 20+
- npm or yarn
- AWS Account (for Amplify deployment)
- Stripe Account (for payment processing)
- CareValidate API access (for healthcare data)

### 1. Clone the Template

1. **Navigate to the template repository** on GitHub
2. **Click "Use this template"** button (green button near Clone)
3. **Select "Create a new repository"**
4. **Configure your new repository:**
   - **Repository name:** `your-healthcare-platform`
   - **Description:** `Healthcare platform built with Nuxt 4 and SCSS`
   - **Visibility:** Choose Public or Private
   - **Include all branches:** ✅ (recommended)
5. **Click "Create repository from template"**

**Clone and Setup:**

**Windows (PowerShell/Command Prompt):**

```bash
# Clone from GitHub template
git clone https://github.com/techlusion-io/webflow-nuxt.git your-healthcare-site

# Navigate to project directory
cd your-healthcare-site

# Install dependencies
npm install
```

**Mac/Linux:**

```bash
# Clone from GitHub template
git clone https://github.com/techlusion-io/webflow-nuxt.git your-healthcare-site

# Navigate to project directory
cd your-healthcare-site

# Install dependencies
npm install
```

### 2. Environment Configuration

Create a `.env` file by copying the example file:

**Windows (PowerShell/Command Prompt):**

```bash
copy .env.example .env
```

**Mac/Linux:**

```bash
cp .env.example .env
```

Then edit the `.env` file with your specific configuration values.

> **Note**: The configuration supports fallback environment variable names for flexibility. See the [Configuration](#-configuration) section for detailed variable descriptions.

### 3. Local Development

**Start Development Server:**

```bash
# Windows/Mac/Linux
npm run dev
```

**Build and Preview:**

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

The application will be available at `http://localhost:3000`

## 📁 Project Structure

```
webflow-nuxt/
├── assets/
│   └── scss/
│       ├── _variables.scss    # Design system variables
│       ├── _base.scss         # Base styles
│       └── main.scss          # Main SCSS file
├── components/
│   ├── form-fields/           # Dynamic form components (13 field types)
│   ├── AppHeader.vue          # Main navigation
│   ├── AppFooter.vue          # Footer component
│   ├── ProductCarousel.vue    # Product showcase
│   ├── DynamicForm.vue        # Questionnaire form
│   ├── PatientDetailsInput.vue # Patient information form
│   ├── PaymentComponent.vue   # Stripe payment integration
│   ├── LandingHeroWithSlider.vue # Hero section with slider
│   ├── ImageSlider.vue        # Image carousel component
│   ├── FAQSection.vue         # FAQ display component
│   ├── NewsletterSignup.vue   # Newsletter subscription
│   └── ...                    # 20+ other UI components
├── composables/
│   ├── useOrganizationState.ts # Organization data management
│   ├── useFormState.ts        # Form state management
│   ├── useQualifyClick.ts     # Qualification tracking
│   └── useAnimationOnce.ts    # Animation utilities
├── pages/
│   ├── index.vue              # Landing page
│   ├── products/
│   │   ├── index.vue          # Products listing
│   │   ├── [category].vue     # Category pages
│   │   └── detail/[id].vue    # Product detail pages
│   ├── questionnaire/
│   │   └── [productId].vue    # Dynamic questionnaire
│   ├── about-us.vue           # About page
│   ├── contact.vue            # Contact page
│   └── legal/                 # Legal pages (6 legal documents)
├── public/
│   ├── images/                # Static images and assets
│   ├── animations/            # Lottie animation files
│   └── favicon.ico            # Site favicon
├── server/
│   └── api/
│       ├── form.ts            # Form data API
│       ├── organization.ts    # Organization data API
│       ├── contact.post.ts    # Contact form handler
│       ├── newsletter.post.ts # Newsletter subscription
│       ├── payment/
│       │   └── initiate.ts    # Payment initiation
│       ├── patient-case/
│       │   └── create.ts      # Patient case creation
│       └── handlers/          # API handler classes
├── types/
│   ├── api.ts                 # TypeScript definitions
│   └── nitro.d.ts            # Nitro type definitions
├── nuxt.config.ts            # Nuxt configuration
├── eslint.config.mjs         # ESLint configuration
└── package.json              # Dependencies and scripts
```

## 🎨 Design System

The template uses a comprehensive SCSS design system defined in `assets/scss/_variables.scss`:

### Colors

- **Primary**: `#c46164` (Healthcare red)
- **Primary Light**: `#f3b9ba`
- **Primary Dark**: `#b12527`
- **Primary Hover**: `#8a1e20`
- **Secondary**: `#fbf9f8` (Light background)
- **Secondary Light**: `#f8ede3`
- **Secondary Dark**: `#e9f8f7`
- **Neutral**: 100-800 scale for text and backgrounds
- **Status**: Success (`#28a745`), warning (`#ffc107`), error (`#dc3545`), and info (`#17a2b8`) colors

### Typography

- **Primary Font**: Outfit (Google Fonts)
- **Secondary Font**: Georgia (serif)
- **Additional Fonts**: Lateef (serif), Monaco (monospace)
- **Font Sizes**: 12px to 96px scale (xs to 12xl)
- **Font Weights**: 100-800 range (thin to extrabold)

### Spacing

- **Scale**: 4px to 176px (xs to 10xl)
- **Consistent**: Used throughout components

### Breakpoints

- **Mobile**: 640px
- **Tablet**: 768px
- **Desktop**: 1024px
- **Large**: 1280px
- **XL**: 1536px

## 🔧 Configuration

### Environment Variables

| Variable                             | Type   | Description                            | Required | Fallback Variables                                      |
| ------------------------------------ | ------ | -------------------------------------- | -------- | ------------------------------------------------------- |
| `NUXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Public | Stripe publishable key for client-side | Yes      | -                                                       |
| `NUXT_PUBLIC_ORGANIZATION_ID`        | Public | Your organization identifier           | Yes      | `NUXT_ORGANIZATION_ID`, `ORGANIZATION_ID`               |
| `NUXT_PUBLIC_ORGANIZATION_KEY`       | Public | API authentication key                 | Yes      | -                                                       |
| `NUXT_PUBLIC_ORGANIZATION_LINK_NAME` | Public | Organization link identifier           | Yes      | `NUXT_ORGANIZATION_LINK_NAME`, `ORGANIZATION_LINK_NAME` |
| `NUXT_PUBLIC_GRAPHQL_API`            | Public | GraphQL API base URL                   | Yes      | -                                                       |
| `NUXT_SMTP_HOST`                     | Server | SMTP server for emails                 | No       | `SMTP_HOST`                                             |
| `NUXT_SMTP_PORT`                     | Server | SMTP port                              | No       | `SMTP_PORT`                                             |
| `NUXT_SMTP_USER`                     | Server | SMTP username                          | No       | `SMTP_USER`                                             |
| `NUXT_SMTP_PASS`                     | Server | SMTP password                          | No       | `SMTP_PASS`                                             |
| `NUXT_PUBLIC_SITE_NAME`              | Public | Your website name                      | No       | -                                                       |
| `NUXT_PUBLIC_COMPANY_CONTACT_NUMBER` | Public | Company contact phone number           | No       | -                                                       |
| `NUXT_PUBLIC_COMPANY_CONTACT_EMAIL`  | Public | Company contact email for display      | No       | -                                                       |
| `NUXT_PUBLIC_GTM_ID`                 | Public | Google Tag Manager ID                  | No       | -                                                       |
| `SUPPORT_TO`                         | Server | Support email address for sending      | No       | -                                                       |
| `SUPPORT_SUBJECT`                    | Server | Support email subject                  | No       | -                                                       |
| `CONFIRM_SUBJECT`                    | Server | Order confirmation subject             | No       | -                                                       |

### Nuxt Configuration

The `nuxt.config.ts` file is configured for:

- **SSR**: Server-side rendering enabled
- **AWS Amplify**: Optimized for Amplify deployment with SVG support
- **Runtime Config**: Environment variables properly separated with fallback support
- **Modules**: ESLint, Fonts, Icons, Images, Test Utils
- **Compatibility**: Set to 2025-07-15
- **DevTools**: Disabled in production

## ⚙️ How to Configure the Template

### Step 1: Brand Customization

1. **Update Logo Assets**

   **Windows (PowerShell/Command Prompt):**

   ```bash
   # Replace main logo
   copy your-logo.png public\images\LOGO.png
   ```

   **Mac/Linux:**

   ```bash
   # Replace main logo
   cp your-logo.png public/images/LOGO.png
   ```

2. **Update Static Content**

   - Edit `pages/about-us.vue` for company information
   - Modify `components/ProductCarousel.vue` for marketing copy
   - Update legal pages in `pages/legal/` directory
   - Customize component text throughout the codebase

3. **Update Design System**
   ```scss
   // In assets/scss/_variables.scss
   $primary-color: #your-brand-color;
   $font-family-primary: "Your-Font", sans-serif;
   ```

### Step 2: API Configuration

1. **CareValidate API Setup**

   - Obtain your organization credentials from CareValidate
   - Configure product bundles and categories in their dashboard
   - Set up questionnaires and forms
   - Configure payment settings

2. **Stripe Integration**
   - Create Stripe account and get API keys
   - Configure webhook endpoints
   - Set up payment methods and currencies

### Step 3: Deployment

1. **Build the Application**

   ```bash
   npm run build
   ```

2. **Deploy to Your Platform**

   - **Vercel**: Connect GitHub repository, add environment variables
   - **Netlify**: Connect repository, configure build settings
   - **AWS Amplify**: Connect repository, add environment variables
   - **Custom Server**: Deploy `.output` directory to your server

   > **📋 Detailed AWS Amplify Setup**: For comprehensive AWS Amplify setup instructions, including environment variable configuration, SSR logging, and custom domain setup with Route53, GoDaddy, or Cloudflare, see [INFRASTRUCTURE.md](./INFRASTRUCTURE.md).

### Step 4: Testing & Validation

1. **Local Testing**

   ```bash
   npm run dev
   # Test all user flows: products → questionnaire → payment
   ```

2. **Production Testing**
   - Verify all environment variables are set correctly
   - Test payment processing with test keys
   - Validate API integrations
   - Check responsive design on all devices

## Infrastructure Setup

For detailed AWS Amplify deployment instructions, including:

- **AWS Amplify Setup**: Step-by-step guide to create and configure your Amplify app
- **Environment Variables**: How to configure environment variables in Amplify console
- **SSR Logging**: Setting up CloudWatch logging for server-side rendering
- **Custom Domains**: Complete guide for Route53, GoDaddy, and Cloudflare domain setup
- **SSL Certificates**: Managing SSL certificates and DNS records

See **[INFRASTRUCTURE.md](./INFRASTRUCTURE.md)** for comprehensive deployment instructions.

#### 🚨 Important Security Notes

- **Never put sensitive data in NUXT*PUBLIC*\* variables** - they are visible in the browser
- **SMTP credentials are private** - they handle server-side email sending only
- **Use test keys in development** - pk*test* for Stripe, test tokens for services

## 🔄 User Flow

### 1. Landing Page

- Hero section with product carousel
- Statistics and benefits sections
- FAQ and newsletter signup

### 2. Product Browsing

- Category-based product listings
- Product detail pages with descriptions
- "Get Started" buttons leading to questionnaires

### 3. Patient Intake

- Dynamic questionnaire based on product selection
- Progress tracking and validation
- Patient details collection (name, email, phone, DOB, etc.)

### 4. Payment Processing

- Stripe Elements integration
- Promo code support
- Address collection for shipping

### 5. Case Creation

- Automatic patient case creation after payment
- Success/error handling with appropriate messaging
- Email notifications (if configured)

## 📊 Data Architecture

Understanding what content is dynamic (API-driven) vs static (hardcoded) is crucial for customization and brand adaptation.

### Dynamic Content (API-Driven)

The following content is fetched from the **CareValidate GraphQL API** and automatically updates based on your organization configuration:

#### **Organization Data API** (`/api/organization`)

- **Source**: CareValidate GraphQL API
- **Used In**: Multiple components throughout the site
- **Data Includes**:
  - **Brand Information**: Organization name, tagline, contact details
  - **Product Data**: All product bundles, categories, pricing, images
  - **FAQ Content**: Dynamic FAQ questions and answers
  - **Branding Colors**: Primary colors, text colors, button colors
  - **UI Text**: Button labels, headings, descriptions
  - **Links**: Support, terms, privacy, medical consent links
  - **Configuration**: Feature toggles, display settings

#### **Form Data API** (`/api/form`)

- **Source**: CareValidate GraphQL API
- **Used In**: `pages/questionnaire/[productId].vue`, `components/DynamicForm.vue`
- **Data Includes**:
  - **Questionnaire Structure**: Questions, field types, validation rules
  - **Form Configuration**: Step-by-step display, required fields
  - **Conditional Logic**: Question dependencies and branching

#### **Payment API** (`/api/payment/initiate`)

- **Source**: CareValidate Payment API
- **Used In**: `components/PaymentComponent.vue`
- **Data Includes**:
  - **Payment Configuration**: Stripe setup intents, pricing

#### **Patient Case API** (`/api/patient-case/create`)

- **Source**: CareValidate Patient Management API
- **Used In**: `components/PaymentComponent.vue`
- **Data Includes**:
  - **Case Creation**: Patient data submission, questionnaire responses

### Static Content (Hardcoded)

The following content is hardcoded in Vue components and requires manual updates:

#### **Landing Page Content** (`pages/index.vue`)

- **Hero Section**: "Medically supervised weight loss made easy" text
- **Statistics**: Obesity stats, GLP-1 stats, medication stats
- **Benefits**: Lifestyle resources, success stories
- **Marketing Copy**: All promotional text and descriptions

#### **About Page** (`pages/about-us.vue`)

- **Mission Statement**: Dynamic content using `{{ siteName }}` variable
- **Company Information**: All about content, team details
- **Legal Information**: Compliance text, disclaimers

#### **Contact Page** (`pages/contact.vue`)

- **Contact Information**: Phone numbers, addresses
- **Contact Form**: Form fields and validation messages

#### **Legal Pages** (`pages/legal/`)

- **Terms & Conditions**: Legal text and policies
- **Privacy Policy**: Data protection information
- **Medical Consent**: Healthcare consent forms
- **Bill of Rights**: Patient rights information

#### **Component Content**

- **FAQ Section** (`components/FAQSection.vue`): Static FAQ structure (content comes from API)
- **Product Carousel** (`components/ProductCarousel.vue`): Marketing copy and descriptions
- **Benefits Section** (`components/BenefitsSection.vue`): Feature descriptions
- **Success Stories** (`components/SuccessStories.vue`): Testimonial content

### Brand Customization

#### **✅ Automatic Brand Updates (API-Driven)**

When you change your organization in CareValidate, these update automatically:

- **Organization Name**: Appears in headers, footers, and throughout the site
- **Product Information**: Names, descriptions, pricing, images
- **FAQ Content**: Questions and answers
- **Brand Colors**: Primary colors, text colors, button styles
- **Contact Information**: Phone, email, support links
- **Legal Links**: Terms, privacy, medical consent links
- **UI Text**: Button labels, form text, success messages

#### **❌ Manual Updates Required (Static Content)**

These require manual code changes for brand adaptation:

1. **Legal Page Content**
   - All content in `pages/legal/` directory
   - Terms, privacy policies, medical consent forms

#### **🔧 Brand Adaptation Process**

**Example Brand Adaptation:**

1. **Automatic Updates**: Change `NUXT_ORGANIZATION_LINK_NAME` to your organization link
2. **Manual Updates Required**:
   - Modify marketing copy to match your brand messaging
   - Update about page content
   - Customize legal pages with your policies
   - Update component-specific text and descriptions

## 🛠️ Customization

### Adding New Product Categories

1. **Update Organization Data**

   - Ensure your API returns the new category in `productBundles`
   - The category will automatically appear in navigation

2. **Customize Category Pages**

   - Edit `pages/products/[category].vue`
   - Add category-specific content and styling

3. **Update Product Components**
   - Modify `ProductCarousel.vue` for homepage display
   - Update `ProductsDropdown.vue` for navigation

### Modifying Questionnaires

1. **Form Fields**

   - Add new field types in `components/form-fields/`
   - Update `DynamicForm.vue` to handle new field types

2. **Validation**

   - Update validation rules in `PatientDetailsInput.vue`
   - Add custom validation functions as needed

3. **API Integration**
   - Modify `server/api/form.ts` for different question sources
   - Update form handlers in `server/api/handlers/`

### Logo Customization

1. **Main Logo (Header & Footer)**

   - **File Location**: `public/images/LOGO.png`
   - **Used In**: `components/AppHeader.vue` and `components/AppFooter.vue`
   - **Recommended Size**: 200x60px (or similar aspect ratio)
   - **Format**: PNG with transparent background

2. **Logo Replacement Steps**

   **Windows (PowerShell/Command Prompt):**

   ```bash
   # 1. Replace the main logo
   copy your-new-logo.png public\images\LOGO.png

   # 2. Update alt text if needed
   # Edit components/AppHeader.vue, AppFooter.vue, and QuestionnaireHeader.vue
   ```

   **Mac/Linux:**

   ```bash
   # 1. Replace the main logo
   cp your-new-logo.png public/images/LOGO.png

   # 2. Update alt text if needed
   # Edit components/AppHeader.vue, AppFooter.vue, and QuestionnaireHeader.vue
   ```

3. **Logo Styling**
   - Logos are styled with CSS in their respective components
   - Main logo: `.logo` class in `AppHeader.vue` and `AppFooter.vue`
   - Adjust max-width, height, and other properties as needed

### Styling Customization

1. **Design System**

   - Update `assets/scss/_variables.scss`
   - Modify colors, typography, spacing as needed

2. **Component Styles**

   - Each component has its own `<style>` section
   - Use SCSS variables for consistency

3. **Responsive Design**
   - Update breakpoints in `_variables.scss`
   - Test on various screen sizes

## 🧪 Testing

### Local Testing

**Development Testing:**

```bash
# Run development server
npm run dev

# Test different product flows
# 1. Navigate to /products
# 2. Select a product category
# 3. Click on a product
# 4. Complete the questionnaire
# 5. Fill patient details
# 6. Test payment flow (use Stripe test keys)
```

### Production Testing

1. **Deploy to Staging**

   - Use staging API endpoints
   - Test with Stripe test keys
   - Verify all flows work correctly

2. **Deploy to Production**
   - Update to production API endpoints
   - Use live Stripe keys
   - Monitor for errors

## 🐛 Troubleshooting

### Common Issues

1. **Questionnaire Not Loading**

   - Check `NUXT_ORGANIZATION_ID` is set correctly
   - Verify API endpoints are accessible
   - Check browser console for errors

2. **Payment Failures**

   - Verify Stripe keys are correct
   - Check payment API endpoints
   - Ensure CORS is configured properly

3. **Build Failures**

   - Check all environment variables are set
   - Verify Node.js version compatibility
   - Review build logs in Amplify

4. **Styling Issues**
   - Ensure SCSS is compiling correctly
   - Check for missing CSS variables
   - Verify responsive breakpoints

### Debug Mode

Enable debug logging by adding to `nuxt.config.ts`:

```typescript
export default defineNuxtConfig({
  // ... other config
  nitro: {
    experimental: {
      wasm: true,
    },
  },
  // Add debug logging
  debug: process.env.NODE_ENV === "development",
});
```

## 📚 API Documentation

### Form API

- **Endpoint**: `/api/form?productBundleId={id}`
- **Method**: GET
- **Returns**: Questionnaire data for specific product

### Organization API

- **Endpoint**: `/api/organization`
- **Method**: GET
- **Returns**: Organization data and product categories

### Payment API

- **Endpoint**: `/api/payment/initiate`
- **Method**: POST
- **Body**: `{ "amount": number }`
- **Returns**: Stripe setup intent from CareValidate API
- **External API**: `${NUXT_PUBLIC_GRAPHQL_API}/api/v1/payments/setup`

### Patient Case API

- **Endpoint**: `/api/patient-case/create`
- **Method**: POST
- **Body**: `{ "patientCaseData": object }`
- **Returns**: Case creation confirmation from CareValidate API
- **External API**: `${NUXT_PUBLIC_GRAPHQL_API}/api/v1/dynamic-case`

## 🔒 Security Considerations

1. **Environment Variables**

   - Never commit `.env` files
   - Use different keys for staging/production
   - Rotate API keys regularly

2. **API Security**

   - All server-side APIs use proper authentication
   - CORS is configured for security
   - Input validation on all endpoints

3. **Payment Security**
   - Stripe handles PCI compliance
   - No sensitive payment data stored locally
   - HTTPS required for all payment flows

## 📈 Performance Optimization

1. **Image Optimization**

   - Use `@nuxt/image` for automatic optimization
   - Implement lazy loading for images
   - Use appropriate image formats (WebP, AVIF)

2. **Caching**

   - API responses are cached for 5 minutes
   - Static assets cached by CDN
   - Browser caching configured

3. **Code Splitting**
   - Automatic code splitting with Nuxt
   - Lazy loading for non-critical components
   - Tree shaking for unused code

### Development Guidelines

- Follow Vue.js style guide
- Use TypeScript for type safety
- Write meaningful commit messages
- Test all changes thoroughly
- Update documentation as needed

## 🔗 Additional Resources

- **[Nuxt 4 Documentation](https://nuxt.com/docs)** - Framework documentation
- **[SCSS Documentation](https://sass-lang.com/documentation)** - CSS preprocessor
- **[Vue 3 Documentation](https://vuejs.org/)** - Frontend framework
- **[TypeScript Documentation](https://www.typescriptlang.org/docs/)** - Type system
- **[AWS Amplify Documentation](https://docs.amplify.aws/)** - Deployment platform

---

**Built with ❤️ for healthcare providers who want to make a difference.**
