import { useFetch } from 'nuxt/app'
import { computed, readonly } from 'vue'

interface FormData {
  questions: any[]
  isActive: boolean
  name: string
  description: string
  showStepsIndividually: boolean
}

export const useFormState = (productBundleId: string) => {
  const { data, pending, error, refresh } = useFetch<FormData>('/api/form', {
    key: `form-data-${productBundleId}`,
    server: true,
    lazy: false,
    default: () => ({ 
      questions: [],
      isActive: false,
      name: '',
      description: '',
      showStepsIndividually: false
    }),
    query: {
      productBundleId
    },
    onResponse({ response }) {
      // Ensure questions are properly loaded
      if (response._data?.questions) {
        response._data.questions = response._data.questions || []
      }
    }
  })

  const formData = computed(() => data.value || { questions: [] })
  const questions = computed(() => data.value?.questions || [])
  const isFormActive = computed(() => data.value?.isActive || false)
  const formName = computed(() => data.value?.name || '')
  const formDescription = computed(() => data.value?.description || '')
  const showStepsIndividually = computed(() => data.value?.showStepsIndividually || false)
  console.log(questions.value,"questions")
  return {
    formData: readonly(formData),
    questions: readonly(questions),
    isFormActive: readonly(isFormActive),
    formName: readonly(formName),
    formDescription: readonly(formDescription),
    showStepsIndividually: readonly(showStepsIndividually),
    isLoading: readonly(pending),
    error: readonly(error),
    refresh
  }
} 