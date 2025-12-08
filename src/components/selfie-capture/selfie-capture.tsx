import { Component, h, Host, Prop, State } from '@stencil/core'
import * as SelfieCaptureHelpers from '@/components/selfie-capture/selfie-capture.helpers'
import type { CameraError, CustomPermissionState } from '@/components/selfie-capture/types/selfie-capture.types'
import { CAMERA_ERROR_LOOKUP } from '@/components/selfie-capture/selfie-capture.configs'
import { IVerComponentController } from '@/sdk/iver-component-controller'

/**
 * FLOW Description
 * 1. By clicking on Start Camera button call initializeCamera
 * 2. check for already set permissions, because some users could have already denied / granted permission; if denied send users to Permissions Request screen
 * 3. listen for permissions change in order to update permission state which will determine if video element will be displayed or not some users can change access permission after camera is inited
 * 4. setup stream and video element with front (user) facing camera; bind stream to the video element
 * 5. handle potential errors that may occur when setting up stream - NEED TO RESEARCH MORE
 * 6. setup guiding frame overlay
 * 7. capture / preview image with canvas element on button click / tap
 * 8. retake image
 * 9. submit image -> store image in memory as base64
 */
const FACING_MODE = 'user'

@Component({
  tag: 'selfie-capture',
  styleUrl: 'selfie-capture.css',
  shadow: false
})
export class SelfieCapture {
  @Prop() controller: IVerComponentController
  @Prop() unregisterControllerOnUnmount: boolean = true
  @Prop() imageQuality: number = 0.92
  @Prop() targetWidth: number = 1080
  @Prop() enableGuide: boolean = true

  @State() selfieUrl: string | null = null
  @State() cameraError: CameraError | null = null
  @State() permissionState: CustomPermissionState = 'prompt'
  @State() isCapturing: boolean = false
  @State() isStreamReady: boolean = false
  @State() stream: MediaStream

  @State() isImageConfirmed: boolean = false

  private videoRef?: HTMLVideoElement
  private canvasRef?: HTMLCanvasElement
  private componentId = 'selfie-capture'

  async componentDidLoad() {
    if (this.controller) {
      this.controller.register(this.componentId, this.getData)
    }

    await this.initializeCamera()
  }

  disconnectedCallback() {
    this.stopVideStream()

    if (this.unregisterControllerOnUnmount) {
      this.controller.unregister(this.componentId)
    }
  }

  render() {
    if (this.isImageConfirmed) {
      return (
        <Host class="iver-sdk iver-selfie-capture-container">
          <img class="iver-selfie-capture-preview" src={this.selfieUrl} alt="person's selfie image"/>
        </Host>
      )
    }

    if (this.selfieUrl) {
      return (
        <Host class="iver-sdk iver-selfie-capture-container">
          <selfie-capture-preview
            selfieUrl={this.selfieUrl}
            onSelfieConfirm={this.confirmSelfie}
            onSelfieRecapture={this.recaptureSelfie}
          />
        </Host>
      )
    }

    return (
      <Host class="iver-sdk iver-selfie-capture-container">
        <div class="iver-stream-with-guiding-frame-container">
          {
            this.cameraError && (
              <div class="iver-selfie-capture-camera-error-container">
                <span class="iver-error">{this.cameraError.message}</span>
              </div>
            )
          }

          <div class="iver-selfie-capture-guiding-frame"/>
          <video
            ref={(el) => (this.videoRef = el)}
            class="iver-selfie-capture-stream"
          />
          <div class="iver-selfie-capture-blurred-container">
            <button class="iver-selfie-capture-button" onClick={this.captureSelfie}/>
          </div>
        </div>

        <canvas ref={(el) => (this.canvasRef = el)} class="iver-selfie-capture-canvas"/>
      </Host>
    )
  }

  /* Exposed for access by getIdentityData */
  public getData = () => {
    return {
      selfieUrl: this.selfieUrl
    }
  }

  private async initializeCamera() {
    try {
      this.permissionState = await SelfieCaptureHelpers.queryCameraPermissions(this.handlePermissionStatusChange)

      /* if user denied permissions do not attempt to set up stream, just early return */
      if (this.permissionState === 'denied') {
        this.cameraError = CAMERA_ERROR_LOOKUP.PermissionDeniedError
        return
      } else if (this.permissionState === 'not-supported') {
        this.cameraError = CAMERA_ERROR_LOOKUP.UnsupportedEnvironment
        return
      }

      const result = await this.setupVideoStream()
      this.stream = result.stream
    } catch (error) {
      this.cameraError = SelfieCaptureHelpers.handleCameraError(error)
    }
  }

  private handlePermissionStatusChange = async (permissionStatus: PermissionStatus) => {
    this.permissionState = permissionStatus.state

    if (this.permissionState === 'granted' || this.permissionState === 'prompt') {
      this.cameraError = null
      await this.setupVideoStream()
    } else if (this.permissionState === 'denied') {
      this.cameraError = CAMERA_ERROR_LOOKUP.PermissionDeniedError
    }
  }

  private setupVideoStream = async () => SelfieCaptureHelpers.setupVideoStream(this.videoRef, FACING_MODE)

  private stopVideStream = () => {
    if (this.stream) {
      this.stream.getTracks().forEach(track => track.stop())
    }

    if (this.videoRef) {
      this.videoRef.srcObject = null
    }

    this.stream = null
  }

  private captureSelfie = async () => {
    if (this.isCapturing) {
      console.warn('Capturing is being performed!')
      return
    }

    this.isCapturing = true
    const selfieCaptureOptions = {
      targetWidth: this.targetWidth,
      targetHeight: this.targetWidth / SelfieCaptureHelpers.calculateVideoAspectRation(this.videoRef),
      imageQuality: this.imageQuality,
      type: 'image/jpeg'
    }

    try {
      this.selfieUrl = await SelfieCaptureHelpers.captureSelfie(this.canvasRef, this.videoRef, selfieCaptureOptions)
    } catch (error) {
      this.cameraError = {
        code: 'CAPTURE_FAILED',
        message: 'Failed to capture image. Please try again.'
      }
    } finally {
      this.isCapturing = false
    }
  }

  private recaptureSelfie = async () => {
    this.stopVideStream()

    this.selfieUrl = null
    await this.initializeCamera()
  }

  private confirmSelfie = () => {
    this.stopVideStream()
    this.isImageConfirmed = true
  }
}
