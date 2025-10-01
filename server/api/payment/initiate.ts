export default defineEventHandler(async (event) => {
  // Set headers
  setHeader(event, 'Content-Type', 'application/json')

  try {
    // Get request body
    const body = await readBody(event)
    const { amount } = body

    // Get runtime config for environment variables
    const config = useRuntimeConfig()
    const organizationKey = config.organizationKey

    if (!organizationKey) {
      throw createError({
        statusCode: 500,
        statusMessage: 'Organization key not configured'
      })
    }

    // Call the new initiatePayment API
    const response = await $fetch(`${config.graphQl}/api/v1/payments/setup`, {
      method: 'POST',
      headers: {
        'cv-api-key': organizationKey,
        'Content-Type': 'application/json'
      },
      body: {
        amount: amount
      }
    })

    return response
  } catch (error: unknown) {
    console.error('Error initiating payment:', error)
    
    const errorObj = error as { statusCode?: number; statusMessage?: string; data?: unknown; response?: unknown }
    
    if (errorObj?.statusCode) {
      throw createError({
        statusCode: errorObj.statusCode,
        statusMessage: errorObj.statusMessage || 'Payment initiation failed'
      })
    }

    throw createError({
      statusCode: 500,
      statusMessage: 'Failed to initiate payment'
    })
  }
}) 