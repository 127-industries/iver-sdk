export type CameraErrorName =
  'NotAllowedError'
  | 'PermissionDeniedError'
  | 'NotFoundError'
  | 'DevicesNotFoundError'
  | 'NotReadableError'
  | 'TrackStartError'
  | 'UnsupportedEnvironment'

export type CameraErrorCode = 'PERMISSION_DENIED' | 'NO_CAMERA' | 'CAMERA_IN_USE' | 'CAPTURE_FAILED' | 'UNKNOWN_ERROR' | 'UNSUPPORTED_ENVIRONMENT'

export type CameraError = {
  code: CameraErrorCode
  message: string
}

export type CustomPermissionState = PermissionState | 'not-supported'

export type OnPermissionStatusChange = (permissionStatus: PermissionStatus) => Promise<void>

export type SelfieCaptureOptions = {
  targetWidth: number
  targetHeight: number
  imageQuality: number
  type: string
}
