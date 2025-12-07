/* Allowed characters: digits, +, -, (), and spaces */
import { PhoneValidationResultErrorType } from '@/components/phone-input/types/phone-input.types'

export const ALLOWED_PHONE_CHARS_REGEX = /[^0-9\-() ]/g

export const DEFAULT_L10N_ERROR_MESSAGES_MAP: Record<PhoneValidationResultErrorType, string> = {
  'TOO_SHORT': 'Given phone number is too short!',
  'TOO_LONG': 'Given phone number is too long!',
  'INVALID_COUNTRY': 'Given phone number does not belong to the chosen country!',
  'INVALID_LENGTH': 'Given phone number does not have appropriate length!',
  'NOT_A_NUMBER': 'Given input is not a phone number!',
  'INVALID': 'Given phone number is invalid!',
  'IMPOSSIBLE': 'Given phone number is impossible!',
  'EXCEPTION': 'An exception occurred during the phone number validation!'
}
