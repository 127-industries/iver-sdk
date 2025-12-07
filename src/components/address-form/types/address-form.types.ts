export interface AddressFormState {
  value: string
  error?: string
  /* will be used to perform validation when field is revisited */
  touched?: boolean
}

export type FormStateKey = 'streetAddress' | 'city' | 'stateProvince' | 'country' | 'postalCode'
