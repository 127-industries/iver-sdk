import { IVerComponentController } from './sdk/iver-component-controller'

declare global {
  interface Window {
    IVerComponentController: typeof IVerComponentController
  }
}

export default function() {
  if (typeof window !== 'undefined') {
    window.IVerComponentController = IVerComponentController
    console.log('iVer SDK loaded successfully')
  }
}
