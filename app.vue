<template>
  <div class="page-wrapper">
    <!-- Header - Hide on questionnaire pages -->
    <AppHeader v-if="!isQuestionnairePage" />

    <!-- Main content -->
    <main class="main">
      <NuxtPage />
    </main>

    <!-- Footer - Hide on questionnaire pages -->
    <AppFooter v-if="!isQuestionnairePage" />
  </div>
</template>

<script setup>
import { computed } from "vue";
import AppHeader from "@/components/AppHeader.vue";
import AppFooter from "@/components/AppFooter.vue";

// Check if current page is questionnaire page
const route = useRoute();
const isQuestionnairePage = computed(() => {
  return route.path.startsWith("/questionnaire/");
});

// Force scroll to top on page load
onMounted(() => {
  if (import.meta.client) {
    // Force scroll to top
    window.scrollTo(0, 0);

    // Also try to prevent scroll restoration
    if ("scrollRestoration" in history) {
      history.scrollRestoration = "manual";
    }

    // Additional scroll prevention
    setTimeout(() => {
      window.scrollTo(0, 0);
    }, 100);

    // Listen for route changes and force scroll to top
    const router = useRouter();
    router.beforeEach((to, from, next) => {
      next();
      if (import.meta.client) {
        window.scrollTo(0, 0);
      }
    });
  }
});
</script>

<style lang="scss">
@use "@/assets/scss/main.scss";
</style>

<style lang="scss" scoped>
@use "@/assets/scss/variables" as *;

.page-wrapper {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.main {
  flex: 1;
}
</style>
