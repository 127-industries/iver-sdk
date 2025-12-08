import {
  CameraError,
  CustomPermissionState,
  OnPermissionStatusChange,
  SelfieCaptureOptions
} from '@/components/selfie-capture/types/selfie-capture.types'
import {
  CAMERA_ERROR_LOOKUP,
  FALLBACK_CAMERA_PERMISSION_ERROR
} from '@/components/selfie-capture/selfie-capture.configs'

export async function setupVideoStream(videoRef: HTMLVideoElement, facingMode: VideoFacingModeEnum) {
  if (!videoRef) {
    throw new Error('You must specify a video element!')
  }

  let isStreamReady = false

  const stream = await navigator.mediaDevices.getUserMedia(getMediaStreamConstrains(facingMode))

  videoRef.srcObject = stream

  await new Promise<void>((resolve, reject) => {
    videoRef.onloadedmetadata = () => {
      isStreamReady = true
      resolve()
    }
    videoRef.onerror = () => {
      isStreamReady = true
      reject()
    }
  })

  await videoRef.play()
  isStreamReady = true

  return { stream, isStreamReady }
}

export function handleCameraError(error: any): CameraError {
  return CAMERA_ERROR_LOOKUP[error.name] ?? FALLBACK_CAMERA_PERMISSION_ERROR
}

export async function queryCameraPermissions(onPermissionStatusChange: OnPermissionStatusChange): Promise<CustomPermissionState> {
  if (!(navigator.permissions)) {
    console.error('navigator.permissions not supported!')
    return 'not-supported'
  }

  const permissionStatus = await navigator.permissions.query({name: 'camera' as PermissionName})

  /* register handler when permission status changes - this will trigger event emit */
  permissionStatus.onchange = async () => {
    await onPermissionStatusChange(permissionStatus)
  }

  return permissionStatus.state
}

/** @returns {Promise<string>} Image in base64 format */
export async function captureSelfie(canvasRef: HTMLCanvasElement, videoRef: HTMLVideoElement, selfieCaptureOptions: SelfieCaptureOptions): Promise<string> {
  if (!videoRef) {
    throw new Error('Video element is not available')
  }

  if (!canvasRef) {
    throw new Error('Canvas element is not available')
  }

  return new Promise((resolve, reject) => {
    const canvasContext = canvasRef.getContext('2d', { alpha: false })

    if (!canvasContext) {
      return reject(new Error('Canvas context not available'))
    }

    canvasRef.width = selfieCaptureOptions.targetWidth
    canvasRef.height = selfieCaptureOptions.targetHeight

    /* enable smoothing to achieve better image quality */
    canvasContext.imageSmoothingEnabled = true
    canvasContext.imageSmoothingQuality = 'high'

    /* perform horizontal flip of the canvas context in make output image look like mirror reflection (or real selfie) */
    canvasContext.translate(canvasRef.width, 0)
    canvasContext.scale(-1, 1)

    canvasContext.drawImage(videoRef, 0, 0, canvasRef.width, canvasRef.height)
    canvasRef.toBlob(
      transformBlobToBase64(resolve, reject),
      selfieCaptureOptions.type,
      selfieCaptureOptions.imageQuality
    )
  })
}

export function stopStream(stream: MediaStream) {
  if (!stream) {
    return
  }

  stream.getTracks().forEach(track => track.stop())
}

function transformBlobToBase64(resolve: (value: (string | PromiseLike<string>)) => void, reject: (reason?: any) => void) {
  return (blob: Blob) => {
    if (!blob) {
      return reject(new Error('Failed to create blob!'))
    }

    const reader = new FileReader()
    reader.onloadend = () => {
      /* this will resolve with base64 image as return of the outer scope Promise in captureSelfie fn */
      resolve(reader.result as string)
    }
    reader.onerror = () => {
      reject(new Error('Failed to read blob!'))
    }

    reader.readAsDataURL(blob)
  }
}

export function calculateVideoAspectRation(videoRef: HTMLVideoElement) {
  /* calculate aspect ratio and setup canvas height and width based on it */
  return videoRef.videoWidth / videoRef.videoHeight
}

function getMediaStreamConstrains(facingMode: VideoFacingModeEnum): MediaStreamConstraints {
  return {
    video: {
      facingMode
    },
    audio: false
  }
}
