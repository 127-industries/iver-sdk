import * as PhoneNumberLib from 'libphonenumber-js'
import {
  CountryCode,
  CountryInfo,
  ParsedPhoneNumber,
  PhoneValidationResult,
  PhoneValidationResultErrorType
} from '@/components/phone-input/types/phone-input.types'
import COUNTRIES from '@/configs/countries.json'

/**
 * Formats phone number as user types in input field
 */
export function formatAsYouType(input: string, countryCode?: PhoneNumberLib.CountryCode) {
  const formatter = new PhoneNumberLib.AsYouType(countryCode)

  const formatted = formatter.input(input)
  const template = formatter.getTemplate()

  return { formatted, template }
}

export function getCountryCallingCode(countryCode: CountryCode) {
  return `+${PhoneNumberLib.getCountryCallingCode(countryCode)}`
}

export function getCountryByCode(code: CountryCode): CountryInfo {
  const { name, flag } = COUNTRIES[code]

  const searchQuery = `${name.toLowerCase()} ${code.toLowerCase()}`
  const callingCode = getCountryCallingCode(code)

  return {
    name,
    flag,
    code,
    callingCode,
    searchQuery
  }
}

export function getCountries(): CountryInfo[] {
  return PhoneNumberLib.getCountries().map(getCountryByCode)
}

/**
 * Generates custom Phone Number output that will be used to determine country and international, national and E.164 formats as user types
 */
export function parsePhoneNumber(phoneNumber: string, countryCode?: CountryCode): ParsedPhoneNumber {
  try {
    /* parsePhoneNumberWithError will throw an error when phone number is incomplete */
    const parsed = PhoneNumberLib.parsePhoneNumberWithError(phoneNumber, countryCode)

    return {
      country: getCountryByCode(parsed.country),
      format: {
        e164: parsed.format('E.164'),
        international: parsed.formatInternational(),
        national: parsed.formatNational()
      },
      type: parsed.getType() ?? 'NOT_DEFINED'
    }
  } catch (error) {
    return {
      country: null,
      format: {
        e164: '',
        international: '',
        national: ''
      },
      type: 'NOT_DEFINED'
    }
  }
}

/**
 * Checks if phone number is possible, valid and if length is appropriate
 */
export function validatePhoneNumber(phoneNumber: string, countryCode?: CountryCode, l10nErrorMessagesMap?: Record<PhoneValidationResultErrorType, string>): PhoneValidationResult {
  if (!phoneNumber || phoneNumber.trim() === '') {
    return {
      error: 'NOT_A_NUMBER',
      message: l10nErrorMessagesMap?.['NOT_A_NUMBER']
    }
  }

  try {
    let error: PhoneValidationResultErrorType | null

    if (!PhoneNumberLib.isValidPhoneNumber(phoneNumber, countryCode)) {
      error = 'INVALID'
    } else if (!PhoneNumberLib.isPossiblePhoneNumber(phoneNumber, countryCode)) {
      error = 'IMPOSSIBLE'
    } else {
      error = PhoneNumberLib.validatePhoneNumberLength(phoneNumber, countryCode) ?? null
    }

    return {
      error,
      message: error ? l10nErrorMessagesMap[error] : null
    }
  } catch {
    return {
      error: 'EXCEPTION',
      message: l10nErrorMessagesMap?.['EXCEPTION']
    }
  }
}
