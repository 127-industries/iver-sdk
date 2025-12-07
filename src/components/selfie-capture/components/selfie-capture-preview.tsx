import { Component, Event, EventEmitter, h, Prop } from '@stencil/core'

@Component({
  tag: 'selfie-capture-preview',
  shadow: false
})
export class SelfieCapturePreview {
  @Prop() selfieUrl: string

  @Event() selfieRecapture: EventEmitter<void>
  @Event() selfieConfirm: EventEmitter<void>

  render() {
    return (
      <div class="iver-stream-with-guiding-frame-container">
        <img class="iver-selfie-capture-preview" src={this.selfieUrl} alt="person's selfie image"/>

        <div class="iver-selfie-capture-blurred-container">
          <button class="iver-selfie-capture-preview-control" onClick={() => this.selfieRecapture.emit()}>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
                 stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/>
              <path d="M3 3v5h5"/>
            </svg>
          </button>

          <button class="iver-selfie-capture-preview-control" onClick={() => this.selfieConfirm.emit()}>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
                 stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M20 6 9 17l-5-5"/>
            </svg>
          </button>
        </div>
      </div>
    )
  }
}
