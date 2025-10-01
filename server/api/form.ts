 import { ApiHandlerFactory } from './handlers/handler-factory'

export default defineEventHandler(async (event) => {
  // Set headers for caching
  setHeader(event, 'Content-Type', 'application/json')
  setHeader(event, 'Cache-Control', 'public, max-age=300') // Cache for 5 minutes

  try {
    // Get query parameters
    const query = getQuery(event)
    const productBundleId = query.productBundleId as string

    if (!productBundleId) {
      return {
        questions: [],
        isActive: false,
        name: '',
        description: '',
        showStepsIndividually: false
      }
    }

    // Get runtime config for environment variables
    const config = useRuntimeConfig()
    const organizationId = config.organizationId || ''

    if (!organizationId) {
      console.error('Organization ID not found in environment variables')
      return {
        questions: [],
        isActive: false,
        name: '',
        description: '',
        showStepsIndividually: false
      }
    }

    const handler = ApiHandlerFactory.getHandler('form', {
      organizationId,
      productBundleId
    })
    const data = await handler.fetchData()
    return data
  } catch (error: unknown) {
    console.error('Error fetching form data:', error)
    return {
      questions: [],
      isActive: false,
      name: '',
      description: '',
      showStepsIndividually: false
    }
  }
}) 