<template>
  <section class="faq-section">
    <div class="container">
      <div class="faq-header">
        <div class="header-badge">
          <span class="badge-line" />
          FAQS
        </div>

        <div class="faq-title-row">
          <h2 class="faq-title">
            Questions? <span class="faq-title-highlight">We have</span> Answers.
          </h2>

          <BaseButton
            variant="primary"
            size="large"
            class="faq-cta"
            @click="scrollToProducts"
          >
            Get Started
          </BaseButton>
        </div>
      </div>

      <div class="faq-content">
        <div class="faq-grid">
          <div class="faq-column">
            <div
              v-for="(item, index) in leftColumnFaqs"
              :key="`left-${index}`"
              class="faq-item"
              :class="{ expanded: item.isExpanded }"
            >
              <button
                class="faq-question"
                @click="toggleFaq('left', index)"
                :aria-expanded="item.isExpanded"
              >
                <span class="question-text" v-html="item.question"></span>
                <div class="faq-icon">
                  <div class="icon-line horizontal"></div>
                  <div class="icon-line vertical"></div>
                </div>
              </button>

              <div class="faq-answer" :class="{ expanded: item.isExpanded }">
                <p v-html="item.answer"></p>
              </div>
            </div>
          </div>

          <div class="faq-column">
            <div
              v-for="(item, index) in rightColumnFaqs"
              :key="`right-${index}`"
              class="faq-item"
              :class="{ expanded: item.isExpanded }"
            >
              <button
                class="faq-question"
                @click="toggleFaq('right', index)"
                :aria-expanded="item.isExpanded"
              >
                <span class="question-text" v-html="item.question"></span>
                <div class="faq-icon">
                  <div class="icon-line horizontal"></div>
                  <div class="icon-line vertical"></div>
                </div>
              </button>

              <div class="faq-answer" :class="{ expanded: item.isExpanded }">
                <p v-html="item.answer"></p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, watchEffect } from "vue";
import BaseButton from "./BaseButton.vue";
import { useOrganizationState } from "@/composables/useOrganizationState";
import { useQualifyClick } from "@/composables/useQualifyClick";

const { faq } = useOrganizationState();

const enrichedFaqs = ref([]);

watchEffect(() => {
  enrichedFaqs.value.length = 0;
  faq.value.forEach((f) =>
    enrichedFaqs.value.push({ ...f, isExpanded: false })
  );
});

const leftColumnFaqs = computed(() =>
  enrichedFaqs.value.filter((_, i) => i % 2 === 0)
);
const rightColumnFaqs = computed(() =>
  enrichedFaqs.value.filter((_, i) => i % 2 === 1)
);

const toggleFaq = (column, index) => {
  // Find the actual index in the enrichedFaqs array
  const actualIndex = column === "left" ? index * 2 : index * 2 + 1;
  console.log("Toggling FAQ:", {
    column,
    index,
    actualIndex,
    currentState: enrichedFaqs.value[actualIndex]?.isExpanded,
  });
  enrichedFaqs.value[actualIndex].isExpanded =
    !enrichedFaqs.value[actualIndex].isExpanded;
  console.log("New state:", enrichedFaqs.value[actualIndex]?.isExpanded);
};

// Use centralized logic for Get Started button
const { handleDefaultQualifyClick } = useQualifyClick();
const scrollToProducts = handleDefaultQualifyClick;
</script>

<style lang="scss" scoped>
@use "@/assets/scss/variables" as *;

.faq-section {
  background-color: $secondary-color;
  padding: $spacing-6xl 0;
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

.header-badge {
  display: inline-flex;
  align-items: center;
  gap: $spacing-sm;
  color: $neutral-500;
  padding: $spacing-xs $spacing-md;
  font-size: $font-size-sm;
  font-weight: $font-weight-semibold;
  text-transform: uppercase;
  letter-spacing: 2px;
  margin-bottom: $spacing-md;

  .badge-line {
    width: 2.5rem;
    height: 2px;
    background-color: $neutral-400;
    border-radius: $border-radius-full;
  }
}

.faq-title-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: $spacing-2xl;
}

.faq-title {
  font-family: $font-family-lateef;
  font-size: $font-size-7xl;
  font-weight: $font-weight-light;
  color: $primary-dark;
  margin-bottom: $spacing-md;
  margin-top: $spacing-sm;
  line-height: 0.9;
  flex: 1;

  .faq-title-highlight {
    color: $neutral-800;
  }
}

.faq-cta {
  flex-shrink: 0;
}

.faq-content {
  margin-top: $spacing-2xl;
}

.faq-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: $spacing-md;
  max-width: $container-max-width;
  margin: 0 auto;
  justify-content: center;
  width: 100%;
  overflow: hidden;

  @media (max-width: $breakpoint-md) {
    grid-template-columns: 1fr;
    gap: $spacing-sm;
    max-width: 100%;
    padding: 0 $spacing-sm;
  }
}

.faq-column {
  display: flex;
  flex-direction: column;
  gap: $spacing-md;
  width: 100%;
  min-width: 0;
}

.faq-item {
  background-color: white;
  border: 1px solid $neutral-300;
  border-radius: $border-radius-xl;
  overflow: hidden;
  transition: all 0.3s ease-in-out;
  width: 100%;
  min-width: 0;

  &:hover {
    border-color: $neutral-300;
  }

  &.expanded {
    border-color: $primary-light;
  }
}

.faq-question {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: $spacing-lg $spacing-xl;
  background: none;
  border: none;
  cursor: pointer;
  text-align: left;
  transition: background-color 0.2s ease;
  min-width: 0;
  overflow: hidden;
}

.question-text {
  font-family: $font-family-primary;
  font-size: $font-size-lg;
  font-weight: $font-weight-light;
  color: $neutral-800;
  line-height: 1.4;
  flex: 1;
  min-width: 0;
  word-wrap: break-word;
  overflow-wrap: break-word;
}

.faq-icon {
  position: relative;
  width: 1rem;
  height: 1rem;
  flex-shrink: 0;
  margin-left: $spacing-lg;
}

.icon-line {
  position: absolute;
  background-color: $primary-dark;
  border-radius: $border-radius-full;
  transition: all 0.3s ease-in-out;

  &.horizontal {
    width: 1rem;
    height: 2px;
    top: 50%;
    left: 0;
    transform: translateY(-50%);
  }

  &.vertical {
    width: 2px;
    height: 1rem;
    top: 0;
    left: 50%;
    transform: translateX(-50%);
  }
}

.faq-item.expanded .icon-line.vertical {
  transform: translateX(-50%) rotate(90deg);
}

.faq-answer {
  opacity: 0;
  transform: translate3d(0px, 100%, 0px) scale3d(0.9, 0.9, 1) rotateX(0deg)
    rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg);
  transform-style: preserve-3d;
  transition: opacity 0.4s ease, transform 0.4s ease, padding 0.4s ease,
    max-height 0.4s ease;
  padding: 0 $spacing-xl;
  max-height: 0;
  overflow: hidden;
  width: 100%;
  min-width: 0;

  &.expanded {
    padding: 0 $spacing-xl $spacing-lg;
    opacity: 1;
    transform: translate3d(0px, 0px, 0px) scale3d(1, 1, 1) rotateX(0deg)
      rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg);
    max-height: 500px;
    overflow-y: auto;
  }

  p {
    font-size: $font-size-base;
    color: $neutral-600;
    line-height: $line-height-relaxed;
    margin: 0;
    word-wrap: break-word;
    overflow-wrap: break-word;
  }
}

/* Mobile responsive */
@media (max-width: $breakpoint-lg) {
  .faq-section {
    padding: $spacing-2xl 0;
  }

  .faq-header {
    margin-bottom: $spacing-xl;
  }

  .faq-title-row {
    flex-direction: column;
    align-items: center;
    gap: 0;
    text-align: center;
  }

  .faq-title {
    font-size: $font-size-4xl;
    text-align: center;
  }

  .header-badge {
    font-size: $font-size-xs;
    padding: 0;
    text-align: center;
    justify-content: center;
    display: flex;
    margin: 0 auto;
  }

  .faq-grid {
    grid-template-columns: 1fr;
    gap: $spacing-md;
    max-width: 100%;
    padding: 0 $spacing-sm;
  }

  .faq-cta {
    align-self: center;
  }
}

@media (max-width: $breakpoint-md) {
  .faq-section {
    padding: $spacing-3xl 0;
  }

  .faq-title {
    font-size: $font-size-4xl;
    text-align: center;
  }

  .faq-question {
    flex-wrap: wrap;
    padding: $spacing-md $spacing-lg;
    flex-wrap: wrap;
    gap: $spacing-sm;
  }

  .question-text {
    font-size: $font-size-base;
    line-height: 1.5;
    word-wrap: break-word;
    overflow-wrap: break-word;
    flex: 1;
    min-width: 0;
  }

  .faq-answer {
    padding: 0 $spacing-lg;

    &.expanded {
      padding: 0 $spacing-lg $spacing-md;
      max-height: 500px;
      overflow-y: auto;
    }
  }
}

@media (max-width: $breakpoint-sm) {
  .faq-section {
    padding: $spacing-2xl 0;
  }

  .faq-title {
    font-size: $font-size-4xl;
    text-align: center;
  }

  .faq-question {
    padding: $spacing-sm $spacing-md;
    gap: $spacing-xs;
  }

  .question-text {
    font-size: $font-size-base;
    line-height: 1.6;
  }

  .faq-answer {
    padding: 0 $spacing-md;

    &.expanded {
      padding: 0 $spacing-md $spacing-sm;
    }
  }
}
</style>
