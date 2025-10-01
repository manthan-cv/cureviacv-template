import { useFetch } from 'nuxt/app'
import { computed, readonly } from 'vue'

interface OrganizationData {
  productBundles: Array<{
    tag?: string
    [key: string]: any
  }>
  [key: string]: any
}

export const useOrganizationState = () => {
  const { data, pending, error, refresh } = useFetch<OrganizationData>('/api/organization', {
    key: 'organization-data',
    server: true,
    lazy: false,
    default: () => ({ productBundles: [] }),
    transform: (data: OrganizationData) => {
      // Extract categories from product bundles
      const categories = new Set<string>()
      data.productBundles?.forEach(bundle => {
        if (bundle.tag) {
          categories.add(bundle.tag)
        }
      })
      return {
        ...data,
        categories: Array.from(categories)
      }
    }
  })

  const organizationData = computed(() => data.value || { productBundles: [] })
  const categories = computed(() => data.value?.categories || [])
  const products = computed(() => data.value?.productBundles || [])
  const faq = computed(() => data.value?.faq || [])


  return {
    organizationData: readonly(organizationData),
    categories: readonly(categories),
    products: readonly(products),
    isLoading: readonly(pending),
    faq: readonly(faq),
    error: readonly(error),
    refresh
  }
}