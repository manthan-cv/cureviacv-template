export interface ApiConfig {
  baseUrl: string
  headers?: Record<string, string>
  timeout?: number
}

export interface ApiRequest {
  url: string
  method: string
  headers?: Record<string, string>
  body?: any
}

export interface ApiResponse<T = any> {
  data: T
  status: number
  headers: Record<string, string>
}

export abstract class BaseApiHandler {
  protected config: ApiConfig

  constructor(config: ApiConfig) {
    this.config = config
  }

  protected async makeRequest<T>(request: ApiRequest): Promise<ApiResponse<T>> {
    const url = `${this.config.baseUrl}${request.url}`
    const headers = {
      'Content-Type': 'application/json',
      ...this.config.headers,
      ...request.headers
    }

    const options: RequestInit = {
      method: request.method,
      headers,
      body: request.body ? JSON.stringify(request.body) : undefined
    }

    const response = await fetch(url, options)
    const data = await response.json()

    return {
      data,
      status: response.status,
      headers: Object.fromEntries(response.headers.entries())
    }
  }

  abstract fetchData(): Promise<any>
} 