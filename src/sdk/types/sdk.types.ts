export interface SdkOptions {
  appId: string
  environment: 'sandbox' | 'production'
  onReady?: () => void
  onError?: (error: Error) => void
}

export interface FlowConfig {
  appId: string
  baseUrl: string
  containerId?: string
}

export interface FlowResult {
  success: boolean
  data?: any
  error?: string
}
