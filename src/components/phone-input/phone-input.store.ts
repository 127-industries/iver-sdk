import { createStore } from '@stencil/store'
import { getCountryByCode } from './phone-input.helpers'
import type { CountryCode, CountryInfo } from './types/phone-input.types'

interface PhoneInputStore {
  country: CountryInfo | null
}

const { state, set } = createStore<PhoneInputStore>({
  country: getCountryByCode('US')
})

export function setCountryByCode(countryCode: CountryCode) {
  if (!countryCode) {
    return
  }

  set('country', getCountryByCode(countryCode))
}

export default state
