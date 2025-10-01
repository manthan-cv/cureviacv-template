import type { ApiRequest } from './base-handler'
import { BaseApiHandler } from './base-handler'
import type { FormByProductBundleResponse } from '../../../types/api'

export interface FormData {
  caseTypes: string | null
  description: string
  id: string
  isActive: boolean
  name: string
  questions: any[]
  versionId: string
  versionNumber: number
  showStepsIndividually: boolean
}

export class FormHandler extends BaseApiHandler {
  private organizationId: string
  private productBundleId: string

  constructor(organizationId: string, productBundleId: string) {
    const config = useRuntimeConfig();
    super({
      baseUrl: `${config.graphQl}`,
      headers: {
        'Content-Type': 'application/json'
      },
      timeout: 30000
    })
    this.organizationId = organizationId
    this.productBundleId = productBundleId
  }

  private getQuery(): string {
    return `
      query FormByProductBundle($organizationId: String, $productBundleId: String) {
        formByProductBundle(
          organizationId: $organizationId
          productBundleId: $productBundleId
        ) {
          caseTypes
          description
          id
          isActive
          name
          questions {
            hint
            id
            isPHI
            options
            placeholder
            required
            text
            type
            renderMode
            index
            condition {
              questionIndex
              response
              __typename
            }
            document {
              id
              fileName
              isGlobal
              __typename
            }
            __typename
          }
          versionId
          versionNumber
          showStepsIndividually
          __typename
        }
      }
    `
  }

  private createRequest(): ApiRequest {
    return {
      url: '/graphql/',
      method: 'POST',
      body: {
        operationName: 'FormByProductBundle',
        variables: {
          organizationId: this.organizationId,
          productBundleId: this.productBundleId
        },
        query: this.getQuery()
      }
    }
  }

  async fetchData(): Promise<FormData> {
    try {
      const response = await this.makeRequest<FormByProductBundleResponse>(this.createRequest())
      return response.data.data.formByProductBundle
    } catch (error) {
      console.error('Error fetching form data:', error)
      throw new Error('Failed to fetch form data')
    }
  }
} 