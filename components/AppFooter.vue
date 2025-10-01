<template>
  <footer class="footer" ref="footerSection">
    <div class="container">
      <div class="footer-content" :class="{ 'animate-in': isInView }">
        <!-- Left Column - Logo and Tagline -->
        <div class="footer-logo">
          <div class="logo-container">
            <img src="/images/LOGO.png" alt="Logo" />
          </div>
          <p class="footer-tagline">
            Transforming health with GLP-1 medications and innovative wellness
            solutions.
          </p>
        </div>

        <!-- Second Column - Site Links -->
        <div class="footer-section">
          <h4 class="section-title">{{ siteName }}</h4>
          <ul class="footer-links">
            <li>
              <a href="/" class="footer-link" :class="{ active: isHomePage }"
                >Home</a
              >
            </li>
            <li>
              <a
                href="/about-us"
                class="footer-link"
                :class="{ active: isAboutPage }"
                >About</a
              >
            </li>
            <li>
              <a
                href="/contact"
                class="footer-link"
                :class="{ active: isContactPage }"
                >Contact Us</a
              >
            </li>
          </ul>
        </div>

        <!-- Fourth Column - Products Section -->
        <div class="footer-section">
          <h4 class="section-title">Products</h4>
          <div class="products-container">
            <!-- Loading State -->
            <div v-if="isLoading" class="loading-state">
              <span>Loading products...</span>
            </div>

            <!-- Categories List -->
            <div v-else-if="categories.length > 0">
              <ul class="footer-links">
                <li v-for="category in categories" :key="category">
                  <a
                    :href="`/products/${encodeURIComponent(category)}`"
                    class="footer-link"
                    @click="handleProductClick(category)"
                  >
                    {{ formatCategoryName(category) }}
                  </a>
                </li>
              </ul>
            </div>

            <!-- Empty State -->
            <div v-else class="empty-state">
              <span>No products available.</span>
            </div>

            <!-- Coming Soon Section -->
            <div class="coming-soon">
              <h5 class="coming-soon-title">Coming Soon!</h5>
              <ul class="coming-soon-list">
                <li>Hormones</li>
                <li>Mood</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <!-- Footer Bottom -->
      <div class="footer-bottom">
        <div class="legal-links">
          <a href="/legal/privacy" class="legal-link">Privacy Policy</a>
          <a href="/legal/privacy-practices" class="legal-link"
            >Privacy Practices</a
          >
          <a href="/legal/terms-and-conditions" class="legal-link"
            >Terms and Conditions</a
          >
          <a href="/legal/medical-consent" class="legal-link"
            >Medical Consent</a
          >
          <a href="/legal/bill-of-rights" class="legal-link">Bill of Rights</a>
          <a href="/legal/ca-residents" class="legal-link">CA Residents</a>
        </div>
        <div class="copyright">
          <p>&copy; 2025 {{ siteName }}. All rights reserved.</p>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { computed } from "vue";
import { useOrganizationState } from "@/composables/useOrganizationState";
import { useAnimationOnce } from "@/composables/useAnimationOnce";

// Get runtime config for site name
const config = useRuntimeConfig();
const siteName = config.public.siteName || "CareGLP";

// Check current page for active navigation highlighting
const route = useRoute();
const isHomePage = computed(() => route.path === "/");
const isAboutPage = computed(() => route.path === "/about-us");
const isContactPage = computed(() => route.path === "/contact");

// Get organization state with caching
const { categories, isLoading } = useOrganizationState();

// Animation state
const { isInView, elementRef: footerSection } = useAnimationOnce();

const formatCategoryName = (category) => {
  return category
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
};

const handleProductClick = (category) => {
  // Handle product category click
  console.log("Product category clicked:", category);
};
</script>

<style lang="scss" scoped>
@use "@/assets/scss/variables" as *;

.footer {
  background-color: $neutral-100;
  border-top: 1px solid $neutral-300;
  padding: $spacing-2xl 0 $spacing-lg;
  font-family: $font-family-primary;
}

.container {
  max-width: $container-max-width;
  margin: 0 auto;
  padding: 0 $container-padding;
}

.footer-content {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: $spacing-xl;
  margin-bottom: $spacing-2xl;
  opacity: 0;
  transform: translateY(40px);
  transition: all 0.5s ease-out; /* Faster transition */

  &.animate-in {
    opacity: 1;
    transform: translateY(0);
  }
}

.footer-logo {
  max-width: 300px;
}

.logo-container {
  margin: 0 0 $spacing-md 0;

  img {
    height: 50px;
    width: auto;
  }
}

.footer-tagline {
  color: $neutral-600;
  font-size: $font-size-sm;
  margin: 0 0 $spacing-lg 0;
  line-height: $line-height-relaxed;
}

.footer-section {
  max-width: 200px;
}

.section-title {
  font-size: $font-size-base;
  font-weight: $font-weight-semibold;
  color: $neutral-800;
  margin: 0 0 $spacing-md 0;
}

.footer-links {
  list-style: none;
  margin: 0;
  padding: 0;
}

.footer-links li {
  margin-bottom: $spacing-sm;
}

.footer-link {
  color: $neutral-600;
  text-decoration: none;
  font-size: $font-size-sm;
  transition: color $transition-normal;

  &:hover {
    color: $primary-color;
  }

  &.active {
    color: $primary-color;
    font-weight: $font-weight-semibold;
  }
}

.highlight-link {
  color: $primary-color;
  font-weight: $font-weight-medium;
}

.products-container {
  display: flex;
  flex-direction: column;
  gap: $spacing-md;
}

.loading-state {
  background-color: $neutral-200;
  padding: $spacing-md;
  border-radius: $border-radius-md;
  text-align: center;
}

.loading-state span {
  color: $neutral-600;
  font-size: $font-size-sm;
}

.empty-state {
  background-color: $neutral-200;
  padding: $spacing-md;
  border-radius: $border-radius-md;
  text-align: center;
}

.empty-state span {
  color: $neutral-600;
  font-size: $font-size-sm;
}

.coming-soon {
  border: 2px solid $primary-color;
  border-radius: $border-radius-md;
  padding: $spacing-md;
}

.coming-soon-title {
  color: $primary-color;
  font-size: $font-size-sm;
  font-weight: $font-weight-semibold;
  margin: 0 0 $spacing-sm 0;
}

.coming-soon-list {
  list-style: none;
  margin: 0;
  padding: 0;
}

.coming-soon-list li {
  color: $neutral-600;
  font-size: $font-size-xs;
  margin-bottom: $spacing-xs;
}

.footer-bottom {
  border-top: 1px solid $neutral-300;
  padding-top: $spacing-lg;
  display: flex;
  flex-direction: column;
  gap: $spacing-md;
  align-items: center;
}

.legal-links {
  display: flex;
  gap: $spacing-lg;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  row-gap: $spacing-xs;
}

.legal-link {
  color: $neutral-600;
  text-decoration: none;
  font-size: $font-size-xs;
  transition: color $transition-normal;

  &:hover {
    color: $primary-color;
  }
}

.copyright p {
  color: $neutral-600;
  font-size: $font-size-xs;
  margin: 0;
  text-align: center;
}

/* Mobile responsive */
@media (max-width: $breakpoint-lg) {
  .footer-content {
    grid-template-columns: repeat(2, 1fr);
    gap: $spacing-lg;
  }

  .footer-logo {
    grid-column: 1 / -1;
    max-width: none;
  }

  .legal-links {
    gap: $spacing-md;
  }

  .legal-link {
    font-size: $font-size-xs;
  }
}

@media (max-width: $breakpoint-md) {
  .footer-content {
    grid-template-columns: 1fr;
    gap: $spacing-lg;
  }

  .footer-section {
    max-width: none;
  }

  .legal-links {
    gap: $spacing-lg;
  }

  .legal-link {
    font-size: $font-size-xs;
  }
}

@media (max-width: $breakpoint-sm) {
  .footer {
    padding: $spacing-xl 0 $spacing-md;
  }

  .footer-content {
    gap: $spacing-md;
  }

  .legal-links {
    gap: $spacing-md;
  }

  .legal-link {
    font-size: $font-size-xs;
  }
}
</style>
