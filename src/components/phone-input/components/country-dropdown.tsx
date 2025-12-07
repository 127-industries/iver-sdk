import { Component, Element, h, Host, State } from '@stencil/core'
import { getCountries } from '@/components/phone-input/phone-input.helpers'
import { CountryDropdownTrigger } from './country-dropdown-trigger'
import phoneInputStore from '@/components/phone-input/phone-input.store'

@Component({
  tag: 'country-dropdown',
  styleUrl: 'country-dropdown.css',
  shadow: false
})
export class CountryDropdown {
  @Element() countryDropdownRef!: HTMLElement
  @State() isOpen: boolean = false

  componentDidLoad() {
    document.addEventListener('click', this.handleClickOutside)
  }

  disconnectedCallback() {
    document.removeEventListener('click', this.handleClickOutside)
  }

  render() {
    return (
      <Host>
        <CountryDropdownTrigger
          country={phoneInputStore.country}
          isOpen={this.isOpen}
          onClick={() => this.handleTriggerToggled()}
        />

        {(
          this.isOpen && (
            <country-dropdown-menu
              countries={getCountries()}
              onCountrySelected={() => this.handleTriggerToggled()}
            />
          )
        )}
      </Host>
    )
  }

  private handleClickOutside = (event: MouseEvent) => {
    if (this.countryDropdownRef && !this.countryDropdownRef.contains(event.target as Node)) {
      this.isOpen = false
    }
  }

  private handleTriggerToggled = () => {
    this.isOpen = !this.isOpen
  }
}
