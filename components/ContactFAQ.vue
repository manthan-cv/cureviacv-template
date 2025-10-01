<template>
  <section class="contact-faq-section">
    <div class="container">
      <div class="faq-background-box">
        <div class="faq-header">
          <div class="faq-badge">
            <span class="badge-line" />
            FAQS
          </div>

          <h2 class="faq-title">Frequently Asked Questions</h2>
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
    </div>
  </section>
</template>

<script setup>
import { ref, computed, watchEffect } from "vue";
import { useOrganizationState } from "@/composables/useOrganizationState";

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
  enrichedFaqs.value[actualIndex].isExpanded =
    !enrichedFaqs.value[actualIndex].isExpanded;
};
</script>

<style lang="scss" scoped>
@use "@/assets/scss/variables" as *;

.contact-faq-section {
  padding: 0;
  background-color: white;
}

.container {
  max-width: $container-max-width;
  margin: 0 auto;
  padding: 0 $container-padding;
}

.faq-background-box {
  padding: $spacing-4xl $spacing-2xl;
  max-width: 1000px;
  margin: 0 auto;
  position: relative;
}

.faq-header {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  margin-bottom: $spacing-3xl;
  position: relative;
  z-index: 1;
}

.faq-badge {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: $spacing-sm;
  margin-bottom: $spacing-sm;

  .badge-line {
    width: 20px;
    height: 2px;
    background-color: $neutral-500;
  }

  font-size: $font-size-xs;
  font-weight: $font-weight-medium;
  color: $neutral-500;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.faq-title {
  font-family: $font-family-lateef;
  font-size: $font-size-6xl;
  font-weight: $font-weight-light;
  color: $neutral-800;
  margin: 0;
  line-height: 1.1;
}

.faq-background-box-absolute {
  position: absolute;
  top: -2rem;
  left: calc(50% - 20rem);
  width: 40rem;
  height: calc(100% + 4rem);
  background-color: $secondary-color;
  border-radius: $border-radius-2xl;
  z-index: -1;
}

.faq-content {
  margin-top: $spacing-3xl;
  position: relative;
  z-index: 2;
}

.faq-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: $spacing-md;
  width: 100%;
  overflow: hidden;
  max-width: $container-max-width;
  margin: 0 auto;

  @media (max-width: $breakpoint-lg) {
    grid-template-columns: 1fr;
    gap: $spacing-xl;
    max-width: 100%;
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

    .faq-answer {
      border-top: none;
    }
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
  border: none;
  width: 100%;
  min-width: 0;

  &.expanded {
    padding: 0 $spacing-xl $spacing-lg;
    opacity: 1;
    transform: translate3d(0px, 0px, 0px) scale3d(1, 1, 1) rotateX(0deg)
      rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg);
    max-height: 500px;
    overflow-y: auto;
    border: none;
  }

  p {
    font-size: $font-size-base;
    color: $neutral-600;
    line-height: $line-height-relaxed;
    margin: 0;
    border: none;
    word-wrap: break-word;
    overflow-wrap: break-word;
  }
}

/* Mobile responsive */
@media (max-width: $breakpoint-lg) {
  .faq-grid {
    grid-template-columns: 1fr;
    gap: $spacing-xl;
  }

  .faq-title {
    font-size: $font-size-4xl;
  }
}

@media (max-width: $breakpoint-md) {
  .contact-faq-section {
    padding: $spacing-2xl 0;
  }

  .faq-background-box {
    padding: $spacing-2xl $spacing-md;
    max-width: 100%;
    margin: 0;
  }

  .faq-title {
    font-size: $font-size-4xl;
  }

  .faq-question {
    padding: $spacing-md $spacing-lg;
    flex-wrap: wrap;
    gap: $spacing-sm;
  }

  .question-text {
    font-size: $font-size-base;
    line-height: 1.5;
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
  .faq-title {
    font-size: $font-size-3xl;
  }

  .question-text {
    font-size: $font-size-base;
    line-height: 1.6;
  }

  .faq-background-box {
    padding: $spacing-xl $spacing-sm;
  }

  .faq-question {
    padding: $spacing-sm $spacing-md;
    gap: $spacing-xs;
  }

  .faq-answer {
    padding: 0 $spacing-md;

    &.expanded {
      padding: 0 $spacing-md $spacing-sm;
      max-height: 500px;
      overflow-y: auto;
    }
  }
}
</style>
