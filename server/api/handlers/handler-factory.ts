import type { BaseApiHandler } from './base-handler'
import { OrganizationHandler } from './organization-handler'
import { FormHandler } from './form-handler'

export type HandlerType = 'organization' | 'form'

export interface HandlerConfig {
  organization?: {
    linkName?: string
  }
  form?: {
    organizationId: string
    productBundleId: string
  }
}

export class ApiHandlerFactory {
  private static handlers = new Map<string, BaseApiHandler>()

  static createHandler(type: HandlerType, config?: HandlerConfig[HandlerType]): BaseApiHandler {
    const key = `${type}-${JSON.stringify(config || {})}`
    
    if (this.handlers.has(key)) {
      return this.handlers.get(key)!
    }

    let handler: BaseApiHandler

    switch (type) {
      case 'organization':
        handler = new OrganizationHandler((config as HandlerConfig['organization'])?.linkName || '')
        break
      case 'form':
        { 
          const formConfig = config as HandlerConfig['form']
          if (!formConfig?.organizationId || !formConfig?.productBundleId) {
            throw new Error('Form handler requires organizationId and productBundleId')
          }
          handler = new FormHandler(
            formConfig.organizationId, 
            formConfig.productBundleId
          )
          break 
        }
      default:
        throw new Error(`Unknown handler type: ${type}`)
    }

    this.handlers.set(key, handler)
    return handler
  }

  static getHandler(type: HandlerType, config?: HandlerConfig[HandlerType]): BaseApiHandler {
    return this.createHandler(type, config)
  }

  static clearCache(): void {
    this.handlers.clear()
  }

  static getAvailableHandlers(): HandlerType[] {
    return ['organization', 'form']
  }
} 