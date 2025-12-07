import { Component, h, Host, Prop, State } from '@stencil/core'
import { parsePhoneNumber, validatePhoneNumber } from './phone-input.helpers'
import phoneInputStore, { setCountryByCode } from './phone-input.store'
import { CountryCode, PhoneValidationResultErrorType } from './types/phone-input.types'
import { ALLOWED_PHONE_CHARS_REGEX, DEFAULT_L10N_ERROR_MESSAGES_MAP } from './phone-input.configs'

// TODO: extract all constants and configs into .configs.ts file
// TODO: implement virtual lists for countries
@Component({
  tag: 'phone-input',
  styleUrl: 'phone-input.css',
  shadow: false
})
export class PhoneInput {
  @Prop() defaultCountryCode?: CountryCode = 'US'
  @Prop() validationMode: 'blur' | 'touched' = 'touched'
  @Prop() l10nErrorMessagesMap?: Record<PhoneValidationResultErrorType, string> = DEFAULT_L10N_ERROR_MESSAGES_MAP
  @Prop() placeholder: string = 'Enter phone number'

  @State() lastCursorPosition: number = 0
  @State() e164PhoneNumber: string = ''
  @State() errorMessage: string = ''
  @State() phoneNumberInputValue: string = ''

  /* this unreactive state is used to track is input field revisited after initial blur event happens,
     this is used to start validating on each input event after initial blur */
  private isInputRevisited: boolean = false

  private phoneInputRef?: HTMLInputElement

  componentDidLoad() {
    setCountryByCode(this.defaultCountryCode)
  }

  render() {
    return (
      <Host class="iver-sdk phone-input-wrapper">
        <label htmlFor="phone-input-field">Phone Number</label>

        <div class="phone-input-container">
          <country-dropdown/>
          <input
            id="phone-input-field"
            ref={(el) => (this.phoneInputRef = el)}
            class={{
              'error': !!this.errorMessage
            }}
            type="text"
            inputMode="numeric"
            placeholder={this.placeholder}
            value={this.phoneNumberInputValue}
            onInput={this.handleInputChange}
            onBlur={this.handleBlur}
            tabIndex={0}
          />
        </div>

        {this.errorMessage && <span class="error-message">{this.errorMessage}</span>}
      </Host>
    )
  }

  /* Exposed for access by getIdentityData */
  public getData = () => {
    return {
      phone: this.e164PhoneNumber
    }
  }

  private handleInputChange = (event: Event) => {
    const input = (event.target ?? {}) as HTMLInputElement
    const sanitizedValue = input.value.replace(ALLOWED_PHONE_CHARS_REGEX, '')

    // TODO: Add phone number formatting if there is time. The main problem there will be cursor positioning logic
    /* TODO: when user has entered some unallowed char (i.e. letter), then compare previous value and sanitized value and if they are the same,
        avoid going further with logic, because it is already done in previous iteration */

    const parsedPhoneNumber = parsePhoneNumber(sanitizedValue, phoneInputStore.country.code)

    /* for some internal reason StencilJS does not update input value when this.phoneNumberInputValue is updated, so it is required to manually update with ref */
    this.phoneInputRef.value = sanitizedValue
    this.phoneNumberInputValue = sanitizedValue
    this.e164PhoneNumber = parsedPhoneNumber.format.e164

    if (this.isInputRevisited && this.validationMode === 'touched') {
      this.validatePhoneNumber()
    }
  }

  private handleBlur = () => {
    this.isInputRevisited = true
    this.validatePhoneNumber()
  }

  private validatePhoneNumber = () => {
    const validationResult = validatePhoneNumber(
      this.e164PhoneNumber,
      phoneInputStore.country?.code,
      this.l10nErrorMessagesMap
    )

    this.errorMessage = validationResult.message
  }
}
