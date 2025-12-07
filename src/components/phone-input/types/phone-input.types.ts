import * as PhoneNumberLib from 'libphonenumber-js'
import { CountryCode } from 'libphonenumber-js'

export type CountryInfo = {
  name: string
  code: CountryCode
  callingCode: string
  flag?: string
  searchQuery: string /* this is name + code combined for search purposes */
}

export type ParsedPhoneNumber = {
  country: CountryInfo | null,
  format: {
    e164: string
    international: string
    national: string
  }
  type: PhoneNumberLib.NumberType | 'NOT_DEFINED'
}

export type PhoneValidationResultErrorType = 'TOO_SHORT' | 'TOO_LONG' | 'INVALID_COUNTRY' | 'INVALID_LENGTH' | 'NOT_A_NUMBER' | 'INVALID' | 'EXCEPTION' | 'IMPOSSIBLE'

export type PhoneValidationResult = {
  error: PhoneValidationResultErrorType | null
  message: string | null
}

export type { CountryCode }
