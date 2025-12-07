import { Component, Element, Event, EventEmitter, h, Host, Prop, State } from '@stencil/core'
import { CountryDropdownMenuItem } from '@/components/phone-input/components/country-dropdown-menu-item'
import phoneInputStore from '@/components/phone-input/phone-input.store'
import { CountryInfo } from '@/components/phone-input/types/phone-input.types'

/* TODO: optimization with virtual lists */
@Component({
  tag: 'country-dropdown-menu',
  styleUrl: 'country-dropdown-menu.css',
  shadow: false
})
export class CountryDropdownMenu {
  @Prop() countries: CountryInfo[] = []
  @Prop() notFoundMessage: string = 'No countries found.'

  @Element() countryDropdownMenuRef: HTMLElement

  @State() searchQuery: string = ''
  @State() filteredCountries: CountryInfo[] = []

  @Event() countrySelected: EventEmitter<boolean>

  get countriesList() {
    if (!this.searchQuery) {
      return this.countries
    }

    return this.filteredCountries
  }

  render() {
    return (
      <Host class="iver-country-dropdown-menu">
        <div class="iver-search-wrapper">
          <input
            type="text"
            class="iver-country-search"
            placeholder="Search countries..."
            value={this.searchQuery}
            onInput={this.handleSearch}
            onClick={(e) => e.stopPropagation()}
          />
        </div>

        <ul class="iver-country-dropdown__list" role="listbox">
          {this.countriesList.length === 0 ? (
            <li class="iver-country-dropdown__empty">{this.notFoundMessage}</li>
          ) : (
            this.countriesList.map(country => (
              <CountryDropdownMenuItem
                {...country}
                isSelected={country.code === phoneInputStore.country?.code}
                onClick={() => this.handleCountrySelect(country)}
                onKeyDown={(e) => this.handleKeyDown(e, country)}
                key={country.code}
              />
            ))
          )}
        </ul>
      </Host>
    )
  }

  private handleCountrySelect = (country: CountryInfo) => {
    phoneInputStore.country = country
    this.countrySelected.emit(true)
  }

  private handleSearch = (event: Event) => {
    const target = event.target as HTMLInputElement
    this.searchQuery = target.value

    const searchQueryLowerCase = this.searchQuery.toLowerCase()

    /* filter countries and persist them in order to avoid filtering again (in what situation) */
    /* add handler when user wants to search again to first look at filtered countries and then to look in the whole array */
    this.filteredCountries = this.countries.filter(country => country.searchQuery.includes(searchQueryLowerCase))
  }

  private handleKeyDown = (event: KeyboardEvent, country: CountryInfo) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      this.handleCountrySelect(country)
    }
  }
}
