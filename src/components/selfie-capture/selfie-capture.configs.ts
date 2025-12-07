import type { CameraError, CameraErrorName } from '@/components/selfie-capture/types/selfie-capture.types'

export const CAMERA_ERROR_LOOKUP: Record<CameraErrorName, CameraError> = {
  'NotAllowedError': {
    code: 'PERMISSION_DENIED',
    message: 'Camera access denied. Please enable camera permissions in your browser settings.'
  },
  'PermissionDeniedError': {
    code: 'PERMISSION_DENIED',
    message: 'Camera access denied. Please enable camera permissions in your browser settings.'
  },
  'NotFoundError': {
    code: 'NO_CAMERA',
    message: 'No camera found on this device.'
  },
  'DevicesNotFoundError': {
    code: 'NO_CAMERA',
    message: 'No camera found on this device.'
  },
  'NotReadableError': {
    code: 'CAMERA_IN_USE',
    message: 'Camera is already in use by another application.'
  },
  'TrackStartError': {
    code: 'CAMERA_IN_USE',
    message: 'Camera is already in use by another application.'
  },
  'UnsupportedEnvironment': {
    code: 'UNSUPPORTED_ENVIRONMENT',
    message: 'Current environment doesn\'t support camera access.'
  }
}

export const FALLBACK_CAMERA_PERMISSION_ERROR = {
  code: 'UNKNOWN_ERROR',
  message: 'Failed to access camera. Please try again.'
}
