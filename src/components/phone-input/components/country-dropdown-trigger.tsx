import { h } from '@stencil/core'
import { JSXBase } from '@stencil/core/internal'
import { CountryInfo } from '@/components/phone-input/types/phone-input.types'
import ButtonHTMLAttributes = JSXBase.ButtonHTMLAttributes

interface CountryDropdownTriggerProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  country: CountryInfo
  isOpen: boolean
}

export function CountryDropdownTrigger(props: Readonly<CountryDropdownTriggerProps>) {
  return (
    <button
      type="button"
      class={{
        'iver-country-dropdown__trigger': true,
        'iver-country-dropdown__trigger--open': props.isOpen
      }}
      aria-haspopup="listbox"
      aria-expanded={props.isOpen.toString()}
      {...props}
    >
      <div class="iver-country-dropdown__code-container">
        <span>{props.country.code}</span>
      </div>

      <span class="iver-country-dropdown__calling-code">{props.country.callingCode}</span>

      <svg
        class={{
          'iver-country-dropdown__chevron': true,
          'iver-open': props.isOpen
        }}
        width="12"
        height="12"
        viewBox="0 0 12 12"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M3 4.5L6 7.5L9 4.5"
          stroke="currentColor"
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
    </button>
  )
}
