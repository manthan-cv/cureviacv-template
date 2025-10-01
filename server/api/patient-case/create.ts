
export default defineEventHandler(async (event) => {
  // Set headers
  setHeader(event, 'Content-Type', 'application/json')

  try {
    // Get request body
    const body = await readBody(event)
    const { patientCaseData } = body

    console.log("test test test")
    console.log("test test test")

    // Get runtime config for environment variables
    const config = useRuntimeConfig()
    const organizationKey = config.organizationKey

    if (!organizationKey) {
      throw createError({
        statusCode: 500,
        statusMessage: 'Organization key not configured'
      })
    }
    // Call the patient case creation API
    const response = await $fetch(`${config.graphQl}/api/v1/dynamic-case`, {
      method: 'POST',
      headers: {
        'cv-api-key': organizationKey,
        'Content-Type': 'application/json'
      },
      body: patientCaseData
    })

    return response
  } catch (error: unknown) {
    console.error('Error creating patient case:', error)
    
    const errorObj = error as { statusCode?: number; statusMessage?: string; data?: any; response?: any }
    
    console.log("test test test", errorObj);

    console.log("hi hi hi", errorObj);

    // Handle specific error cases
    if (errorObj.data?.error) {
      const errorMessage = errorObj.data.error
      
      if (errorMessage.includes('Payments are disabled')) {
        throw createError({
          statusCode: 400,
          statusMessage: 'Payments are currently disabled. Please contact support for assistance.'
        })
      }
      
      if (errorMessage.includes('phoneNumber')) {
        throw createError({
          statusCode: 400,
          statusMessage: 'Invalid phone number format. Please check your phone number and try again.'
        })
      }
      
      // For other specific errors, return the API error message
      throw createError({
        statusCode: errorObj.statusCode || 500,
        statusMessage: errorMessage
      })
    }
    
    if (errorObj.statusCode) {
      throw createError({
        statusCode: errorObj.statusCode,
        statusMessage: errorObj.statusMessage || 'Patient case creation failed'
      })
    }

    throw createError({
      statusCode: 500,
      statusMessage: 'Failed to create patient case'
    })
  }
}) 