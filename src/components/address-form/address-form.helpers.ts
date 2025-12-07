import type { FormStateKey } from './types/address-form.types'
import {
  ALPHANUMERIC_HYPHENS_REG_EXP,
  LETTERS_HYPHENS_REG_EXP,
  MORE_THAN_TWO_SPACES_REG_EXP
} from '@/components/address-form/address-form.configs'

export function capitalizeWords(input: string) {
  return input
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}

/* checks for length and if input has more than two spaces */
function commonValidator(value: string) {
  if (!value.length) {
    return 'Must not be empty!'
  } else if (MORE_THAN_TWO_SPACES_REG_EXP.test(value)) {
    return 'Must not contain more than two consecutive spaces!'
  }

  return ''
}

function lettersAndHyphensValidator(value: string) {
  if (!LETTERS_HYPHENS_REG_EXP.test(value)) {
    return 'Input contains invalid characters!'
  }

  return ''
}

const AddressFormValidationSchema: Record<FormStateKey, (value: string) => string> = {
  streetAddress: commonValidator,
  city: value => commonValidator(value) || lettersAndHyphensValidator(value) || '',
  stateProvince: value => commonValidator(value) || lettersAndHyphensValidator(value) || '',
  country: value => commonValidator(value) || lettersAndHyphensValidator(value) || '',
  postalCode: value => {
    if (!value.length) {
      return 'Postal Code must not be empty!'
    } else if (!ALPHANUMERIC_HYPHENS_REG_EXP.test(value)) {
      return 'Postal Code format is invalid!'
    }
  }
}

export function validateFormState(formStateKey: string, value: string) {
  const stateValidatorFn = AddressFormValidationSchema[formStateKey]

  if (!stateValidatorFn) {
    throw new Error(`Validator for ${formStateKey} is not defined!`)
  }

  return stateValidatorFn(value)
}
