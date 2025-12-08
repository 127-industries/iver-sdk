import { Component, h, Host, Prop, State } from '@stencil/core'
import FormInputGroup from './components/form-input-group'
import * as AddressFormHelpers from './address-form.helpers'
import type { AddressFormState, FormStateKey } from './types/address-form.types'
import { TRANSFORMER_LOOKUP, TRANSFORMER_TYPES } from '@/components/address-form/address-form.configs'
import { IVerComponentController } from '@/sdk/iver-component-controller'

@Component({
  tag: 'address-form',
  styleUrl: 'address-form.css',
  shadow: false
})
export class AddressForm {
  @Prop() hasSubmit: boolean = false
  @Prop() controller: IVerComponentController
  @Prop() unregisterControllerOnUnmount: boolean = true
  @State() streetAddress: AddressFormState = {
    value: '',
    error: '',
    touched: false
  }
  @State() city: AddressFormState = {
    value: '',
    error: '',
    touched: false
  }
  @State() stateProvince: AddressFormState = {
    value: '',
    error: '',
    touched: false
  }
  @State() country: AddressFormState = {
    value: '',
    error: '',
    touched: false
  }
  @State() postalCode: AddressFormState = {
    value: '',
    error: '',
    touched: false
  }
  private componentId = 'address-form'

  componentDidLoad() {
    if (this.controller) {
      this.controller.register(this.componentId, this.getData)
    }
  }

  disconnectedCallback() {
    if (this.unregisterControllerOnUnmount) {
      this.controller.unregister(this.componentId)
    }
  }

  render() {
    return (
      <Host class="iver-sdk iver-address-form-container">
        <form class="iver-address-form" onSubmit={this.handleSubmit}>
          <FormInputGroup
            label="Street Address"
            input={{
              id: 'street-address',
              type: 'text',
              onInput: (event) => this.handleInput('streetAddress', event),
              onBlur: () => this.handleBlur('streetAddress'),
              value: this.streetAddress.value,
              placeholder: '123 Main Street'
            }}
            error={this.streetAddress.error}
          />

          <FormInputGroup
            label="City"
            input={{
              id: 'city',
              type: 'text',
              onInput: (event) => this.handleInput('city', event),
              onBlur: () => this.handleBlur('city'),
              value: this.city.value,
              placeholder: 'New York'
            }}
            error={this.city.error}
          />

          <FormInputGroup
            label="State Province"
            input={{
              id: 'state-province',
              type: 'text',
              onInput: (event) => this.handleInput('stateProvince', event),
              onBlur: () => this.handleBlur('stateProvince'),
              value: this.stateProvince.value,
              placeholder: 'New York'
            }}
            error={this.stateProvince.error}
          />

          <FormInputGroup
            label="Country"
            input={{
              id: 'country',
              type: 'text',
              onInput: (event) => this.handleInput('country', event),
              onBlur: () => this.handleBlur('country'),
              value: this.country.value,
              placeholder: 'United States'
            }}
            error={this.country.error}
          />

          <FormInputGroup
            label="Postal/Zip Code"
            input={{
              id: 'postal-code',
              type: 'text',
              onInput: (event) => this.handleInput('postalCode', event),
              onBlur: () => this.handleBlur('postalCode'),
              value: this.postalCode.value,
              placeholder: '10001'
            }}
            error={this.postalCode.error}
          />

          {
            this.hasSubmit && <button type="submit" class="iver-submit-button">Submit Address</button>
          }
        </form>
      </Host>
    )
  }

  /* Exposed for access by getIdentityData */
  public getData = () => {
    return {
      address: {
        street: this.streetAddress.value,
        city: this.city.value,
        state: this.stateProvince.value,
        country: this.country.value,
        postalCode: this.postalCode.value
      }
    }
  }

  private handleInput = (formStateKey: FormStateKey, event: InputEvent) => {
    const inputElement = event.target as HTMLInputElement
    const value = inputElement.value

    let transformedValue = ''

    /* in order to provide better UX, perform first letter capitalization transformation for each word so users can type lower-case and form can preserve some kind of structure */
    const transformerType = TRANSFORMER_LOOKUP[formStateKey]
    if (transformerType === TRANSFORMER_TYPES.FirstLetterCap) {
      transformedValue = AddressFormHelpers.capitalizeWords(value)
    } else if (transformerType === TRANSFORMER_TYPES.UpperCase) {
      transformedValue = value.toUpperCase()
    } else {
      transformedValue = value
    }

    const currentFormState = this[formStateKey]

    /* if current field has already been visited, perform validation on each change, don't wait for onBlur event handler to be invoked */
    let error = currentFormState.error

    if (currentFormState.touched) {
      error = AddressFormHelpers.validateFormState(formStateKey, transformedValue)
    }

    /* Stencil's reactivity system under the hood performs reference check so nested states changes will not be detected
       with that in mind, we need to create new form state object with updated value in order to trigger rerender
    */
    this[formStateKey] = {
      ...currentFormState,
      error,
      value: transformedValue
    }
  }

  private handleSubmit = (event: SubmitEvent) => {
    event.preventDefault()
  }

  private handleBlur = (formStateKey: FormStateKey) => {
    const error = AddressFormHelpers.validateFormState(formStateKey, this[formStateKey].value)

    this[formStateKey] = {
      ...this[formStateKey],
      error,
      touched: true
    }
  }
}
