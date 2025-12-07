import type { FormStateKey } from '@/components/address-form/types/address-form.types'

export const TRANSFORMER_TYPES = {
  FirstLetterCap: 'first-letter-cap',
  UpperCase: 'uppercase'
}

export const TRANSFORMER_LOOKUP: Record<FormStateKey, 'first-letter-cap' | 'uppercase'> = {
  streetAddress: 'first-letter-cap',
  city: 'first-letter-cap',
  stateProvince: 'first-letter-cap',
  country: 'first-letter-cap',
  postalCode: 'uppercase'
}

export const LETTERS_HYPHENS_REG_EXP = /^[a-zA-Z\s-]+$/u
export const ALPHANUMERIC_HYPHENS_REG_EXP = /^[a-zA-Z0-9\s-]+$/
export const MORE_THAN_TWO_SPACES_REG_EXP = /\s{2,}/
